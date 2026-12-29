import { PROFILE } from '../data/profile.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function initTheme() {
  const btn = document.getElementById('themeToggle');
  const root = document.documentElement;

  const sync = () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    btn.setAttribute('aria-pressed', String(isDark));
  };

  sync();

  btn.addEventListener('click', () => {
    const nextDark = root.getAttribute('data-theme') !== 'dark';
    if (nextDark) {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem('gdm-portfolio-theme', nextDark ? 'dark' : 'light');
    } catch (e) {}
    sync();
  });
}

function renderProfile() {
  document.getElementById('brandInitials').textContent = PROFILE.initials;
  document.getElementById('brandName').textContent = PROFILE.name;
  document.getElementById('heroEyebrow').textContent = PROFILE.eyebrow;
  document.getElementById('heroHeadline').textContent = PROFILE.headline;
  document.getElementById('heroLead').textContent = PROFILE.lead;
  document.getElementById('certStatusTag').textContent = PROFILE.certStatusTag;
  document.getElementById('contactHeading').textContent = PROFILE.contactHeading;
  document.getElementById('contactNote').textContent = PROFILE.contactNote;
  document.getElementById('footerCopyright').textContent =
    `© ${new Date().getFullYear()} ${PROFILE.name}`;

  // Hero actions
  const heroActions = document.getElementById('heroActions');
  const credBtn = el('a', 'btn btn-primary', 'View Credentials');
  credBtn.href = '#credentials';
  heroActions.appendChild(credBtn);

  const projBtn = el('a', 'btn', 'Explore Projects');
  projBtn.href = '#projects';
  heroActions.appendChild(projBtn);

  if (PROFILE.linkedinUrl) {
    const li = el('a', 'text-link', 'LinkedIn ↗');
    li.href = PROFILE.linkedinUrl;
    li.target = '_blank';
    li.rel = 'noopener noreferrer';
    heroActions.appendChild(li);
  }

  if (PROFILE.cvUrl) {
    const cv = el('a', 'text-link', 'Download CV (PDF)');
    cv.href = PROFILE.cvUrl;
    cv.target = '_blank';
    cv.rel = 'noopener noreferrer';
    heroActions.appendChild(cv);
  } else {
    heroActions.appendChild(el('span', 'text-link', 'CV PDF [ADD]'));
  }

  // Portrait
  const portrait = document.getElementById('portraitSlot');
  if (PROFILE.headshotUrl) {
    portrait.classList.add('has-photo');
    const img = document.createElement('img');
    img.src = PROFILE.headshotUrl;
    img.alt = `Portrait of ${PROFILE.name}`;
    portrait.appendChild(img);
  } else {
    portrait.appendChild(el('span', 'portrait-placeholder-title', '[HEADSHOT]'));
    portrait.appendChild(
      el(
        'p',
        'portrait-placeholder-note',
        'Add assets/headshot.jpg and set headshotUrl in data/profile.js'
      )
    );
  }

  // Snapshot
  const snapshotGrid = document.getElementById('snapshotGrid');
  PROFILE.snapshot.forEach(item => {
    const card = el('div', 'snapshot-card');
    card.appendChild(el('p', 'snapshot-label', item.label));
    card.appendChild(el('p', 'snapshot-value', item.value));
    card.appendChild(el('p', 'snapshot-sub', item.sub));
    snapshotGrid.appendChild(card);
  });

  // About
  const aboutEl = document.getElementById('aboutParagraphs');
  PROFILE.aboutParagraphs.forEach(text => {
    aboutEl.appendChild(el('p', '', text));
  });

  // Education
  const eduList = document.getElementById('educationList');
  PROFILE.education.forEach(item => {
    const wrap = el('div', 'edu-item');
    wrap.appendChild(el('p', 'edu-school', item.school));
    wrap.appendChild(el('p', 'edu-degree', item.degree));
    wrap.appendChild(el('p', 'edu-meta', `${item.dates} · ${item.details}`));
    if (item.note) wrap.appendChild(el('p', 'edu-note', item.note));
    eduList.appendChild(wrap);
  });

  // Languages
  const langList = document.getElementById('languagesList');
  PROFILE.languages.forEach(lang => {
    const li = el('li');
    li.appendChild(el('strong', '', `${lang.name}: `));
    li.appendChild(document.createTextNode(lang.level));
    langList.appendChild(li);
  });

  // Skills
  const skillsBar = document.getElementById('skillsBar');
  PROFILE.skills.forEach(skill => {
    skillsBar.appendChild(el('span', 'skill-chip', skill));
  });

  // Certifications
  const certGrid = document.getElementById('certificationsGrid');
  PROFILE.certifications.forEach(cert => {
    const card = el('article', cert.placeholder ? 'card card-placeholder' : 'card');
    const top = el('div', 'card-top');
    top.appendChild(el('h3', '', cert.title));
    if (cert.status) {
      const cls = cert.status === 'Active' ? 'badge-active' : 'badge-pending';
      top.appendChild(el('span', cls, cert.status));
    }
    card.appendChild(top);
    card.appendChild(el('p', 'card-desc', cert.details));
    const foot = el('div', 'card-foot');
    foot.appendChild(el('span', 'card-meta', cert.issuer));
    foot.appendChild(el('span', 'card-meta', cert.date));
    card.appendChild(foot);
    certGrid.appendChild(card);
  });

  // Experience
  const expList = document.getElementById('experienceList');
  PROFILE.experience.forEach(item => {
    const row = el('article', item.placeholder ? 'exp-row is-placeholder' : 'exp-row');
    const body = el('div');
    const head = el('div', 'exp-head');
    head.appendChild(el('h3', 'exp-role', item.role));
    if (item.category) head.appendChild(el('span', 'exp-cat', item.category));
    body.appendChild(head);
    body.appendChild(el('p', 'exp-org', item.org));
    const ul = el('ul', 'exp-bullets');
    item.bullets.forEach(b => ul.appendChild(el('li', '', b)));
    body.appendChild(ul);
    row.appendChild(body);
    row.appendChild(el('span', 'exp-date', item.date));
    expList.appendChild(row);
  });

  // Projects
  const projectsGrid = document.getElementById('projectsGrid');
  PROFILE.projects.forEach(proj => {
    const card = el('article', proj.placeholder ? 'card card-placeholder' : 'card');
    card.appendChild(el('p', 'card-meta', proj.eyebrow));
    card.appendChild(el('h3', '', proj.title));
    card.appendChild(el('p', 'card-desc', proj.description));

    const foot = el('div', 'card-foot');
    const tags = el('div', 'tags');
    proj.tags.forEach(t => tags.appendChild(el('span', 'tag', t)));
    foot.appendChild(tags);

    if (proj.linkUrl) {
      const a = el('a', 'card-link', proj.linkLabel || 'View →');
      a.href = proj.linkUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      foot.appendChild(a);
    }

    card.appendChild(foot);
    projectsGrid.appendChild(card);
  });

  // Service
  const serviceGrid = document.getElementById('serviceGrid');
  PROFILE.service.forEach(item => {
    const card = el('article', item.placeholder ? 'card card-placeholder' : 'card');
    card.appendChild(el('p', 'card-meta', item.eyebrow));
    card.appendChild(el('h3', '', item.title));
    card.appendChild(el('p', 'card-desc', item.description));
    serviceGrid.appendChild(card);
  });

  // 2027 Roadmap
  const roadmapGrid = document.getElementById('roadmapGrid');
  PROFILE.roadmap2027.forEach(item => {
    const node = el('div', 'roadmap-item');
    node.appendChild(el('span', 'roadmap-cat', item.category));
    node.appendChild(el('p', 'roadmap-text', item.item));
    roadmapGrid.appendChild(node);
  });

  // Contact links
  const contactLinks = document.getElementById('contactLinks');
  if (PROFILE.email) {
    const mail = el('a', 'btn btn-primary', PROFILE.email);
    mail.href = `mailto:${PROFILE.email}`;
    contactLinks.appendChild(mail);
  } else {
    contactLinks.appendChild(el('span', 'btn', '[ADD: Public Email]'));
  }

  if (PROFILE.linkedinUrl) {
    const li = el('a', 'btn', 'LinkedIn ↗');
    li.href = PROFILE.linkedinUrl;
    li.target = '_blank';
    li.rel = 'noopener noreferrer';
    contactLinks.appendChild(li);
  }

  if (PROFILE.githubUrl) {
    const gh = el('a', 'btn', 'GitHub ↗');
    gh.href = PROFILE.githubUrl;
    gh.target = '_blank';
    gh.rel = 'noopener noreferrer';
    contactLinks.appendChild(gh);
  }

  if (PROFILE.calendlyUrl) {
    const cal = el('a', 'btn', 'Schedule ↗');
    cal.href = PROFILE.calendlyUrl;
    cal.target = '_blank';
    cal.rel = 'noopener noreferrer';
    contactLinks.appendChild(cal);
  }
}

initTheme();
renderProfile();
