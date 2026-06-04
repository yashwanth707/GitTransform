// ==========================================================================
// GitTransform - Application State & Tech Stack Database
// ==========================================================================

const TECH_CATALOG = [
  // FRONTEND
  { id: 'html5', name: 'HTML5', cat: 'frontend', icon: 'fa-brands fa-html5', query: 'HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white' },
  { id: 'css3', name: 'CSS3', cat: 'frontend', icon: 'fa-brands fa-css3-alt', query: 'CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white' },
  { id: 'js', name: 'JavaScript', cat: 'frontend', icon: 'fa-brands fa-js', query: 'JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black' },
  { id: 'ts', name: 'TypeScript', cat: 'frontend', icon: 'fa-solid fa-code', query: 'TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white' },
  { id: 'react', name: 'React', cat: 'frontend', icon: 'fa-brands fa-react', query: 'React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB' },
  { id: 'vue', name: 'Vue.js', cat: 'frontend', icon: 'fa-brands fa-vuejs', query: 'Vue.js-35495E?style=for-the-badge&logo=vue.js&logoColor=4FC08D' },
  { id: 'angular', name: 'Angular', cat: 'frontend', icon: 'fa-brands fa-angular', query: 'Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white' },
  { id: 'svelte', name: 'Svelte', cat: 'frontend', icon: 'fa-solid fa-fire', query: 'Svelte-FF3E00?style=for-the-badge&logo=svelte&logoColor=white' },
  { id: 'nextjs', name: 'Next.js', cat: 'frontend', icon: 'fa-solid fa-n', query: 'Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white' },
  { id: 'tailwind', name: 'Tailwind CSS', cat: 'frontend', icon: 'fa-solid fa-wind', query: 'Tailwind_CSS-38BDF8?style=for-the-badge&logo=tailwind-css&logoColor=white' },
  { id: 'bootstrap', name: 'Bootstrap', cat: 'frontend', icon: 'fa-brands fa-bootstrap', query: 'Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white' },
  { id: 'sass', name: 'Sass', cat: 'frontend', icon: 'fa-brands fa-sass', query: 'Sass-CC6699?style=for-the-badge&logo=sass&logoColor=white' },
  
  // BACKEND & LANGUAGES
  { id: 'nodejs', name: 'Node.js', cat: 'backend', icon: 'fa-brands fa-node-js', query: 'Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white' },
  { id: 'express', name: 'Express.js', cat: 'backend', icon: 'fa-solid fa-server', query: 'Express.js-000000?style=for-the-badge&logo=express&logoColor=white' },
  { id: 'python', name: 'Python', cat: 'backend', icon: 'fa-brands fa-python', query: 'Python-3776AB?style=for-the-badge&logo=python&logoColor=white' },
  { id: 'django', name: 'Django', cat: 'backend', icon: 'fa-solid fa-leaf', query: 'Django-092E20?style=for-the-badge&logo=django&logoColor=white' },
  { id: 'fastapi', name: 'FastAPI', cat: 'backend', icon: 'fa-solid fa-bolt', query: 'FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white' },
  { id: 'go', name: 'Go', cat: 'backend', icon: 'fa-brands fa-golang', query: 'Go-00ADD8?style=for-the-badge&logo=go&logoColor=white' },
  { id: 'rust', name: 'Rust', cat: 'backend', icon: 'fa-brands fa-rust', query: 'Rust-000000?style=for-the-badge&logo=rust&logoColor=white' },
  { id: 'java', name: 'Java', cat: 'backend', icon: 'fa-brands fa-java', query: 'Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white' },
  { id: 'spring', name: 'Spring Boot', cat: 'backend', icon: 'fa-solid fa-leaf', query: 'Spring_Boot-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white' },
  { id: 'csharp', name: 'C#', cat: 'backend', icon: 'fa-solid fa-hashtag', query: 'C%23-239120?style=for-the-badge&logo=c-sharp&logoColor=white' },
  { id: 'cpp', name: 'C++', cat: 'backend', icon: 'fa-solid fa-code', query: 'C%2B%2B-00599C?style=for-the-badge&logo=cplusplus&logoColor=white' },
  { id: 'php', name: 'PHP', cat: 'backend', icon: 'fa-brands fa-php', query: 'PHP-777BB4?style=for-the-badge&logo=php&logoColor=white' },
  { id: 'ruby', name: 'Ruby', cat: 'backend', icon: 'fa-solid fa-gem', query: 'Ruby-CC342D?style=for-the-badge&logo=ruby&logoColor=white' },

  // DATABASE, CLOUD & DEVOPS
  { id: 'mongodb', name: 'MongoDB', cat: 'database', icon: 'fa-solid fa-database', query: 'MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white' },
  { id: 'postgres', name: 'PostgreSQL', cat: 'database', icon: 'fa-solid fa-database', query: 'PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white' },
  { id: 'mysql', name: 'MySQL', cat: 'database', icon: 'fa-solid fa-database', query: 'MySQL-00758F?style=for-the-badge&logo=mysql&logoColor=white' },
  { id: 'redis', name: 'Redis', cat: 'database', icon: 'fa-solid fa-database', query: 'Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white' },
  { id: 'sqlite', name: 'SQLite', cat: 'database', icon: 'fa-solid fa-database', query: 'SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white' },
  { id: 'firebase', name: 'Firebase', cat: 'database', icon: 'fa-solid fa-fire', query: 'Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black' },
  { id: 'docker', name: 'Docker', cat: 'database', icon: 'fa-brands fa-docker', query: 'Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white' },
  { id: 'kubernetes', name: 'Kubernetes', cat: 'database', icon: 'fa-solid fa-dharmachakra', query: 'Kubernetes-326CE5?style=for-the-badge&logo=kubernetes&logoColor=white' },
  { id: 'aws', name: 'AWS', cat: 'database', icon: 'fa-brands fa-aws', query: 'AWS-232F3E?style=for-the-badge&logo=amazonwebservices&logoColor=white' },
  { id: 'gcp', name: 'GCP', cat: 'database', icon: 'fa-brands fa-google', query: 'Google_Cloud-4285F4?style=for-the-badge&logo=google-cloud&logoColor=white' },
  { id: 'azure', name: 'Azure', cat: 'database', icon: 'fa-solid fa-cloud', query: 'Microsoft_Azure-0089D6?style=for-the-badge&logo=microsoft-azure&logoColor=white' },

  // TOOLS & OTHER
  { id: 'git', name: 'Git', cat: 'tools', icon: 'fa-brands fa-git-alt', query: 'Git-F05032?style=for-the-badge&logo=git&logoColor=white' },
  { id: 'github', name: 'GitHub', cat: 'tools', icon: 'fa-brands fa-github', query: 'GitHub-100000?style=for-the-badge&logo=github&logoColor=white' },
  { id: 'vscode', name: 'VS Code', cat: 'tools', icon: 'fa-solid fa-laptop-code', query: 'Visual_Studio_Code-007ACC?style=for-the-badge&logo=visual-studio-code&logoColor=white' },
  { id: 'figma', name: 'Figma', cat: 'tools', icon: 'fa-brands fa-figma', query: 'Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white' },
  { id: 'linux', name: 'Linux', cat: 'tools', icon: 'fa-brands fa-linux', query: 'Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black' },
  { id: 'postman', name: 'Postman', cat: 'tools', icon: 'fa-solid fa-paper-plane', query: 'Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white' },
  { id: 'npm', name: 'NPM', cat: 'tools', icon: 'fa-brands fa-npm', query: 'NPM-CB3837?style=for-the-badge&logo=npm&logoColor=white' },
  { id: 'yarn', name: 'Yarn', cat: 'tools', icon: 'fa-brands fa-yarn', query: 'Yarn-2C8EBB?style=for-the-badge&logo=yarn&logoColor=white' }
];

// Pre-select some common items for a great initial state
const INITIAL_SELECTED_TECHS = ['html5', 'css3', 'js', 'ts', 'react', 'nextjs', 'nodejs', 'mongodb', 'git', 'figma'];

const state = {
  profile: {
    name: '',
    role: 'Frontend Developer',
    experience: '3',
    emoji: '👋 🚀',
    tagline: 'Passionate about UI/UX and crafting responsive web experiences.',
    about: 'I am a details-focused frontend engineer devoted to developing beautiful, accessible, and high-performance digital solutions. With over 3 years of professional experience, I bridge the gap between pixel-perfect designs and clean, maintainable architecture.',
    highlights: [
      '💻 I’m currently working on building accessible design systems',
      '📚 I’m currently learning Next.js and advanced animations',
      '💬 Ask me about UI design principles and CSS hacks'
    ]
  },
  selectedTechIds: new Set(INITIAL_SELECTED_TECHS),
  socials: {
    linkedin: '',
    portfolio: '',
    youtubeUrl: '',
    youtubeSub: '',
    mediumUrl: '',
    mediumFollowers: '',
    instagramUrl: '',
    instagramFollowers: ''
  },
  widgets: {
    username: '',
    greeting: 'wave',
    pinned: '',
    snake: false,
    posts: false,
    typing: true,
    visitor: true,
    stats: true,
    streak: true,
    langs: true,
    trophies: true,
    theme: 'tokyonight',
    trophyTheme: 'darkhub'
  }
};

// ==========================================================================
// Component Initialization & DOM Caching
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  cacheDOM();
  bindEvents();
  initializeTechSelector();
  loadState();
  syncInputsWithState();
  updateMarkdownEngine();
});

let DOM = {};

function cacheDOM() {
  DOM = {
    // Form Sections Tab Buttons
    formNavBtns: document.querySelectorAll('.nav-btn'),
    formSections: document.querySelectorAll('.form-section'),
    
    // View Panel Tab Buttons
    viewTabBtns: document.querySelectorAll('.view-tab-btn'),
    tabPanes: document.querySelectorAll('.tab-pane'),

    // Profile inputs
    profName: document.getElementById('prof-name'),
    profRole: document.getElementById('prof-role'),
    profTagline: document.getElementById('prof-tagline'),
    profExperience: document.getElementById('prof-experience'),
    profEmoji: document.getElementById('prof-emoji'),
    profAbout: document.getElementById('prof-about'),
    bulletContainer: document.getElementById('bullet-container'),
    addBulletBtn: document.getElementById('add-bullet-btn'),

    // Tech Selector
    techSearch: document.getElementById('tech-search'),
    techCatPills: document.querySelectorAll('.cat-pill'),
    techSelectorGrid: document.getElementById('tech-selector-grid'),
    clearTechBtn: document.getElementById('clear-tech-btn'),

    // Social inputs
    socialLinkedin: document.getElementById('social-linkedin-url'),
    socialPortfolio: document.getElementById('social-portfolio-url'),
    socialYoutubeUrl: document.getElementById('social-youtube-url'),
    socialYoutubeCount: document.getElementById('social-youtube-count'),
    socialMediumUrl: document.getElementById('social-medium-url'),
    socialMediumCount: document.getElementById('social-medium-count'),
    socialInstagramUrl: document.getElementById('social-instagram-url'),
    socialInstagramCount: document.getElementById('social-instagram-count'),

    // Widgets inputs
    ghUsername: document.getElementById('gh-username'),
    autoFillBtn: document.getElementById('auto-fill-btn'),
    widgetPinned: document.getElementById('widget-pinned'),
    widgetTyping: document.getElementById('widget-typing'),
    widgetVisitor: document.getElementById('widget-visitor'),
    widgetStats: document.getElementById('widget-stats'),
    widgetStreak: document.getElementById('widget-streak'),
    widgetLangs: document.getElementById('widget-langs'),
    widgetTrophies: document.getElementById('widget-trophies'),
    widgetSnake: document.getElementById('widget-snake'),
    widgetPosts: document.getElementById('widget-posts'),
    greetingItems: document.querySelectorAll('[data-greeting]'),
    guideStepActions: document.getElementById('guide-step-actions'),
    guideActionList: document.getElementById('guide-action-list'),
    btnTabWorkflows: document.getElementById('btn-tab-workflows'),
    workflowsContainer: document.getElementById('workflows-container'),
    themeItems: document.querySelectorAll('[data-theme]'),
    trophyThemeItems: document.querySelectorAll('[data-trophy-theme]'),

    // Outputs
    previewUrlUsername: document.getElementById('preview-url-username'),
    ghDisplayName: document.getElementById('gh-display-name'),
    ghDisplayUsername: document.getElementById('gh-display-username'),
    ghDisplayPortfolio: document.getElementById('gh-display-portfolio'),
    previewMarkdownContent: document.getElementById('preview-markdown-content'),
    rawMarkdownCode: document.getElementById('raw-markdown-code'),
    markdownSize: document.getElementById('markdown-size'),
    readmeFileTitle: document.getElementById('readme-file-title'),
    guideUsernameExamples: [
      document.getElementById('guide-username-example'),
      document.getElementById('guide-username-example-2')
    ],

    // Actions
    copyMarkdownBtn: document.getElementById('copy-markdown-btn'),
    downloadMarkdownBtn: document.getElementById('download-markdown-btn'),
    toast: document.getElementById('copy-toast')
  };
}

// ==========================================================================
// Local Storage Persistence
// ==========================================================================

function saveState() {
  const stateCopy = JSON.parse(JSON.stringify(state));
  stateCopy.selectedTechIds = Array.from(state.selectedTechIds);
  localStorage.setItem('gitTransformState', JSON.stringify(stateCopy));
}

function loadState() {
  const saved = localStorage.getItem('gitTransformState');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (parsed.profile) Object.assign(state.profile, parsed.profile);
      if (parsed.socials) Object.assign(state.socials, parsed.socials);
      if (parsed.widgets) Object.assign(state.widgets, parsed.widgets);
      if (parsed.selectedTechIds) {
        state.selectedTechIds = new Set(parsed.selectedTechIds);
      }
    } catch (e) {
      console.error('Failed to parse saved state', e);
    }
  }
}

// Sync original state with form inputs
function syncInputsWithState() {
  DOM.profName.value = state.profile.name;
  DOM.profRole.value = state.profile.role;
  DOM.profTagline.value = state.profile.tagline;
  DOM.profExperience.value = state.profile.experience;
  DOM.profEmoji.value = state.profile.emoji;
  DOM.profAbout.value = state.profile.about;

  DOM.socialLinkedin.value = state.socials.linkedin;
  DOM.socialPortfolio.value = state.socials.portfolio;
  DOM.socialYoutubeUrl.value = state.socials.youtubeUrl;
  DOM.socialYoutubeCount.value = state.socials.youtubeSub;
  DOM.socialMediumUrl.value = state.socials.mediumUrl;
  DOM.socialMediumCount.value = state.socials.mediumFollowers;
  DOM.socialInstagramUrl.value = state.socials.instagramUrl;
  DOM.socialInstagramCount.value = state.socials.instagramFollowers;

  DOM.ghUsername.value = state.widgets.username;
  DOM.widgetPinned.value = state.widgets.pinned || '';
  DOM.widgetTyping.checked = state.widgets.typing;
  DOM.widgetVisitor.checked = state.widgets.visitor;
  DOM.widgetStats.checked = state.widgets.stats;
  DOM.widgetStreak.checked = state.widgets.streak;
  DOM.widgetLangs.checked = state.widgets.langs;
  DOM.widgetTrophies.checked = state.widgets.trophies;
  DOM.widgetSnake.checked = state.widgets.snake;
  DOM.widgetPosts.checked = state.widgets.posts;

  // Sync Highlights list
  DOM.bulletContainer.innerHTML = '';
  state.profile.highlights.forEach(h => {
    DOM.bulletContainer.appendChild(createHighlightInputElement(h));
  });
}

// ==========================================================================
// Event Binding & Form Handlers
// ==========================================================================

function bindEvents() {
  // 1. Sidebar Panel tab switching
  DOM.formNavBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      DOM.formNavBtns.forEach(b => b.classList.remove('active'));
      DOM.formSections.forEach(s => s.classList.remove('active'));
      
      btn.classList.add('active');
      const targetSection = document.getElementById(btn.getAttribute('data-section'));
      if (targetSection) targetSection.classList.add('active');
    });
  });

  // 2. Right panel tabs switching
  DOM.viewTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      DOM.viewTabBtns.forEach(b => b.classList.remove('active'));
      DOM.tabPanes.forEach(pane => pane.classList.remove('active'));

      btn.classList.add('active');
      const targetPane = document.getElementById(btn.getAttribute('data-tab'));
      if (targetPane) targetPane.classList.add('active');
    });
  });

  // 3. Realtime Input updates for profile text items
  const profileInputs = [DOM.profName, DOM.profRole, DOM.profTagline, DOM.profExperience, DOM.profEmoji, DOM.profAbout];
  profileInputs.forEach(input => {
    input.addEventListener('input', (e) => {
      const field = e.target.id.replace('prof-', '');
      state.profile[field] = e.target.value;
      updateMarkdownEngine();
    });
  });

  // 4. Custom bullet highlights list logic
  DOM.addBulletBtn.addEventListener('click', () => {
    const item = createHighlightInputElement('');
    DOM.bulletContainer.appendChild(item);
    item.querySelector('.bullet-input').focus();
    updateHighlightsState();
  });

  DOM.bulletContainer.addEventListener('input', () => {
    updateHighlightsState();
  });

  DOM.bulletContainer.addEventListener('click', (e) => {
    const removeBtn = e.target.closest('.remove-bullet-btn');
    if (removeBtn) {
      const item = removeBtn.closest('.bullet-item');
      item.remove();
      updateHighlightsState();
    }
  });

  // 5. Tech Search & Category Filter
  DOM.techSearch.addEventListener('input', filterTechCards);
  DOM.techCatPills.forEach(pill => {
    pill.addEventListener('click', () => {
      DOM.techCatPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      filterTechCards();
    });
  });

  DOM.clearTechBtn.addEventListener('click', () => {
    state.selectedTechIds.clear();
    const cards = DOM.techSelectorGrid.querySelectorAll('.tech-card');
    cards.forEach(c => c.classList.remove('selected'));
    updateMarkdownEngine();
  });

  // 6. Socials realtime updates
  const socialInputs = [DOM.socialLinkedin, DOM.socialPortfolio, DOM.socialYoutubeUrl, DOM.socialYoutubeCount, DOM.socialMediumUrl, DOM.socialMediumCount, DOM.socialInstagramUrl, DOM.socialInstagramCount];
  socialInputs.forEach(input => {
    input.addEventListener('input', () => {
      state.socials = {
        linkedin: DOM.socialLinkedin.value.trim(),
        portfolio: DOM.socialPortfolio.value.trim(),
        youtubeUrl: DOM.socialYoutubeUrl.value.trim(),
        youtubeSub: DOM.socialYoutubeCount.value.trim(),
        mediumUrl: DOM.socialMediumUrl.value.trim(),
        mediumFollowers: DOM.socialMediumCount.value.trim(),
        instagramUrl: DOM.socialInstagramUrl.value.trim(),
        instagramFollowers: DOM.socialInstagramCount.value.trim()
      };
      updateMarkdownEngine();
    });
  });

  // 7. Widgets & themes realtime updates
  if (DOM.autoFillBtn) {
    DOM.autoFillBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      const username = DOM.ghUsername.value.trim();
      if (!username) {
        showToast('Please enter a GitHub username first!');
        return;
      }
      
      const originalHTML = DOM.autoFillBtn.innerHTML;
      DOM.autoFillBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Auto-Fill';
      DOM.autoFillBtn.disabled = true;

      try {
        const res = await fetch(`https://api.github.com/users/${username}`);
        if (!res.ok) throw new Error('User not found');
        const data = await res.json();
        
        if (data.name) state.profile.name = data.name;
        if (data.bio) state.profile.about = data.bio;
        if (data.blog) {
          state.socials.portfolio = data.blog.replace(/^https?:\/\//, '');
        }
        
        syncInputsWithState();
        updateMarkdownEngine();
        showToast('Profile data auto-filled!');
      } catch (err) {
        showToast('Failed to fetch user data. Check username.');
      } finally {
        DOM.autoFillBtn.innerHTML = originalHTML;
        DOM.autoFillBtn.disabled = false;
      }
    });
  }

  DOM.ghUsername.addEventListener('input', (e) => {
    state.widgets.username = e.target.value.trim() || 'username';
    updateMarkdownEngine();
  });

  if (DOM.widgetPinned) {
    DOM.widgetPinned.addEventListener('input', (e) => {
      state.widgets.pinned = e.target.value;
      updateMarkdownEngine();
    });
  }

  const widgetToggles = [DOM.widgetTyping, DOM.widgetVisitor, DOM.widgetStats, DOM.widgetStreak, DOM.widgetLangs, DOM.widgetTrophies, DOM.widgetSnake, DOM.widgetPosts];
  widgetToggles.forEach(toggle => {
    toggle.addEventListener('change', () => {
      state.widgets.typing = DOM.widgetTyping.checked;
      state.widgets.visitor = DOM.widgetVisitor.checked;
      state.widgets.stats = DOM.widgetStats.checked;
      state.widgets.streak = DOM.widgetStreak.checked;
      state.widgets.langs = DOM.widgetLangs.checked;
      state.widgets.trophies = DOM.widgetTrophies.checked;
      state.widgets.snake = DOM.widgetSnake.checked;
      state.widgets.posts = DOM.widgetPosts.checked;
      updateMarkdownEngine();
    });
  });

  // Greeting animations click actions
  DOM.greetingItems.forEach(item => {
    item.addEventListener('click', () => {
      DOM.greetingItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      state.widgets.greeting = item.getAttribute('data-greeting');
      updateMarkdownEngine();
    });
  });

  // Themes list click actions
  DOM.themeItems.forEach(item => {
    item.addEventListener('click', () => {
      DOM.themeItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      state.widgets.theme = item.getAttribute('data-theme');
      updateMarkdownEngine();
    });
  });

  // Trophy themes click actions
  DOM.trophyThemeItems.forEach(item => {
    item.addEventListener('click', () => {
      DOM.trophyThemeItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      state.widgets.trophyTheme = item.getAttribute('data-trophy-theme');
      updateMarkdownEngine();
    });
  });

  // 8. Copy and Download trigger events
  DOM.copyMarkdownBtn.addEventListener('click', copyMarkdownToClipboard);
  DOM.downloadMarkdownBtn.addEventListener('click', downloadMarkdownFile);
}

// Create single highlight input element in DOM
function createHighlightInputElement(value) {
  const div = document.createElement('div');
  div.className = 'bullet-item';
  div.innerHTML = `
    <input type="text" class="bullet-input" placeholder="Introduce a skill or interesting personal fact" value="${value}">
    <button class="remove-bullet-btn"><i class="fa-solid fa-trash-can"></i></button>
  `;
  return div;
}

// Pull all highlight bullet values from DOM and update state
function updateHighlightsState() {
  const inputs = DOM.bulletContainer.querySelectorAll('.bullet-input');
  state.profile.highlights = Array.from(inputs).map(inp => inp.value.trim()).filter(val => val !== '');
  updateMarkdownEngine();
}

// Initialize and generate tech list grids
function initializeTechSelector() {
  DOM.techSelectorGrid.innerHTML = '';
  TECH_CATALOG.forEach(tech => {
    const card = document.createElement('div');
    card.className = `tech-card ${state.selectedTechIds.has(tech.id) ? 'selected' : ''}`;
    card.setAttribute('data-id', tech.id);
    card.setAttribute('data-name', tech.name);
    card.setAttribute('data-cat', tech.cat);
    
    card.innerHTML = `
      <i class="${tech.icon}"></i>
      <span>${tech.name}</span>
    `;

    card.addEventListener('click', () => {
      if (state.selectedTechIds.has(tech.id)) {
        state.selectedTechIds.delete(tech.id);
        card.classList.remove('selected');
      } else {
        state.selectedTechIds.add(tech.id);
        card.classList.add('selected');
      }
      updateMarkdownEngine();
    });

    DOM.techSelectorGrid.appendChild(card);
  });
}

// Filter cards inside the selection panel
function filterTechCards() {
  const searchQuery = DOM.techSearch.value.toLowerCase().trim();
  const selectedCat = document.querySelector('.cat-pill.active').getAttribute('data-cat');
  const cards = DOM.techSelectorGrid.querySelectorAll('.tech-card');

  cards.forEach(card => {
    const name = card.getAttribute('data-name').toLowerCase();
    const cat = card.getAttribute('data-cat');
    const matchesSearch = name.includes(searchQuery);
    const matchesCat = (selectedCat === 'all') || (cat === selectedCat);

    if (matchesSearch && matchesCat) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

// ==========================================================================
// The Core Markdown Builder Engine
// ==========================================================================

function updateMarkdownEngine() {
  const md = compileMarkdown();
  
  // 1. Sync file-size metadata badge in terminal
  const sizeKb = (new Blob([md]).size / 1024).toFixed(2);
  DOM.markdownSize.innerText = `${sizeKb} KB`;

  // 2. Render code view
  DOM.rawMarkdownCode.innerText = md;

  // 3. Synchronize Chrome preview frame tags
  DOM.previewUrlUsername.innerText = state.widgets.username;
  DOM.ghDisplayName.innerText = state.profile.name || 'Your Name';
  DOM.ghDisplayUsername.innerText = state.widgets.username || 'username';
  DOM.ghDisplayPortfolio.innerText = state.socials.portfolio || 'website.dev';
  DOM.readmeFileTitle.innerText = `${state.widgets.username || 'username'} / README.md`;
  
  // Update timeline examples
  DOM.guideUsernameExamples.forEach(el => {
    if (el) el.innerText = state.widgets.username || 'username';
  });

  // Update Guide Action List
  if (state.widgets.snake || state.widgets.posts) {
    DOM.guideStepActions.style.display = 'block';
    let actionHTML = '';
    if (state.widgets.snake) {
      actionHTML += `<li><strong>Snake Graph:</strong> Create a new GitHub Action workflow named <code>snake.yml</code> in your profile repo. <a href="https://github.com/Platane/snk#github-action" target="_blank" class="accent-link">Use this code</a>.</li>`;
    }
    if (state.widgets.posts) {
      actionHTML += `<li><strong>Latest Posts:</strong> Create a new GitHub Action workflow named <code>blog-post-workflow.yml</code>. <a href="https://github.com/gautamkrishnar/blog-post-workflow" target="_blank" class="accent-link">Use this code</a>.</li>`;
    }
    DOM.guideActionList.innerHTML = actionHTML;
  } else {
    DOM.guideStepActions.style.display = 'none';
  }

  // 4. Render high fidelity interactive Markdown to HTML Live Preview
  // For rendering, marked handles standard markdown. Custom elements require HTML wrappers
  const compiledHtml = marked.parse(md);
  DOM.previewMarkdownContent.innerHTML = compiledHtml;
  
  generateWorkflows();
  saveState();
}

// Generate complete Markdown text structure
function compileMarkdown() {
  const p = state.profile;
  const s = state.socials;
  const w = state.widgets;
  
  const username = w.username || 'username';
  const theme = w.theme || 'tokyonight';
  const trophyTheme = w.trophyTheme || 'darkhub';

  let markdown = '';

  const GREETING_GIFS = {
    wave: 'https://media.giphy.com/media/hvRJCLFzcasrR4ia7z/giphy.gif',
    rocket: 'https://media.giphy.com/media/1n4FT4jRMAOSrO0V6u/giphy.gif',
    cat: 'https://media.giphy.com/media/ICOgUNjpvO0PC/giphy.gif',
    robot: 'https://media.giphy.com/media/26gsjCZpPolPr3sBy/giphy.gif'
  };
  const greetingGif = GREETING_GIFS[w.greeting] || GREETING_GIFS.wave;

  // SECTION A: TITLE HEADER (WAVING EMOTE & ANIMATED TYPING WIDGET)
  markdown += `<h1 align="center">\n`;
  markdown += `  ${p.emoji ? p.emoji.split(' ')[0] : '👋'} Hi, I'm ${p.name || 'Your Name'}\n`;
  markdown += `  <img src="${greetingGif}" width="28">\n`;
  markdown += `</h1>\n\n`;

  // 1. Visitor views counter
  if (w.visitor) {
    markdown += `<p align="center">\n`;
    markdown += `  <img src="https://komarev.com/normal-badge.png?key=${username}&label=PROFILE%20VIEWS&color=007acc&style=flat-square" alt="visitor counter" />\n`;
    markdown += `</p>\n\n`;
  }

  // 2. Typing SVG Widget
  if (w.typing) {
    const roles = encodeURIComponent(p.role || 'Developer');
    const tagline = encodeURIComponent(p.tagline || '');
    const lines = [roles];
    if (p.tagline) lines.push(tagline);
    
    markdown += `<p align="center">\n`;
    markdown += `  <a href="https://git.io/typing-svg">\n`;
    markdown += `    <img src="https://readme-typing-svg.demolab.com?font=Outfit&size=22&duration=3000&pause=1000&color=38BDF8&center=true&vCenter=true&width=435&lines=${roles};${tagline}" alt="Typing SVG" />\n`;
    markdown += `  </a>\n`;
    markdown += `</p>\n\n`;
  }

  markdown += `---\n\n`;

  // SECTION B: ABOUT ME SECTION
  markdown += `### <img src="https://media2.giphy.com/media/QssGEmpkyEOhBCb7Ke/giphy.gif?cid=ecf05e47852dd2409ae38794337caf5d8d66cf77e0a340b2&rid=giphy.gif" width="22"> About Me\n\n`;
  
  if (p.about) {
    markdown += `${p.about}\n\n`;
  } else {
    markdown += `I'm a passionate **${p.role}** with **${p.experience} years** of experience working in tech.\n\n`;
  }

  // Highlights list
  if (p.highlights.length > 0) {
    p.highlights.forEach(h => {
      markdown += `- ${h}\n`;
    });
    markdown += `\n`;
  }

  markdown += `---\n\n`;

  // SECTION C: TECH STACK BADGES
  markdown += `### <img src="https://raw.githubusercontent.com/Martinator/Martinator/master/src/components/Introduction/stack.gif" width="22"> Tech Stack\n\n`;
  
  // Categorize selected tech stack
  const selectedTechs = TECH_CATALOG.filter(tech => state.selectedTechIds.has(tech.id));
  
  if (selectedTechs.length > 0) {
    const categories = {
      frontend: { name: '🌐 Frontend', items: [] },
      backend: { name: '⚙️ Backend & Languages', items: [] },
      database: { name: '🗄️ Database & Cloud', items: [] },
      tools: { name: '🛠️ Tools & DevOps', items: [] }
    };

    selectedTechs.forEach(tech => {
      if (categories[tech.cat]) {
        categories[tech.cat].items.push(tech);
      }
    });

    Object.keys(categories).forEach(key => {
      const cat = categories[key];
      if (cat.items.length > 0) {
        markdown += `**${cat.name}**\n\n`;
        markdown += `<p align="left">\n`;
        cat.items.forEach(tech => {
          markdown += `  <a href="#" target="_blank"><img src="https://img.shields.io/badge/${tech.query}" alt="${tech.name}"/></a>\n`;
        });
        markdown += `</p>\n\n`;
      }
    });
  } else {
    markdown += `<p>No technologies selected yet. Select some in the Design Panel!</p>\n\n`;
  }

  markdown += `---\n\n`;

  // SECTION D: SOCIAL LINKS WITH LIVE STAT BADGES
  markdown += `### 🤝 Connect with Me\n\n`;
  markdown += `<p align="left">\n`;

  let hasSocials = false;

  if (s.linkedin) {
    const link = s.linkedin.startsWith('http') ? s.linkedin : `https://${s.linkedin}`;
    markdown += `  <a href="${link}" target="_blank">\n`;
    markdown += `    <img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />\n`;
    markdown += `  </a>\n`;
    hasSocials = true;
  }

  if (s.portfolio) {
    const link = s.portfolio.startsWith('http') ? s.portfolio : `https://${s.portfolio}`;
    markdown += `  <a href="${link}" target="_blank">\n`;
    markdown += `    <img src="https://img.shields.io/badge/Portfolio-000000?style=for-the-badge&logo=About.me&logoColor=white" alt="Portfolio" />\n`;
    markdown += `  </a>\n`;
    hasSocials = true;
  }

  if (s.youtubeUrl) {
    const link = s.youtubeUrl.startsWith('http') ? s.youtubeUrl : `https://youtube.com/${s.youtubeUrl}`;
    const subLabel = s.youtubeSub ? `-${s.youtubeSub}%20Subscribers` : '';
    markdown += `  <a href="${link}" target="_blank">\n`;
    markdown += `    <img src="https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white${subLabel}" alt="YouTube" />\n`;
    markdown += `  </a>\n`;
    hasSocials = true;
  }

  if (s.mediumUrl) {
    const link = s.mediumUrl.startsWith('http') ? s.mediumUrl : `https://medium.com/${s.mediumUrl}`;
    const folLabel = s.mediumFollowers ? `-${s.mediumFollowers}%20Followers` : '';
    markdown += `  <a href="${link}" target="_blank">\n`;
    markdown += `    <img src="https://img.shields.io/badge/Medium-12100E?style=for-the-badge&logo=medium&logoColor=white${folLabel}" alt="Medium" />\n`;
    markdown += `  </a>\n`;
    hasSocials = true;
  }

  if (s.instagramUrl) {
    const link = s.instagramUrl.startsWith('http') ? s.instagramUrl : `https://instagram.com/${s.instagramUrl}`;
    const folLabel = s.instagramFollowers ? `-${s.instagramFollowers}%20Followers` : '';
    markdown += `  <a href="${link}" target="_blank">\n`;
    markdown += `    <img src="https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white${folLabel}" alt="Instagram" />\n`;
    markdown += `  </a>\n`;
    hasSocials = true;
  }

  if (!hasSocials) {
    markdown += `  <span>No social networks set. Add yours in the socials tab!</span>\n`;
  }

  markdown += `</p>\n\n`;
  markdown += `---\n\n`;

  // SECTION E: GITHUB INTERACTIVE METRIC CARDS
  if (w.stats || w.streak || w.langs || w.trophies) {
    markdown += `### 📊 GitHub Metrics\n\n`;
    
    // Trophies at top of stats
    if (w.trophies) {
      markdown += `<p align="center">\n`;
      markdown += `  <a href="https://github.com/ryo-ma/github-profile-trophy">\n`;
      markdown += `    <img src="https://github-profile-trophy.vercel.app/?username=${username}&theme=${trophyTheme}&row=1&column=7" alt="GitHub Profile Trophies" />\n`;
      markdown += `  </a>\n`;
      markdown += `</p>\n\n`;
    }

    if (w.stats || w.streak || w.langs) {
      markdown += `<p align="center">\n`;
      
      // Main Stats Card
      if (w.stats) {
        markdown += `  <a href="https://github.com/anuraghazra/github-readme-stats">\n`;
        markdown += `    <img src="https://github-readme-stats.vercel.app/api?username=${username}&theme=${theme}&show_icons=true&count_private=true" alt="GitHub Stats Card" />\n`;
        markdown += `  </a>\n`;
      }

      // Languages and Streak side by side/nested
      if (w.langs) {
        markdown += `  <a href="https://github.com/anuraghazra/github-readme-stats">\n`;
        markdown += `    <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&theme=${theme}&layout=compact" alt="Top Languages Card" />\n`;
        markdown += `  </a>\n`;
      }

      if (w.streak) {
        markdown += `  <br/>\n`;
        markdown += `  <a href="https://github.com/ashutoshgctr/github-readme-streak-stats">\n`;
        markdown += `    <img src="https://github-readme-streak-stats.herokuapp.com/?user=${username}&theme=${theme}" alt="GitHub Streak Card" />\n`;
        markdown += `  </a>\n`;
      }

      markdown += `</p>\n\n`;
    }

    if (w.snake) {
      markdown += `<p align="center">\n`;
      markdown += `  <img src="https://raw.githubusercontent.com/${username}/${username}/output/github-contribution-grid-snake.svg" alt="Snake Graph" />\n`;
      markdown += `</p>\n\n`;
    }

    markdown += `---\n\n`;
  }

  if (w.pinned && w.pinned.trim() !== '') {
    const repos = w.pinned.split(',').map(r => r.trim()).filter(r => r !== '');
    if (repos.length > 0) {
      markdown += `### 📌 Pinned Repositories\n\n`;
      markdown += `<p align="center">\n`;
      repos.forEach(repo => {
        markdown += `  <a href="https://github.com/${username}/${repo}">\n`;
        markdown += `    <img src="https://github-readme-stats.vercel.app/api/pin/?username=${username}&repo=${repo}&theme=${theme}" alt="${repo}" />\n`;
        markdown += `  </a>\n`;
      });
      markdown += `</p>\n\n`;
      markdown += `---\n\n`;
    }
  }

  if (w.posts) {
    markdown += `### ✍️ Latest Blog Posts / Videos\n\n`;
    markdown += `<!-- BLOG-POST-LIST:START -->\n`;
    markdown += `<!-- BLOG-POST-LIST:END -->\n\n`;
    markdown += `---\n\n`;
  }

  // FOOTER & METRIC LOGS
  markdown += `<p align="center">\n`;
  markdown += `  ⚡ Designed using <a href="https://github.com" target="_blank">GitTransform</a>\n`;
  markdown += `</p>\n`;

  return markdown;
}

// ==========================================================================
// Export Utilities (Copy Code & File Blobs)
// ==========================================================================

function copyMarkdownToClipboard() {
  const md = compileMarkdown();
  navigator.clipboard.writeText(md).then(() => {
    showToast('Markdown copied to clipboard!');
  }).catch(err => {
    console.error('Failed to copy text: ', err);
    showToast('Failed to copy. Please manually select and copy.');
  });
}

function downloadMarkdownFile() {
  const md = compileMarkdown();
  const blob = new Blob([md], { type: 'text/markdown;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'README.md');
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  showToast('README.md file downloaded successfully!');
}

function showToast(message) {
  DOM.toast.querySelector('.toast-message').innerText = message;
  DOM.toast.classList.add('show');
  
  setTimeout(() => {
    DOM.toast.classList.remove('show');
  }, 3500);
}

// Add a global copy helper function for the workflow buttons
window.copyCodeBlock = function(btn) {
  const code = btn.nextElementSibling.innerText;
  navigator.clipboard.writeText(code).then(() => {
    showToast('Workflow code copied!');
  });
}

function generateWorkflows() {
  if (!DOM.btnTabWorkflows) return;

  let hasWorkflows = false;
  let html = '';
  const username = state.widgets.username || 'username';

  if (state.widgets.snake) {
    hasWorkflows = true;
    const snakeCode = `name: Generate Datas
on:
  schedule:
    - cron: "* */12 * * *"
  workflow_dispatch:
jobs:
  build:
    name: Jobs to update datas
    runs-on: ubuntu-latest
    steps:
      - uses: Platane/snk@v3
        with:
          github_user_name: ${username}
          outputs: |
            dist/github-contribution-grid-snake.svg
            dist/github-contribution-grid-snake-dark.svg?palette=github-dark
      - uses: crazy-max/ghaction-github-pages@v3.1.0
        with:
          target_branch: output
          build_dir: dist
        env:
          GITHUB_TOKEN: \${{ secrets.GITHUB_TOKEN }}`;
          
    html += `
      <div style="background: var(--surface-light); border: 1px solid rgba(255,255,255,0.05); border-radius: 8px; overflow: hidden;">
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 1rem; background: rgba(0,0,0,0.2); border-bottom: 1px solid rgba(255,255,255,0.05);">
          <span style="font-family: var(--font-mono); font-size: 0.85rem; color: var(--text-light);"><i class="fa-brands fa-github"></i> snake.yml</span>
          <button onclick="copyCodeBlock(this)" class="secondary-btn" style="padding: 0.3rem 0.8rem; font-size: 0.8rem; margin: 0;"><i class="fa-regular fa-copy"></i> Copy</button>
          <pre style="display:none;">${snakeCode}</pre>
        </div>
        <div style="padding: 1rem; overflow-x: auto; font-family: var(--font-mono); font-size: 0.85rem; color: #a6accd; white-space: pre;">${snakeCode.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
      </div>
    `;
  }

  if (state.widgets.posts) {
    hasWorkflows = true;
    const blogCode = `name: Latest blog post workflow
on:
  schedule:
    - cron: '0 * * * *'
  workflow_dispatch:
permissions:
  contents: write
jobs:
  update-readme-with-blog:
    name: Update this repo's README with latest blog posts
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Pull in dev.to posts
        uses: gautamkrishnar/blog-post-workflow@v1
        with:
          feed_list: "https://dev.to/feed/${state.socials.mediumUrl || username}"`;
          
    html += `
      <div style="background: var(--surface-light); border: 1px solid rgba(255,255,255,0.05); border-radius: 8px; overflow: hidden;">
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 1rem; background: rgba(0,0,0,0.2); border-bottom: 1px solid rgba(255,255,255,0.05);">
          <span style="font-family: var(--font-mono); font-size: 0.85rem; color: var(--text-light);"><i class="fa-brands fa-github"></i> blog-post-workflow.yml</span>
          <button onclick="copyCodeBlock(this)" class="secondary-btn" style="padding: 0.3rem 0.8rem; font-size: 0.8rem; margin: 0;"><i class="fa-regular fa-copy"></i> Copy</button>
          <pre style="display:none;">${blogCode}</pre>
        </div>
        <div style="padding: 1rem; overflow-x: auto; font-family: var(--font-mono); font-size: 0.85rem; color: #a6accd; white-space: pre;">${blogCode.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
      </div>
    `;
  }

  if (hasWorkflows) {
    DOM.btnTabWorkflows.style.display = 'inline-block';
    DOM.workflowsContainer.innerHTML = html;
  } else {
    DOM.btnTabWorkflows.style.display = 'none';
    DOM.workflowsContainer.innerHTML = '<p style="color: var(--text-light); text-align: center; padding: 2rem;">No workflow files required for your current widget selection.</p>';
    
    // Switch to code tab if workflows tab is currently active but hidden
    if (DOM.btnTabWorkflows.classList.contains('active')) {
      document.querySelector('[data-tab="tab-code"]').click();
    }
  }
}
