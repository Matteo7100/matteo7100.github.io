(() => {
  const education = [
    {
      dates: 'Dec 2026-Jun 2027',
      title: 'Master thesis Intern',
      status: 'ON GOING',
      institution: 'Polytec S.P.A.',
      institutionHref: 'https://polytecgroup.ai/',
      caption: 'Development of my master thesis in collaboration with Polytec, a company specialized in custom robotics solution for industries.',
    },
    {
      dates: '2024–present · Expected 2027',
      title: 'MSc in Automation and Control Engineering',
      institution: 'Politecnico di Milano',
      caption: 'Main courses: Advanced Robotics, Machine Learning for Mechanical Systems, Control of Mobile Robots.',
      association: {
        name: 'Automation Engineering Association',
        href: 'https://www.aeapolimi.it/',
      },
    },
    {
      dates: 'Aug 2025–Feb 2026',
      title: 'Erasmus exchange in Electronic and Computer Engineering',
      institution: 'Instituto Superior Técnico, Universidade de Lisboa',
      caption: 'Main courses: Non-linear Optimization, Industrial Robotics, Electrical Machines, Electronic Power Conversion and Storage.',
    },
    {
      dates: '2021–2024',
      title: 'Bachelor’s degree in Mechanical and Materials Engineering',
      institution: 'Università degli Studi di Brescia',
      caption: 'Thesis title: "Toward AI-assisted discoveries in science", Coordinator: Prof. Pagano.',
      thesisLab: {
        name: 'ANPLab (Laboratory of Applied Nuclear Physics)',
        href: 'https://anplab.unibs.it/theses.html',
      },
    },
  ];

  const contacts = [
    { name: 'Email', value: 'matteo.albini.ita@gmail.com', href: 'mailto:matteo.albini.ita@gmail.com' },
    { name: 'LinkedIn', value: 'matteo-albini710', href: 'https://www.linkedin.com/in/matteo-albini710' },
    { name: 'GitHub', value: 'Matteo7100', href: 'https://github.com/Matteo7100' },
  ];

  const board = document.getElementById('board-sections');
  if (!board) return;

  board.innerHTML = `
    <div class="wrap b-profile-grid">
      <section class="b-profile-panel" id="about" aria-labelledby="b-about-title">
        <h2 id="b-about-title">About me</h2>
        <div class="b-about-tabs" role="tablist" aria-label="Two sides of Matteo">
          <button class="b-about-tab" id="b-engineering-tab" type="button" role="tab" aria-selected="true" aria-controls="b-engineering-panel">Engineering</button>
          <button class="b-about-tab" id="b-outside-tab" type="button" role="tab" aria-selected="false" aria-controls="b-outside-panel" tabindex="-1">Outside engineering</button>
        </div>
        <div class="b-about-panels">
          <div class="b-about-panel" id="b-engineering-panel" role="tabpanel" aria-labelledby="b-engineering-tab" tabindex="0">
            <div class="b-about-opening">
              <img class="b-about-photo" src="assets/matteo-portrait.jpg" alt="Matteo Albini in a suit and tie" width="400" height="400" loading="lazy" decoding="async">
              <p class="b-lead">I want to build robots that can perceive, learn and act in the real world.</p>
            </div>
            <p class="b-copy">After a bachelor’s degree in Mechanical and Materials Engineering at the University of Brescia, I’m now pursuing an MSc in Automation and Control Engineering at Politecnico di Milano. My studies also include an Erasmus exchange at Instituto Superior Técnico in Lisbon. My interests centre on robotics, machine learning and AI, particularly perception, autonomous systems and learning for control.</p>
            <p class="b-copy">Teaching is another part of my engineering life. I’ve tutored high school and university students since 2021 and worked in student support at the University of Brescia from 2023 to 2024.</p>
          </div>
          <div class="b-about-panel" id="b-outside-panel" role="tabpanel" aria-labelledby="b-outside-tab" tabindex="-1" hidden inert>
            <div class="b-about-opening">
              <img class="b-about-photo b-about-photo-outside" src="assets/matteo-mountains.jpg" alt="Matteo wearing an orange climbing helmet on a rocky mountain trail, with alpine flowers in the foreground" width="1200" height="1600" loading="lazy" decoding="async">
              <p class="b-lead">Running, riding, or heading for the mountains.</p>
            </div>
            <p class="b-copy">Sport is a big part of my life. I enjoy running and cycling, and I love heading to the mountains to hike, climb, tackle via ferrata routes or ski. In the water, I’m just as happy swimming or surfing.</p>
            <p class="b-copy">Lately, I’ve been taking on half marathons. I’ve completed two so far, with more already planned.</p>
          </div>
        </div>
      </section>
      <section class="b-profile-panel" id="path" aria-labelledby="b-path-title">
        <h2 id="b-path-title">Academic path</h2>
        <ol class="b-timeline"></ol>
      </section>
    </div>
    <section class="wrap b-skills" id="skills" aria-labelledby="b-skills-title">
      <div class="b-section-intro">
        <h2 id="b-skills-title">Skills</h2>
        <p class="b-copy">Choose a domain, then a skill to see where I’ve used it and how it connects to my other work.</p>
      </div>
      <div id="skills-explorer"></div>
    </section>
    <section class="wrap b-contact" id="contact" aria-labelledby="b-contact-title">
      <div class="b-section-intro">
        <h2 id="b-contact-title">Get in touch</h2>
        <p class="b-copy">I’d love to hear from people working on robotics, control systems and physical AI for any type of collaboration.</p>
      </div>
      <ul class="b-contact-list"></ul>
    </section>`;

  const aboutTabs = [...board.querySelectorAll('.b-about-tab')];
  function selectAboutTab(selectedTab) {
    for (const tab of aboutTabs) {
      const selected = tab === selectedTab;
      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panel.hidden = !selected;
      panel.inert = !selected;
      panel.tabIndex = selected ? 0 : -1;
    }
  }
  for (const [index, tab] of aboutTabs.entries()) {
    tab.addEventListener('click', () => selectAboutTab(tab));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % aboutTabs.length;
      else if (event.key === 'ArrowLeft') next = (index - 1 + aboutTabs.length) % aboutTabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = aboutTabs.length - 1;
      else return;
      event.preventDefault();
      selectAboutTab(aboutTabs[next]);
      aboutTabs[next].focus({ preventScroll: true });
    });
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  const timeline = board.querySelector('.b-timeline');
  for (const entry of education) {
    const item = element('li', 'b-event');
    const qualification = element('h3', 'b-qualification', entry.title);
    if (entry.status) {
      qualification.classList.add('b-qualification-with-status');
      qualification.replaceChildren(
        element('span', '', entry.title),
        element('span', 'project-progress', entry.status),
      );
    }
    const institution = element('p', 'b-institution');
    if (entry.institutionHref) {
      const link = element('a', 'b-institution-link', entry.institution);
      link.href = entry.institutionHref;
      institution.append(link);
    } else {
      institution.textContent = entry.institution;
    }
    const caption = element('p', 'b-caption', entry.caption);
    if (entry.association) {
      const link = element('a', 'b-caption-link', entry.association.name);
      link.href = entry.association.href;
      caption.append(' Association: ', link);
    }
    if (entry.thesisLab) {
      const link = element('a', 'b-caption-link', entry.thesisLab.name);
      link.href = entry.thesisLab.href;
      caption.append(' Thesis developed in collaboration with ', link, '.');
    }
    item.append(
      element('span', 'b-date', entry.dates),
      qualification,
      institution,
      caption,
    );
    timeline.append(item);
  }

  const channels = board.querySelector('.b-contact-list');
  for (const contact of contacts) {
    const item = element('li', 'b-channel');
    const row = element('a', 'b-channel-inner');
    row.href = contact.href;
    const arrow = element('span', 'b-channel-action', '↗');
    arrow.setAttribute('aria-hidden', 'true');
    row.append(element('span', 'b-channel-name', contact.name), element('span', 'b-channel-value', contact.value), arrow);
    item.append(row);
    channels.append(item);
  }

  initializeSkillsMap(board.querySelector('#skills-explorer'), SKILLS_DATA);
})();
