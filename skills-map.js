// initializeSkillsMap(host, { domains: [{ id, label, skills: [{
//   id, label, description?, evidence: [{ label, projectId?, detail? }], related?: [skillId]
// }] }] }). Use unique skill IDs across domains. projectId matches an entry in PROJECTS.
function initializeSkillsMap(host, data) {
  const domains = (data?.domains || []).filter(domain => domain.skills?.length);
  if (!host || !domains.length) return;
  const skills = new Map(domains.flatMap(domain => domain.skills.map(skill => [skill.id, {domain, skill}])));
  const first = domains[0];
  let activeDomain = first;
  let activeSkill = first.skills[0];
  let frame = 0;
  const domainButtons = new Map();
  const skillButtons = new Map();
  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function button(className, text, onClick) {
    const node = element("button", className, text);
    node.type = "button";
    node.addEventListener("click", onClick);
    return node;
  }
  function group(label) {
    const node = element("div", "sm-nodes");
    node.setAttribute("role", "group");
    node.setAttribute("aria-label", label);
    return node;
  }
  host.classList.add("skills-map");
  const prefix = host.id || "skills-map";
  const graph = element("div", "sm-graph");
  const wires = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  wires.setAttribute("class", "sm-wires");
  wires.setAttribute("aria-hidden", "true");
  wires.setAttribute("focusable", "false");
  const domainColumn = element("div", "sm-column sm-domains");
  const skillColumn = element("div", "sm-column sm-skills");
  const domainGroup = group("Skill domains");
  const skillGroup = group("Skills");
  skillGroup.id = prefix + "-nodes";
  const evidence = element("section", "sm-evidence");
  evidence.id = prefix + "-evidence";
  evidence.setAttribute("aria-labelledby", prefix + "-selected");
  const status = element("span", "sr-only");
  status.setAttribute("role", "status");
  domainColumn.append(element("span", "sm-label", "Domains"), domainGroup);
  skillColumn.append(element("span", "sm-label", "Skills"), skillGroup);
  graph.append(wires,domainColumn,skillColumn);
  host.replaceChildren(graph, evidence, status);

  function drawEdges() {
    frame = 0;
    const origin = wires.getBoundingClientRect();
    if (!origin.width) return;
    const source = domainButtons.get(activeDomain.id).getBoundingClientRect();
    const x1 = source.right - origin.left;
    const y1 = source.top - origin.top + source.height / 2;
    const paths = [];
    for (const [id, node] of skillButtons) {
      const target = node.getBoundingClientRect();
      const x2 = target.left - origin.left;
      const y2 = target.top - origin.top + target.height / 2;
      const bend = (x2 - x1) * .62;
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", `M ${x1} ${y1} C ${x1+bend} ${y1}, ${x2-bend} ${y2}, ${x2} ${y2}`);
      path.setAttribute("class", id === activeSkill.id ? "sm-route sm-selected-route" : "sm-route");
      paths.push(path);
    }
    wires.replaceChildren(...paths);
  }
  function scheduleDrawing() {
    if (!frame) frame = requestAnimationFrame(drawEdges);
  }

  function renderEvidence() {
    const title = element("h3", "sm-title", activeSkill.label);
    title.id = prefix + "-selected";
    evidence.replaceChildren(element("span", "sm-label", activeDomain.label), title);
    if (activeSkill.description) evidence.append(element("p", "sm-description", activeSkill.description));
    evidence.append(element("h4", "sm-subtitle", "Evidence"));
    const entries = activeSkill.evidence || [];
    if (entries.length) {
      const list = element("ul", "sm-proof");
      for (const entry of entries) {
        const item = element("li");
        const label = element(entry.projectId ? "a" : "span", "sm-proof-title", entry.label);
        if (entry.projectId) {
          label.href = "#project/" + encodeURIComponent(entry.projectId);
          const arrow = element("span", "sm-link-arrow", "→");
          arrow.setAttribute("aria-hidden", "true");
          label.append(arrow);
        }
        item.append(label);
        if (entry.detail) item.append(element("p", "sm-proof-detail", entry.detail));
        list.append(item);
      }
      evidence.append(list);
    } else {
      evidence.append(element("p", "sm-proof-detail", "[Evidence to add]"));
    }
    const related = [...new Set(activeSkill.related || [])].filter(id => id !== activeSkill.id && skills.has(id));
    if (!related.length) return;
    const links = element("div", "sm-related");
    evidence.append(element("h4", "sm-subtitle", "Connected skills"), links);
    for (const id of related) {
      const target = skills.get(id);
      links.append(button("sm-related-button", target.skill.label, () => {
        select(target.domain, target.skill);
        // The related button disappears with its old panel. Keep keyboard focus in the map.
        skillButtons.get(id).focus();
      }));
    }
  }

  function select(domain, skill) {
    const domainChanged = domain !== activeDomain || skillButtons.size === 0;
    activeDomain = domain;
    activeSkill = skill;
    if (domainChanged) {
      host.style.setProperty("--sm-route", "var(--sm-color-" + (domains.indexOf(domain) % 4 + 1) + ")");
      for (const [id, node] of domainButtons) node.setAttribute("aria-pressed", String(id === domain.id));
      skillGroup.setAttribute("aria-label", domain.label + " skills");
      skillButtons.clear();
      skillGroup.replaceChildren();
      for (const member of domain.skills) {
        const node = button("sm-node sm-skill", member.label, () => select(domain, member));
        node.setAttribute("aria-controls", evidence.id);
        skillButtons.set(member.id, node);
        skillGroup.append(node);
      }
    }
    for (const [id, node] of skillButtons) node.setAttribute("aria-pressed", String(id === skill.id));
    renderEvidence();
    status.textContent = "Showing evidence for " + skill.label + ".";
    scheduleDrawing();
  }
  for (const domain of domains) {
    const node = button("sm-node sm-domain", domain.label, () => {
      if (domain !== activeDomain) select(domain, domain.skills[0]);
    });
    node.setAttribute("aria-controls", skillGroup.id);
    domainButtons.set(domain.id, node);
    domainGroup.append(node);
  }
  graph.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const node = event.target.closest(".sm-node");
    if (!node) return;
    const domainNode = node.classList.contains("sm-domain");
    let focus;
    if (event.key === "ArrowDown") focus = node.nextElementSibling;
    else if (event.key === "ArrowUp") focus = node.previousElementSibling;
    else if (event.key === "Home") focus = node.parentElement.firstElementChild;
    else if (event.key === "End") focus = node.parentElement.lastElementChild;
    else if (domainNode && event.key === "ArrowRight") {
      node.click();
      focus = skillButtons.get(activeSkill.id);
    } else if (!domainNode && event.key === "ArrowLeft") focus = domainButtons.get(activeDomain.id);
    else return;
    event.preventDefault();
    focus?.focus();
  });
  select(first, activeSkill);
  const observer = new ResizeObserver(scheduleDrawing);
  for (const node of [graph, domainGroup, skillGroup]) observer.observe(node);
  return {
    destroy() {
      observer.disconnect();
      cancelAnimationFrame(frame);
      host.replaceChildren();
      host.classList.remove("skills-map");
      host.style.removeProperty("--sm-route");
    }
  };
}
