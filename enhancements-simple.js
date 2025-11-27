// Portfolio Generator Enhancements - Simple Working Version
// Created by Saif Ali Shugan (HackerZ35)

console.log('🎨 Loading enhancements...');

// Wait for DOM and portfolioState to be ready
window.addEventListener('DOMContentLoaded', function() {
  console.log('📄 DOM loaded, checking for portfolioState...');
  
  // Simple check - retry a few times if needed
  let retries = 0;
  const maxRetries = 10;
  
  function init() {
    retries++;
    
    if (typeof portfolioState === 'undefined') {
      if (retries < maxRetries) {
        console.log(`⏳ Retry ${retries}/${maxRetries}...`);
        setTimeout(init, 100);
      } else {
        console.error('❌ Could not find portfolioState after', maxRetries, 'attempts');
      }
      return;
    }
    
    console.log('✅ Found portfolioState!', portfolioState);
    setupEnhancements();
  }
  
  init();
});

function setupEnhancements() {
  console.log('🚀 Setting up enhancements...');
  
  // Initialize arrays if they don't exist
  if (!portfolioState.experience) portfolioState.experience = [];
  if (!portfolioState.education) portfolioState.education = [];
  
  // Setup Experience button
  const expBtn = document.getElementById('add-experience-btn');
  if (expBtn) {
    console.log('✅ Found experience button');
    expBtn.addEventListener('click', function() {
      console.log('💼 Adding experience...');
      portfolioState.experience.push({
        title: '',
        company: '',
        duration: '',
        description: ''
      });
      renderExperience();
      updatePreviewExperience();
    });
  } else {
    console.error('❌ Experience button not found');
  }
  
  // Setup Education button
  const eduBtn = document.getElementById('add-education-btn');
  if (eduBtn) {
    console.log('✅ Found education button');
    eduBtn.addEventListener('click', function() {
      console.log('🎓 Adding education...');
      portfolioState.education.push({
        degree: '',
        school: '',
        year: '',
        description: ''
      });
      renderEducation();
      updatePreviewEducation();
    });
  } else {
    console.error('❌ Education button not found');
  }
  
  // Setup Theme button and popup
  const themeBtn = document.getElementById('theme-btn');
  const themePopup = document.getElementById('theme-popup');
  const fontBtn = document.getElementById('font-btn');
  const fontPopup = document.getElementById('font-popup');
  
  if (themeBtn && themePopup) {
    console.log('✅ Found theme controls');
    
    // Toggle theme popup
    themeBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      themePopup.style.display = themePopup.style.display === 'none' ? 'block' : 'none';
      fontPopup.style.display = 'none';
    });
    
    // Theme selection
    document.querySelectorAll('.theme-option').forEach(option => {
      option.addEventListener('click', function() {
        const theme = this.dataset.theme;
        console.log('🎨 Theme changed to:', theme);
        portfolioState.selectedTheme = theme;
        applyThemeToPreview(theme);
        themePopup.style.display = 'none';
      });
    });
  }
  
  if (fontBtn && fontPopup) {
    console.log('✅ Found font controls');
    
    // Toggle font popup
    fontBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      fontPopup.style.display = fontPopup.style.display === 'none' ? 'block' : 'none';
      themePopup.style.display = 'none';
    });
    
    // Font selection
    document.querySelectorAll('.font-option').forEach(option => {
      option.addEventListener('click', function() {
        const font = this.dataset.font;
        console.log('🔤 Font changed to:', font);
        portfolioState.selectedFont = font;
        applyFontToPreview(font);
        fontPopup.style.display = 'none';
      });
    });
  }
  
  // Close popups when clicking outside
  document.addEventListener('click', function() {
    if (themePopup) themePopup.style.display = 'none';
    if (fontPopup) fontPopup.style.display = 'none';
  });
  
  // Apply default theme on load
  const defaultTheme = portfolioState.selectedTheme || 'purple-dream';
  applyThemeToPreview(defaultTheme);
  
  console.log('✨ Enhancements ready by Saif Ali Shugan (HackerZ35)');
}

// Render experience form inputs
function renderExperience() {
  const container = document.getElementById('experience-container');
  if (!container) return;
  
  container.innerHTML = '';
  
  portfolioState.experience.forEach((exp, index) => {
    const div = document.createElement('div');
    div.className = 'project-group';
    div.innerHTML = `
      <div class="project-header">
        <h3>Experience ${index + 1}</h3>
        <button type="button" class="btn-remove" onclick="removeExperience(${index})">Remove</button>
      </div>
      <div class="form-group">
        <label>Job Title</label>
        <input type="text" value="${exp.title || ''}" onchange="updateExperience(${index}, 'title', this.value)" placeholder="Senior Developer">
      </div>
      <div class="form-group">
        <label>Company</label>
        <input type="text" value="${exp.company || ''}" onchange="updateExperience(${index}, 'company', this.value)" placeholder="Tech Corp">
      </div>
      <div class="form-group">
        <label>Duration</label>
        <input type="text" value="${exp.duration || ''}" onchange="updateExperience(${index}, 'duration', this.value)" placeholder="2020 - Present">
      </div>
      <div class="form-group">
        <label>Description</label>
        <textarea rows="3" onchange="updateExperience(${index}, 'description', this.value)" placeholder="Key responsibilities...">${exp.description || ''}</textarea>
      </div>
    `;
    container.appendChild(div);
  });
}

// Render education form inputs
function renderEducation() {
  const container = document.getElementById('education-container');
  if (!container) return;
  
  container.innerHTML = '';
  
  portfolioState.education.forEach((edu, index) => {
    const div = document.createElement('div');
    div.className = 'project-group';
    div.innerHTML = `
      <div class="project-header">
        <h3>Education ${index + 1}</h3>
        <button type="button" class="btn-remove" onclick="removeEducation(${index})">Remove</button>
      </div>
      <div class="form-group">
        <label>Degree</label>
        <input type="text" value="${edu.degree || ''}" onchange="updateEducation(${index}, 'degree', this.value)" placeholder="Bachelor of Science">
      </div>
      <div class="form-group">
        <label>School</label>
        <input type="text" value="${edu.school || ''}" onchange="updateEducation(${index}, 'school', this.value)" placeholder="University Name">
      </div>
      <div class="form-group">
        <label>Year</label>
        <input type="text" value="${edu.year || ''}" onchange="updateEducation(${index}, 'year', this.value)" placeholder="2018 - 2022">
      </div>
      <div class="form-group">
        <label>Description</label>
        <textarea rows="2" onchange="updateEducation(${index}, 'description', this.value)" placeholder="GPA, honors...">${edu.description || ''}</textarea>
      </div>
    `;
    container.appendChild(div);
  });
}

// Update functions
function updateExperience(index, field, value) {
  portfolioState.experience[index][field] = value;
  updatePreviewExperience();
}

function updateEducation(index, field, value) {
  portfolioState.education[index][field] = value;
  updatePreviewEducation();
}

function removeExperience(index) {
  portfolioState.experience.splice(index, 1);
  renderExperience();
  updatePreviewExperience();
}

function removeEducation(index) {
  portfolioState.education.splice(index, 1);
  renderEducation();
  updatePreviewEducation();
}

// Update preview
function updatePreviewExperience() {
  const container = document.getElementById('preview-experience-container');
  if (!container) return;
  
  if (portfolioState.experience.length === 0) {
    container.innerHTML = '';
    return;
  }
  
  container.innerHTML = portfolioState.experience.map(exp => `
    <div class="experience-item">
      <h3>${exp.title || 'Job Title'}</h3>
      <p class="company">${exp.company || 'Company'}</p>
      <p class="duration">${exp.duration || 'Duration'}</p>
      <p class="description">${exp.description || ''}</p>
    </div>
  `).join('');
}

function updatePreviewEducation() {
  const container = document.getElementById('preview-education-container');
  if (!container) return;
  
  if (portfolioState.education.length === 0) {
    container.innerHTML = '';
    return;
  }
  
  container.innerHTML = portfolioState.education.map(edu => `
    <div class="education-item">
      <h3>${edu.degree || 'Degree'}</h3>
      <p class="school">${edu.school || 'School'}</p>
      <p class="year">${edu.year || 'Year'}</p>
      ${edu.description ? `<p class="description">${edu.description}</p>` : ''}
    </div>
  `).join('');
}

// Professional color palettes - carefully curated for harmony
const themes = {
  'purple-dream': { 
    primary: '#6366f1', 
    secondary: '#8b5cf6', 
    accent: '#a78bfa',
    bg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    bodyBg: '#f8f9ff',
    name: 'Purple Dream'
  },
  'ocean-breeze': { 
    primary: '#0891b2', 
    secondary: '#06b6d4', 
    accent: '#22d3ee',
    bg: 'linear-gradient(135deg, #0891b2 0%, #06b6d4 100%)',
    bodyBg: '#f0f9ff',
    name: 'Ocean Breeze'
  },
  'sunset-glow': { 
    primary: '#ea580c', 
    secondary: '#f97316', 
    accent: '#fb923c',
    bg: 'linear-gradient(135deg, #ea580c 0%, #f97316 100%)',
    bodyBg: '#fff7ed',
    name: 'Sunset Glow'
  },
  'forest-mist': { 
    primary: '#059669', 
    secondary: '#10b981', 
    accent: '#34d399',
    bg: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
    bodyBg: '#f0fdf4',
    name: 'Forest Mist'
  },
  'midnight-sky': { 
    primary: '#1e40af', 
    secondary: '#3b82f6', 
    accent: '#60a5fa',
    bg: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)',
    bodyBg: '#eff6ff',
    name: 'Midnight Sky'
  },
  'cherry-blossom': { 
    primary: '#db2777', 
    secondary: '#ec4899', 
    accent: '#f472b6',
    bg: 'linear-gradient(135deg, #db2777 0%, #ec4899 100%)',
    bodyBg: '#fdf2f8',
    name: 'Cherry Blossom'
  }
};

// Apply theme to the PREVIEW pane only
function applyThemeToPreview(themeName) {
  const theme = themes[themeName];
  if (!theme) return;
  
  // Change the entire preview pane background
  const previewPane = document.querySelector('.preview-pane');
  if (previewPane) {
    previewPane.style.background = theme.bodyBg;
  }
  
  // Change preview container background
  const previewContainer = document.querySelector('.preview-container');
  if (previewContainer) {
    previewContainer.style.background = '#ffffff';
  }
  
  // Update header with gradient
  const previewHeader = document.getElementById('preview-header');
  if (previewHeader) {
    previewHeader.style.background = theme.bg;
  }
  
  // Update section heading icons color and all hover effects
  const styleId = 'dynamic-theme-colors';
  let styleEl = document.getElementById(styleId);
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = styleId;
    document.head.appendChild(styleEl);
  }
  styleEl.textContent = `
    /* Section heading icons */
    .preview-section h2::before {
      background: ${theme.primary} !important;
    }
    .preview-section h2 {
      border-bottom-color: ${theme.primary}33 !important;
    }
    
    /* Project card hover effects */
    .project-card::before {
      background: ${theme.primary} !important;
    }
    .project-card:hover {
      border-color: ${theme.primary} !important;
    }
    .project-card a {
      color: ${theme.primary} !important;
    }
    
    /* Experience item hover effects */
    .experience-item::before {
      background: ${theme.primary} !important;
    }
    .experience-item:hover {
      border-color: ${theme.primary} !important;
    }
    .experience-item .company {
      color: ${theme.primary} !important;
    }
    
    /* Education item hover effects */
    .education-item::before {
      background: ${theme.primary} !important;
    }
    .education-item:hover {
      border-color: ${theme.primary} !important;
    }
    .education-item .school {
      color: ${theme.primary} !important;
    }
    
    /* Download CV button */
    .download-cv-btn {
      color: ${theme.primary} !important;
    }
  `;
  
  // Update skill tags color
  const skillTags = document.querySelectorAll('.skill-tag');
  skillTags.forEach(tag => {
    tag.style.background = `linear-gradient(135deg, ${theme.primary} 0%, ${theme.accent} 100%)`;
  });
  
  // Update social links color
  const socialLinks = document.querySelectorAll('.social-link');
  socialLinks.forEach(link => {
    link.style.background = `linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%)`;
  });
  
  console.log('✅ Theme applied to preview:', themeName);
}

// This function will be used during export to get the theme CSS
window.getSelectedThemeCSS = function() {
  const themeName = portfolioState.selectedTheme || 'purple-dream';
  const theme = themes[themeName];
  if (!theme) return '';
  
  return `
    /* Theme: ${theme.name} - Selected by user */
    :root {
      --primary-color: ${theme.primary};
      --secondary-color: ${theme.secondary};
    }
    
    .portfolio-header {
      background: ${theme.bg} !important;
    }
    
    .skill-tag {
      background: linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%) !important;
    }
    
    .social-link {
      background: linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%) !important;
    }
  `;
};


// Apply font to preview
function applyFontToPreview(fontName) {
  const fonts = {
    'system': '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    'inter': '"Inter", sans-serif',
    'poppins': '"Poppins", sans-serif',
    'playfair': '"Playfair Display", serif',
    'mono': '"Roboto Mono", monospace'
  };
  
  const previewContainer = document.querySelector('.preview-container');
  if (previewContainer && fonts[fontName]) {
    previewContainer.style.fontFamily = fonts[fontName];
    
    // Load Google Font if needed
    if (fontName !== 'system' && !document.getElementById(`font-${fontName}`)) {
      const link = document.createElement('link');
      link.id = `font-${fontName}`;
      link.rel = 'stylesheet';
      const fontUrls = {
        'inter': 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap',
        'poppins': 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap',
        'playfair': 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&display=swap',
        'mono': 'https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@400;500;600;700&display=swap'
      };
      link.href = fontUrls[fontName];
      document.head.appendChild(link);
    }
  }
  
  console.log('✅ Font applied to preview:', fontName);
}
