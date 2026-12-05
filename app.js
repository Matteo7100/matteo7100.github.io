const filters = document.getElementById("filters");
const grid = document.getElementById("project-grid");
const projectCarousel = initializeProjectCarousel(grid);
const dialog = document.getElementById("project-dialog");
const detail = document.getElementById("project-detail");
const navigation = document.getElementById("primary-nav");
const menu = document.querySelector(".menu-toggle");
const closeButton = document.querySelector(".close-dialog");
let projectTrigger;
const topicColors = {"Robotics": "#8dd6c4", "Control systems": "#89cbe4", "Physical AI": "#e3ad89", "Machine learning": "#c4a9eb"};

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function tags(project) {
  const row = el("div", "tech-row");
  row.setAttribute("aria-label", "Technologies");
  for (const tech of project.technologies.length ? project.technologies : ["[Technologies]"]) {
    row.append(el("span", "chip", tech));
  }
  return row;
}

function coverImage(project) {
  const img = el("img");
  img.src = project.preview;
  img.alt = project.previewAlt;
  img.width = 980;
  img.height = 400;
  return img;
}

function projectCard(project) {
  const card = el("a", "project-card");
  card.href = "#project/" + project.id;
  card.setAttribute("aria-label", "Open " + project.title);
  card.style.setProperty("--topic", topicColors[project.topic] || "var(--accent)");
  const preview = el("div", "preview");
  preview.append(coverImage(project));
  if (project.previewLabel) preview.append(el("span", "project-status", project.previewLabel));
  const body = el("div", "card-body");
  const name = el("div", "card-name");
  const arrow = el("span", "card-arrow", "↗");
  arrow.setAttribute("aria-hidden", "true");
  name.append(el("h3", "", project.title), arrow);
  body.append(el("span", "card-meta", project.topic), name, el("p", "", project.description), tags(project));
  card.append(preview, body);
  return card;
}

function filterBy(topic) {
  const selected = PROJECTS.filter(project => topic === "All" || project.topic === topic);
  for (const button of filters.children) {
    button.setAttribute("aria-pressed", String(button.textContent === topic));
  }
  grid.replaceChildren(...selected.map(projectCard));
  projectCarousel.reset();
  document.getElementById("project-count").textContent = selected.length + (selected.length === 1 ? " project shown" : " projects shown");
}

for (const topic of ["All", ...new Set(PROJECTS.map(p => p.topic))]) {
  const button = el("button", "", topic);
  button.type = "button";
  button.addEventListener("click", () => filterBy(topic));
  filters.append(button);
}
filterBy("All");

const fieldDefinitions = [
  ["problem", "Problem", "[Describe the problem, its context and constraints.]"],
  ["objective", "Objective", "[State the outcome I aimed for and how I defined success.]"],
  ["contribution", "My contribution", "[Specify my responsibilities and what I personally built.]"],
  ["approach", "Approach", "[Summarise the methods, tools and design decisions I used.]"],
  ["results", "Verifiable results", "[Add a measured result, baseline, test conditions and supporting evidence.]"],
  ["learning", "What I learned", "[Describe one lesson and how I would apply it next time.]"]
];

function showProject(project) {
  const cover = coverImage(project);
  cover.className = "file-cover";
  const content = el("div", "file-content");
  const title = el("h2", "", project.title);
  title.id = "project-title";
  const label = project.previewLabel ? project.topic + " / " + project.previewLabel : project.topic;
  const metadata = el("div", "file-meta");
  metadata.append(el("span", "file-label", label));
  if (project.status) metadata.append(el("span", "project-progress", project.status));
  content.append(metadata, title, el("p", "file-intro", project.description), tags(project));
  const fields = el("div", "file-fields");
  for (const [key, heading, placeholder] of fieldDefinitions) {
    const section = el("section", "file-field");
    section.append(el("h3", "", heading), el("p", "", project[key] || placeholder));
    fields.append(section);
  }
  const resources = el("section", "file-field");
  resources.append(el("h3", "", "Code, video & documentation"));
  if (project.resources.length) {
    const list = el("ul", "resource-list");
    for (const resource of project.resources) {
      const link = el("a", "", resource.label);
      link.href = resource.url;
      const item = el("li");
      item.append(link);
      list.append(item);
    }
    resources.append(list);
  } else {
    resources.append(el("p", "", "[Add the repository, demo video or technical report.]"));
  }
  content.append(fields, resources);
  detail.replaceChildren(cover, content);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  closeButton.focus({preventScroll: true});
}

function route() {
  if (location.hash === "#notes") {
    history.replaceState(null, "", "#skills");
    document.getElementById("skills").scrollIntoView({behavior: "instant"});
  }
  const project = PROJECTS.find(p => location.hash === "#project/" + p.id);
  if (project) {
    showProject(project);
    return;
  }
  if (dialog.open) {
    dialog.close();
    projectTrigger?.focus({preventScroll: true});
    projectTrigger = null;
  }
  if (location.hash.startsWith("#project/")) {
    history.replaceState(null, "", "#projects");
    document.getElementById("projects").scrollIntoView({behavior: "instant"});
  }
}

document.addEventListener("click", event => {
  const link = event.target.closest('a[href^="#project/"]');
  if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  projectTrigger = link;
  history.pushState({fromBoard: true}, "", link.hash);
  route();
});

function closeProject() {
  if (history.state?.fromBoard) {
    history.back();
  } else {
    const card = [...grid.querySelectorAll("a")].find(link => link.hash === location.hash);
    history.replaceState(null, "", "#projects");
    dialog.close();
    document.getElementById("projects").scrollIntoView({behavior: "instant"});
    if (card) {
      card.scrollIntoView({block:"nearest",inline:"nearest",behavior:"instant"});
      card.focus({preventScroll: true});
    }
  }
}
dialog.addEventListener("cancel", event => { event.preventDefault(); closeProject(); });
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeProject();
});
closeButton.addEventListener("click", closeProject);
window.addEventListener("hashchange", route);
route();

function setMenu(open) {
  navigation.classList.toggle("is-open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
navigation.addEventListener("click", event => { if (event.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener("click", event => {
  if (!event.target.closest(".masthead")) setMenu(false);
});
const navLinks = [...navigation.querySelectorAll("a")];
const navSections = navLinks.slice(1).map(link => document.querySelector(link.hash)).filter(Boolean);
let navTick = false;
function updateNavigation() {
  navTick = false;
  const threshold = Math.min(window.innerHeight * .35, 235);
  const passed = navSections.filter(section => section.getBoundingClientRect().top <= threshold);
  const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
  const active = bottom ? "#contact" : passed.length ? "#" + passed[passed.length - 1].id : "#top";
  for (const link of navLinks) {
    if (link.hash === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
function scheduleNav() {
  if (!navTick) { navTick = true; requestAnimationFrame(updateNavigation); }
}
window.addEventListener("scroll", scheduleNav, {passive:true});
window.addEventListener("resize", scheduleNav);
updateNavigation();
