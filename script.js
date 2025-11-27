// Portfolio Generator Application Logic

// ============================================================================
// APPLICATION STATE
// ============================================================================

/**
 * Central state object holding all portfolio data
 * This serves as the single source of truth for the application
 */
const portfolioState = {
  name: "",
  role: "",
  about: "",
  skills: "",
  photoUrl: "",
  photoFile: null,        // Base64 encoded photo
  photoFileName: "",
  cvFile: null,           // Base64 encoded CV
  cvFileName: "",
  projects: [],
  experience: [],
  education: [],
  social: {
    facebook: "",
    twitter: "",
    linkedin: "",
    email: "",
    website: ""
  },
  theme: {
    preset: "purple",
    primaryColor: "#6366f1",
    secondaryColor: "#ec4899",
    fontStyle: "modern",
    layoutStyle: "minimal"
  }
};

// Make portfolioState available globally for enhancements.js
window.portfolioState = portfolioState;

// ============================================================================
// STATE MANAGEMENT HELPERS
// ============================================================================

/**
 * Updates a top-level field in the portfolio state
 * @param {string} field - The field name to update
 * @param {*} value - The new value
 */
function updateStateField(field, value) {
  if (portfolioState.hasOwnProperty(field)) {
    portfolioState[field] = value;
  }
}

/**
 * Updates a social link field in the portfolio state
 * @param {string} platform - The social platform (github, linkedin, email, website)
 * @param {string} value - The URL or email value
 */
function updateSocialLink(platform, value) {
  if (portfolioState.social.hasOwnProperty(platform)) {
    portfolioState.social[platform] = value;
  }
}

/**
 * Adds a new project to the portfolio state
 * @param {Object} project - Project object with title, description, and link
 */
function addProject(project) {
  portfolioState.projects.push({
    title: project.title || "",
    description: project.description || "",
    link: project.link || ""
  });
}

/**
 * Updates an existing project at a specific index
 * @param {number} index - The index of the project to update
 * @param {Object} updates - Object containing fields to update
 */
function updateProject(index, updates) {
  if (index >= 0 && index < portfolioState.projects.length) {
    portfolioState.projects[index] = {
      ...portfolioState.projects[index],
      ...updates
    };
  }
}

/**
 * Removes a project from the portfolio state
 * @param {number} index - The index of the project to remove
 */
function removeProject(index) {
  if (index >= 0 && index < portfolioState.projects.length) {
    portfolioState.projects.splice(index, 1);
  }
}

/**
 * Gets the current state (useful for debugging and export)
 * @returns {Object} A copy of the current portfolio state
 */
function getState() {
  return JSON.parse(JSON.stringify(portfolioState));
}

/**
 * Adds a new experience entry to the portfolio state
 * @param {Object} experience - Experience object with company, position, duration, description
 */
function addExperience(experience) {
  portfolioState.experience.push({
    company: experience.company || "",
    position: experience.position || "",
    duration: experience.duration || "",
    description: experience.description || ""
  });
}

/**
 * Updates an existing experience at a specific index
 * @param {number} index - The index of the experience to update
 * @param {Object} updates - Object containing fields to update
 */
function updateExperience(index, updates) {
  if (index >= 0 && index < portfolioState.experience.length) {
    portfolioState.experience[index] = {
      ...portfolioState.experience[index],
      ...updates
    };
  }
}

/**
 * Removes an experience from the portfolio state
 * @param {number} index - The index of the experience to remove
 */
function removeExperience(index) {
  if (index >= 0 && index < portfolioState.experience.length) {
    portfolioState.experience.splice(index, 1);
  }
}

/**
 * Adds a new education entry to the portfolio state
 * @param {Object} education - Education object with school, degree, duration, description
 */
function addEducation(education) {
  portfolioState.education.push({
    school: education.school || "",
    degree: education.degree || "",
    duration: education.duration || "",
    description: education.description || ""
  });
}

/**
 * Updates an existing education at a specific index
 * @param {number} index - The index of the education to update
 * @param {Object} updates - Object containing fields to update
 */
function updateEducation(index, updates) {
  if (index >= 0 && index < portfolioState.education.length) {
    portfolioState.education[index] = {
      ...portfolioState.education[index],
      ...updates
    };
  }
}

/**
 * Removes an education from the portfolio state
 * @param {number} index - The index of the education to remove
 */
function removeEducation(index) {
  if (index >= 0 && index < portfolioState.education.length) {
    portfolioState.education.splice(index, 1);
  }
}

/**
 * Updates theme settings
 * @param {string} key - The theme property to update
 * @param {*} value - The new value
 */
function updateTheme(key, value) {
  if (portfolioState.theme.hasOwnProperty(key)) {
    portfolioState.theme[key] = value;
  }
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Escapes HTML special characters to prevent XSS attacks
 * @param {string} text - Text to escape
 * @returns {string} Escaped text safe for HTML insertion
 */
function escapeHtml(text) {
  if (!text || typeof text !== 'string') {
    return '';
  }
  
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/**
 * Displays an error message to the user
 * @param {string} message - Error message to display
 * @param {string} title - Optional title for the error
 */
function displayError(message, title = 'Error') {
  // For now, use alert. Could be replaced with a custom modal
  alert(`${title}\n\n${message}`);
}

/**
 * Displays a success message to the user
 * @param {string} message - Success message to display
 */
function displaySuccess(message) {
  alert(message);
}

// ============================================================================
// VALIDATION MODULE
// ============================================================================

/**
 * Validates URL format (http/https)
 * @param {string} url - The URL string to validate
 * @returns {boolean} True if valid URL format, false otherwise
 */
function validateUrl(url) {
  if (!url || typeof url !== 'string') {
    return false;
  }
  
  // Trim whitespace
  url = url.trim();
  
  // Empty string is considered invalid
  if (url === '') {
    return false;
  }
  
  // More permissive regex pattern for http/https URLs
  // Allows special characters in path as per RFC 3986
  const urlPattern = /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=!*',$;]*)$/;
  
  return urlPattern.test(url);
}

/**
 * Validates email format
 * @param {string} email - The email string to validate
 * @returns {boolean} True if valid email format, false otherwise
 */
function validateEmail(email) {
  if (!email || typeof email !== 'string') {
    return false;
  }
  
  // Trim whitespace
  email = email.trim();
  
  // Empty string is considered invalid
  if (email === '') {
    return false;
  }
  
  // Regex pattern for email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  return emailPattern.test(email);
}

/**
 * Validates required fields (name and role)
 * @param {Object} state - The portfolio state object
 * @returns {Object} Validation result with valid boolean and errors array
 */
function validateRequiredFields(state) {
  const errors = [];
  
  // Check name field
  if (!state.name || state.name.trim() === '') {
    errors.push('Name is required');
  }
  
  // Check role field
  if (!state.role || state.role.trim() === '') {
    errors.push('Role is required');
  }
  
  return {
    valid: errors.length === 0,
    errors: errors
  };
}

/**
 * Comprehensive validation function that checks all fields
 * @param {Object} state - The portfolio state object
 * @returns {Object} Validation result with valid boolean and errors array
 */
function validatePortfolio(state) {
  const errors = [];
  
  // Validate required fields
  const requiredValidation = validateRequiredFields(state);
  if (!requiredValidation.valid) {
    errors.push(...requiredValidation.errors);
  }
  
  // Validate photo URL if provided
  if (state.photoUrl && state.photoUrl.trim() !== '') {
    if (!validateUrl(state.photoUrl)) {
      errors.push('Photo URL is invalid');
    }
  }
  
  // Validate project links
  state.projects.forEach((project, index) => {
    if (project.link && project.link.trim() !== '') {
      if (!validateUrl(project.link)) {
        errors.push(`Project ${index + 1} link is invalid`);
      }
    }
  });
  
  // Validate social links
  if (state.social.facebook && state.social.facebook.trim() !== '') {
    if (!validateUrl(state.social.facebook)) {
      errors.push('Facebook URL is invalid');
    }
  }
  
  if (state.social.twitter && state.social.twitter.trim() !== '') {
    if (!validateUrl(state.social.twitter)) {
      errors.push('Twitter URL is invalid');
    }
  }
  
  if (state.social.linkedin && state.social.linkedin.trim() !== '') {
    if (!validateUrl(state.social.linkedin)) {
      errors.push('LinkedIn URL is invalid');
    }
  }
  
  if (state.social.email && state.social.email.trim() !== '') {
    if (!validateEmail(state.social.email)) {
      errors.push('Email address is invalid');
    }
  }
  
  if (state.social.website && state.social.website.trim() !== '') {
    if (!validateUrl(state.social.website)) {
      errors.push('Website URL is invalid');
    }
  }
  
  return {
    valid: errors.length === 0,
    errors: errors
  };
}

// ============================================================================
// TEMPLATE GENERATION MODULE
// ============================================================================

/**
 * Generates HTML template for the header section (name, role, photo, CV button)
 * @param {string} name - User's name
 * @param {string} role - User's role/title
 * @param {string} photoUrl - URL to user's photo
 * @param {string} cvFile - Base64 encoded CV file
 * @param {string} cvFileName - Name of CV file
 * @returns {string} HTML string for header content
 */
function generateHeaderTemplate(name, role, photoUrl, cvFile, cvFileName) {
  // Defensive checks for null/undefined values
  const displayName = (name && typeof name === 'string') ? name.trim() || 'Your Name' : 'Your Name';
  const displayRole = (role && typeof role === 'string') ? role.trim() || 'Your Role' : 'Your Role';
  
  // Generate photo HTML if URL is provided
  let photoHtml = '';
  if (photoUrl && typeof photoUrl === 'string' && photoUrl.trim() !== '') {
    const safePhotoUrl = photoUrl.trim();
    const safeName = escapeHtml(displayName);
    photoHtml = `<img src="${safePhotoUrl}" alt="${safeName}" class="profile-photo" onerror="this.style.display='none'">`;
  }
  
  // Generate Download CV button if CV is uploaded
  let cvButtonHtml = '';
  if (cvFile && cvFileName) {
    const safeFileName = escapeHtml(cvFileName);
    cvButtonHtml = `
      <a href="${cvFile}" download="${safeFileName}" class="download-cv-btn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="7 10 12 15 17 10"></polyline>
          <line x1="12" y1="15" x2="12" y2="3"></line>
        </svg>
        Download CV
      </a>
    `;
  }
  
  return `
    <div class="header-content">
      <div class="photo-container">
        ${photoHtml}
      </div>
      <div class="header-text">
        <h1>${escapeHtml(displayName)}</h1>
        <p class="role">${escapeHtml(displayRole)}</p>
        ${cvButtonHtml}
      </div>
    </div>
  `;
}

/**
 * Generates HTML template for the about section
 * @param {string} about - User's about text
 * @returns {string} HTML string for about content
 */
function generateAboutTemplate(about) {
  // Defensive check for null/undefined
  const displayAbout = (about && typeof about === 'string' && about.trim() !== '') 
    ? escapeHtml(about.trim())
    : 'Your about text will appear here...';
  
  return `
    <h2>About</h2>
    <p>${displayAbout}</p>
  `;
}

/**
 * Generates HTML template for the skills section
 * Parses comma-separated skills and creates pill-shaped tags
 * @param {string} skills - Comma-separated skills string
 * @returns {string} HTML string for skills content
 */
function generateSkillsTemplate(skills) {
  // Handle empty or invalid skills input
  if (!skills || typeof skills !== 'string' || skills.trim() === '') {
    return '<h2>Skills</h2><div class="skills-container"></div>';
  }
  
  try {
    // Parse comma-separated skills and trim whitespace
    const skillsArray = skills
      .split(',')
      .map(skill => skill.trim())
      .filter(skill => skill !== ''); // Remove empty strings
    
    // Handle case where all skills were empty after trimming
    if (skillsArray.length === 0) {
      return '<h2>Skills</h2><div class="skills-container"></div>';
    }
    
    // Generate skill tags with HTML escaping
    const skillTags = skillsArray
      .map(skill => `<span class="skill-tag">${escapeHtml(skill)}</span>`)
      .join('');
    
    return `
      <h2>Skills</h2>
      <div class="skills-container">
        ${skillTags}
      </div>
    `;
  } catch (error) {
    console.error('Error generating skills template:', error);
    return '<h2>Skills</h2><div class="skills-container"></div>';
  }
}

/**
 * Generates HTML template for the projects section
 * Creates project cards from array of project objects
 * @param {Array} projects - Array of project objects with title, description, link
 * @returns {string} HTML string for projects content
 */
function generateProjectsTemplate(projects) {
  // Handle empty or invalid projects array
  if (!projects || !Array.isArray(projects) || projects.length === 0) {
    return '<h2>Projects</h2><div class="projects-container"></div>';
  }
  
  try {
    // Generate project cards with defensive checks
    const projectCards = projects
      .filter(project => project && typeof project === 'object') // Filter out invalid projects
      .map(project => {
        const title = (project.title && typeof project.title === 'string') 
          ? escapeHtml(project.title.trim()) || 'Untitled Project'
          : 'Untitled Project';
        const description = (project.description && typeof project.description === 'string') 
          ? escapeHtml(project.description.trim())
          : '';
        const link = (project.link && typeof project.link === 'string') 
          ? project.link.trim()
          : '';
        
        // Only show link if it's provided
        const linkHtml = link !== '' 
          ? `<a href="${escapeHtml(link)}" target="_blank" rel="noopener noreferrer" class="project-link">View Project →</a>`
          : '';
        
        return `
          <div class="project-card">
            <h3>${title}</h3>
            <p>${description}</p>
            ${linkHtml}
          </div>
        `;
      })
      .join('');
    
    return `
      <h2>Projects</h2>
      <div class="projects-container">
        ${projectCards}
      </div>
    `;
  } catch (error) {
    console.error('Error generating projects template:', error);
    return '<h2>Projects</h2><div class="projects-container"></div>';
  }
}

/**
 * Generates HTML template for social links in footer
 * Creates icons for each non-empty social link
 * @param {Object} social - Object containing social platform URLs
 * @returns {string} HTML string for social links content
 */
function generateSocialTemplate(social) {
  // Defensive check for null/undefined social object
  if (!social || typeof social !== 'object') {
    return '<div class="social-container"></div>';
  }
  
  try {
    const socialLinks = [];
    
    // Facebook icon
    if (social.facebook && typeof social.facebook === 'string' && social.facebook.trim() !== '') {
      const facebookUrl = escapeHtml(social.facebook.trim());
      socialLinks.push(`
        <a href="${facebookUrl}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Facebook">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      </a>
    `);
    }
    
    // Twitter icon
    if (social.twitter && typeof social.twitter === 'string' && social.twitter.trim() !== '') {
      const twitterUrl = escapeHtml(social.twitter.trim());
      socialLinks.push(`
        <a href="${twitterUrl}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Twitter">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
        </svg>
      </a>
    `);
    }
    
    // LinkedIn icon
    if (social.linkedin && typeof social.linkedin === 'string' && social.linkedin.trim() !== '') {
      const linkedinUrl = escapeHtml(social.linkedin.trim());
      socialLinks.push(`
        <a href="${linkedinUrl}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="LinkedIn">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      </a>
    `);
  }
  
    // Email icon
    if (social.email && typeof social.email === 'string' && social.email.trim() !== '') {
      const emailAddr = escapeHtml(social.email.trim());
      socialLinks.push(`
        <a href="mailto:${emailAddr}" class="social-link" aria-label="Email">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M0 3v18h24v-18h-24zm6.623 7.929l-4.623 5.712v-9.458l4.623 3.746zm-4.141-5.929h19.035l-9.517 7.713-9.518-7.713zm5.694 7.188l3.824 3.099 3.83-3.104 5.612 6.817h-18.779l5.513-6.812zm9.208-1.264l4.616-3.741v9.348l-4.616-5.607z"/>
        </svg>
      </a>
    `);
  }
  
    // Website icon
    if (social.website && typeof social.website === 'string' && social.website.trim() !== '') {
      const websiteUrl = escapeHtml(social.website.trim());
      socialLinks.push(`
        <a href="${websiteUrl}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Website">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm1 16.057v-3.057h2.994c-.059 1.143-.212 2.24-.456 3.279-.823-.12-1.674-.188-2.538-.222zm1.957 2.162c-.499 1.33-1.159 2.497-1.957 3.456v-3.62c.666.028 1.319.081 1.957.164zm-1.957-7.219v-3.015c.868-.034 1.721-.103 2.548-.224.238 1.027.389 2.111.446 3.239h-2.994zm0-5.014v-3.661c.806.969 1.471 2.15 1.971 3.496-.642.084-1.3.137-1.971.165zm2.703-3.267c1.237.496 2.354 1.228 3.29 2.146-.642.234-1.311.442-2.019.607-.344-.992-.775-1.91-1.271-2.753zm-7.241 13.56c-.244-1.039-.398-2.136-.456-3.279h2.994v3.057c-.865.034-1.714.102-2.538.222zm2.538 1.776v3.62c-.798-.959-1.458-2.126-1.957-3.456.638-.083 1.291-.136 1.957-.164zm-2.994-7.055c.057-1.128.207-2.212.446-3.239.827.121 1.68.19 2.548.224v3.015h-2.994zm1.024-5.179c.5-1.346 1.165-2.527 1.97-3.496v3.661c-.671-.028-1.329-.081-1.97-.165zm-2.005-.35c-.708-.165-1.377-.373-2.018-.607.937-.918 2.053-1.65 3.29-2.146-.496.844-.927 1.762-1.272 2.753zm-.549 1.918c-.264 1.151-.434 2.36-.492 3.611h-3.933c.165-1.658.739-3.197 1.617-4.518.88.361 1.816.67 2.808.907zm.009 9.262c-.988.236-1.92.542-2.797.9-.89-1.328-1.471-2.879-1.637-4.551h3.934c.058 1.265.231 2.488.5 3.651zm.553 1.917c.342.976.768 1.881 1.257 2.712-1.223-.49-2.326-1.211-3.256-2.115.636-.229 1.299-.435 1.999-.597zm9.924 0c.7.163 1.362.367 1.999.597-.931.903-2.034 1.625-3.257 2.116.489-.832.915-1.737 1.258-2.713zm.553-1.917c.27-1.163.442-2.386.501-3.651h3.934c-.167 1.672-.748 3.223-1.638 4.551-.877-.358-1.81-.664-2.797-.9zm.501-5.651c-.058-1.251-.229-2.46-.492-3.611.992-.237 1.929-.546 2.809-.907.877 1.321 1.451 2.86 1.616 4.518h-3.933z"/>
        </svg>
      </a>
      `);
    }
    
    // Return empty string if no social links
    if (socialLinks.length === 0) {
      return '<div class="social-container"></div>';
    }
    
    return `
      <div class="social-container">
        ${socialLinks.join('')}
      </div>
    `;
  } catch (error) {
    console.error('Error generating social template:', error);
    return '<div class="social-container"></div>';
  }
}

/**
 * Generates HTML template for experience section
 * @param {Array} experience - Array of experience objects
 * @returns {string} HTML string for experience content
 */
function generateExperienceTemplate(experience) {
  if (!experience || !Array.isArray(experience) || experience.length === 0) {
    return '<h2>Experience</h2><div class="experience-container"></div>';
  }
  
  try {
    const experienceItems = experience
      .filter(exp => exp && typeof exp === 'object')
      .map(exp => {
        const company = (exp.company && typeof exp.company === 'string') 
          ? escapeHtml(exp.company.trim()) || 'Company'
          : 'Company';
        const position = (exp.position && typeof exp.position === 'string') 
          ? escapeHtml(exp.position.trim()) || 'Position'
          : 'Position';
        const duration = (exp.duration && typeof exp.duration === 'string') 
          ? escapeHtml(exp.duration.trim())
          : '';
        const description = (exp.description && typeof exp.description === 'string') 
          ? escapeHtml(exp.description.trim())
          : '';
        
        return `
          <div class="experience-item">
            <div class="experience-header">
              <h3>${position}</h3>
              <span class="duration">${duration}</span>
            </div>
            <h4 class="company">${company}</h4>
            ${description ? `<p class="description">${description}</p>` : ''}
          </div>
        `;
      })
      .join('');
    
    return `
      <h2>Experience</h2>
      <div class="experience-container">
        ${experienceItems}
      </div>
    `;
  } catch (error) {
    console.error('Error generating experience template:', error);
    return '<h2>Experience</h2><div class="experience-container"></div>';
  }
}

/**
 * Generates HTML template for education section
 * @param {Array} education - Array of education objects
 * @returns {string} HTML string for education content
 */
function generateEducationTemplate(education) {
  if (!education || !Array.isArray(education) || education.length === 0) {
    return '<h2>Education</h2><div class="education-container"></div>';
  }
  
  try {
    const educationItems = education
      .filter(edu => edu && typeof edu === 'object')
      .map(edu => {
        const school = (edu.school && typeof edu.school === 'string') 
          ? escapeHtml(edu.school.trim()) || 'School'
          : 'School';
        const degree = (edu.degree && typeof edu.degree === 'string') 
          ? escapeHtml(edu.degree.trim()) || 'Degree'
          : 'Degree';
        const duration = (edu.duration && typeof edu.duration === 'string') 
          ? escapeHtml(edu.duration.trim())
          : '';
        const description = (edu.description && typeof edu.description === 'string') 
          ? escapeHtml(edu.description.trim())
          : '';
        
        return `
          <div class="education-item">
            <div class="education-header">
              <h3>${degree}</h3>
              <span class="duration">${duration}</span>
            </div>
            <h4 class="school">${school}</h4>
            ${description ? `<p class="description">${description}</p>` : ''}
          </div>
        `;
      })
      .join('');
    
    return `
      <h2>Education</h2>
      <div class="education-container">
        ${educationItems}
      </div>
    `;
  } catch (error) {
    console.error('Error generating education template:', error);
    return '<h2>Education</h2><div class="education-container"></div>';
  }
}

/**
 * Generates complete standalone HTML document for export
 * Combines all section templates into a full portfolio page
 * @param {Object} state - The complete portfolio state object
 * @returns {string} Complete HTML document as string
 */
function generateFullPortfolioHTML(state) {
  // Read the embedded CSS (will be replaced with actual CSS content during export)
  const cssPlaceholder = '/* CSS will be embedded here */';
  
  const headerContent = generateHeaderTemplate(state.name, state.role, state.photoUrl, state.cvFile, state.cvFileName);
  const aboutContent = generateAboutTemplate(state.about);
  const skillsContent = generateSkillsTemplate(state.skills);
  const experienceContent = generateExperienceTemplate(state.experience || []);
  const educationContent = generateEducationTemplate(state.education || []);
  const projectsContent = generateProjectsTemplate(state.projects);
  const socialContent = generateSocialTemplate(state.social);
  
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${state.name || 'Portfolio'} - ${state.role || 'Professional Portfolio'}</title>
    <style>
${cssPlaceholder}
    </style>
</head>
<body>
    <div class="portfolio-container">
        <!-- Header Section -->
        <header class="portfolio-header">
            ${headerContent}
        </header>

        <!-- About Section -->
        <section class="portfolio-about">
            ${aboutContent}
        </section>

        <!-- Skills Section -->
        <section class="portfolio-skills">
            ${skillsContent}
        </section>

        <!-- Experience Section -->
        <section class="portfolio-experience">
            ${experienceContent}
        </section>

        <!-- Education Section -->
        <section class="portfolio-education">
            ${educationContent}
        </section>

        <!-- Projects Section -->
        <section class="portfolio-projects">
            ${projectsContent}
        </section>

        <!-- Footer Section -->
        <footer class="portfolio-footer">
            ${socialContent}
        </footer>
    </div>
</body>
</html>`;
}

// ============================================================================
// RENDERING MODULE
// ============================================================================

/**
 * Renders the header section (name, role, photo, CV button) in the preview pane
 * @param {string} name - User's name
 * @param {string} role - User's role/title
 * @param {string} photoUrl - URL to user's photo
 * @param {string} cvFile - Base64 encoded CV
 * @param {string} cvFileName - CV file name
 */
function renderHeader(name, role, photoUrl, cvFile, cvFileName) {
  try {
    const nameElement = document.getElementById('preview-name');
    const roleElement = document.getElementById('preview-role');
    const photoContainer = document.getElementById('preview-photo-container');
    const headerText = document.querySelector('#preview-header .header-text');
    
    if (nameElement) {
      nameElement.textContent = name || 'Your Name';
    }
    
    if (roleElement) {
      roleElement.textContent = role || 'Your Role';
    }
    
    if (photoContainer) {
      if (photoUrl && photoUrl.trim() !== '') {
        photoContainer.innerHTML = `<img src="${photoUrl}" alt="${name || 'Profile'}" class="profile-photo" onerror="this.style.display='none'">`;
      } else {
        photoContainer.innerHTML = '';
      }
    }
    
    // Add or remove CV download button
    if (headerText) {
      // Remove existing CV button if any
      const existingBtn = headerText.querySelector('.download-cv-btn');
      if (existingBtn) {
        existingBtn.remove();
      }
      
      // Add CV button if file is uploaded
      if (cvFile && cvFileName) {
        const cvButton = document.createElement('a');
        cvButton.href = cvFile;
        cvButton.download = cvFileName;
        cvButton.className = 'download-cv-btn';
        cvButton.innerHTML = `
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
          </svg>
          Download CV
        `;
        headerText.appendChild(cvButton);
      }
    }
  } catch (error) {
    console.error('Error rendering header:', error);
  }
}

/**
 * Renders the about section in the preview pane
 * @param {string} about - User's about text
 */
function renderAbout(about) {
  try {
    const aboutElement = document.getElementById('preview-about-text');
    
    if (aboutElement) {
      aboutElement.textContent = about && about.trim() !== '' 
        ? about 
        : 'Your about text will appear here...';
    }
  } catch (error) {
    console.error('Error rendering about:', error);
  }
}

/**
 * Renders the skills section in the preview pane
 * Parses comma-separated skills and creates pill-shaped tags
 * @param {string} skills - Comma-separated skills string
 */
function renderSkills(skills) {
  try {
    const skillsContainer = document.getElementById('preview-skills-container');
    
    if (!skillsContainer) {
      return;
    }
    
    // Handle empty skills input
    if (!skills || skills.trim() === '') {
      skillsContainer.innerHTML = '';
      return;
    }
    
    // Parse comma-separated skills and trim whitespace
    const skillsArray = skills
      .split(',')
      .map(skill => skill.trim())
      .filter(skill => skill !== ''); // Remove empty strings
    
    // Generate skill tags
    const skillTags = skillsArray
      .map(skill => `<span class="skill-tag">${skill}</span>`)
      .join('');
    
    skillsContainer.innerHTML = skillTags;
  } catch (error) {
    console.error('Error rendering skills:', error);
  }
}

/**
 * Renders the projects section in the preview pane
 * Creates project cards from array of project objects
 * @param {Array} projects - Array of project objects with title, description, link
 */
function renderProjects(projects) {
  try {
    const projectsContainer = document.getElementById('preview-projects-container');
    
    if (!projectsContainer) {
      return;
    }
    
    // Handle empty projects array
    if (!projects || projects.length === 0) {
      projectsContainer.innerHTML = '';
      return;
    }
    
    // Generate project cards
    const projectCards = projects
      .map(project => {
        const title = project.title || 'Untitled Project';
        const description = project.description || '';
        const link = project.link || '';
        
        // Only show link if it's provided
        const linkHtml = link && link.trim() !== '' 
          ? `<a href="${link}" target="_blank" rel="noopener noreferrer" class="project-link">View Project →</a>`
          : '';
        
        return `
          <div class="project-card">
            <h3>${title}</h3>
            <p>${description}</p>
            ${linkHtml}
          </div>
        `;
      })
      .join('');
    
    projectsContainer.innerHTML = projectCards;
  } catch (error) {
    console.error('Error rendering projects:', error);
  }
}

/**
 * Renders social links in the preview pane footer
 * Creates icons for each non-empty social link
 * @param {Object} social - Object containing social platform URLs
 */
function renderSocial(social) {
  try {
    const socialContainer = document.getElementById('preview-social-container');
    
    if (!socialContainer) {
      return;
    }
    
    const socialLinks = [];
    
    // Facebook icon
    if (social.facebook && social.facebook.trim() !== '') {
      socialLinks.push(`
        <a href="${social.facebook}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Facebook">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
        </a>
      `);
    }
    
    // Twitter icon
    if (social.twitter && social.twitter.trim() !== '') {
      socialLinks.push(`
        <a href="${social.twitter}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Twitter">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
          </svg>
        </a>
      `);
    }
    
    // LinkedIn icon
    if (social.linkedin && social.linkedin.trim() !== '') {
      socialLinks.push(`
        <a href="${social.linkedin}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="LinkedIn">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
          </svg>
        </a>
      `);
    }
    
    // Email icon
    if (social.email && social.email.trim() !== '') {
      socialLinks.push(`
        <a href="mailto:${social.email}" class="social-link" aria-label="Email">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M0 3v18h24v-18h-24zm6.623 7.929l-4.623 5.712v-9.458l4.623 3.746zm-4.141-5.929h19.035l-9.517 7.713-9.518-7.713zm5.694 7.188l3.824 3.099 3.83-3.104 5.612 6.817h-18.779l5.513-6.812zm9.208-1.264l4.616-3.741v9.348l-4.616-5.607z"/>
          </svg>
        </a>
      `);
    }
    
    // Website icon
    if (social.website && social.website.trim() !== '') {
      socialLinks.push(`
        <a href="${social.website}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Website">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm1 16.057v-3.057h2.994c-.059 1.143-.212 2.24-.456 3.279-.823-.12-1.674-.188-2.538-.222zm1.957 2.162c-.499 1.33-1.159 2.497-1.957 3.456v-3.62c.666.028 1.319.081 1.957.164zm-1.957-7.219v-3.015c.868-.034 1.721-.103 2.548-.224.238 1.027.389 2.111.446 3.239h-2.994zm0-5.014v-3.661c.806.969 1.471 2.15 1.971 3.496-.642.084-1.3.137-1.971.165zm2.703-3.267c1.237.496 2.354 1.228 3.29 2.146-.642.234-1.311.442-2.019.607-.344-.992-.775-1.91-1.271-2.753zm-7.241 13.56c-.244-1.039-.398-2.136-.456-3.279h2.994v3.057c-.865.034-1.714.102-2.538.222zm2.538 1.776v3.62c-.798-.959-1.458-2.126-1.957-3.456.638-.083 1.291-.136 1.957-.164zm-2.994-7.055c.057-1.128.207-2.212.446-3.239.827.121 1.68.19 2.548.224v3.015h-2.994zm1.024-5.179c.5-1.346 1.165-2.527 1.97-3.496v3.661c-.671-.028-1.329-.081-1.97-.165zm-2.005-.35c-.708-.165-1.377-.373-2.018-.607.937-.918 2.053-1.65 3.29-2.146-.496.844-.927 1.762-1.272 2.753zm-.549 1.918c-.264 1.151-.434 2.36-.492 3.611h-3.933c.165-1.658.739-3.197 1.617-4.518.88.361 1.816.67 2.808.907zm.009 9.262c-.988.236-1.92.542-2.797.9-.89-1.328-1.471-2.879-1.637-4.551h3.934c.058 1.265.231 2.488.5 3.651zm.553 1.917c.342.976.768 1.881 1.257 2.712-1.223-.49-2.326-1.211-3.256-2.115.636-.229 1.299-.435 1.999-.597zm9.924 0c.7.163 1.362.367 1.999.597-.931.903-2.034 1.625-3.257 2.116.489-.832.915-1.737 1.258-2.713zm.553-1.917c.27-1.163.442-2.386.501-3.651h3.934c-.167 1.672-.748 3.223-1.638 4.551-.877-.358-1.81-.664-2.797-.9zm.501-5.651c-.058-1.251-.229-2.46-.492-3.611.992-.237 1.929-.546 2.809-.907.877 1.321 1.451 2.86 1.616 4.518h-3.933z"/>
          </svg>
        </a>
      `);
    }
    
    socialContainer.innerHTML = socialLinks.join('');
  } catch (error) {
    console.error('Error rendering social links:', error);
  }
}

/**
 * Updates the entire preview pane with current state
 * Calls all individual render functions and handles errors gracefully
 * @param {Object} state - The complete portfolio state object
 */
function updatePreview(state) {
  try {
    // Render each section with current state
    renderHeader(state.name, state.role, state.photoUrl, state.cvFile, state.cvFileName);
    renderAbout(state.about);
    renderSkills(state.skills);
    renderExperience(state.experience || []);
    renderEducation(state.education || []);
    renderProjects(state.projects);
    renderSocial(state.social);
  } catch (error) {
    console.error('Error updating preview:', error);
    // Continue execution even if preview update fails
    // This ensures the application remains functional
  }
}

/**
 * Renders experience section in preview
 * @param {Array} experience - Array of experience objects
 */
function renderExperience(experience) {
  try {
    const container = document.getElementById('preview-experience-container');
    if (!container) return;
    
    if (!experience || experience.length === 0) {
      container.innerHTML = '';
      return;
    }
    
    const experienceHtml = experience
      .map(exp => {
        const company = escapeHtml(exp.company || 'Company');
        const position = escapeHtml(exp.position || 'Position');
        const duration = escapeHtml(exp.duration || '');
        const description = escapeHtml(exp.description || '');
        
        return `
          <div class="experience-item">
            <div class="experience-header">
              <h3>${position}</h3>
              <span class="duration">${duration}</span>
            </div>
            <h4 class="company">${company}</h4>
            ${description ? `<p class="description">${description}</p>` : ''}
          </div>
        `;
      })
      .join('');
    
    container.innerHTML = experienceHtml;
  } catch (error) {
    console.error('Error rendering experience:', error);
  }
}

/**
 * Renders education section in preview
 * @param {Array} education - Array of education objects
 */
function renderEducation(education) {
  try {
    const container = document.getElementById('preview-education-container');
    if (!container) return;
    
    if (!education || education.length === 0) {
      container.innerHTML = '';
      return;
    }
    
    const educationHtml = education
      .map(edu => {
        const school = escapeHtml(edu.school || 'School');
        const degree = escapeHtml(edu.degree || 'Degree');
        const duration = escapeHtml(edu.duration || '');
        const description = escapeHtml(edu.description || '');
        
        return `
          <div class="education-item">
            <div class="education-header">
              <h3>${degree}</h3>
              <span class="duration">${duration}</span>
            </div>
            <h4 class="school">${school}</h4>
            ${description ? `<p class="description">${description}</p>` : ''}
          </div>
        `;
      })
      .join('');
    
    container.innerHTML = educationHtml;
  } catch (error) {
    console.error('Error rendering education:', error);
  }
}

// ============================================================================
// ============================================================================
// THEME MANAGEMENT & DYNAMIC FORMS - Handled by enhancements-simple.js
// ============================================================================
// Note: Theme management, experience, and education rendering
// are now handled by enhancements-simple.js for better modularity

// ============================================================================
// EVENT HANDLING MODULE
// ============================================================================

/**
 * Handles input changes for basic form fields
 * Updates state and triggers preview update
 * @param {Event} event - The input event
 */
function handleInputChange(event) {
  const field = event.target.id;
  const value = event.target.value;
  
  // Map form field IDs to state fields
  switch(field) {
    case 'name':
      updateStateField('name', value);
      break;
    case 'role':
      updateStateField('role', value);
      break;
    case 'about':
      updateStateField('about', value);
      break;
    case 'skills':
      updateStateField('skills', value);
      break;
    case 'photo-url':
      updateStateField('photoUrl', value);
      break;
    case 'facebook':
      updateSocialLink('facebook', value);
      break;
    case 'twitter':
      updateSocialLink('twitter', value);
      break;
    case 'linkedin':
      updateSocialLink('linkedin', value);
      break;
    case 'email':
      updateSocialLink('email', value);
      break;
    case 'website':
      updateSocialLink('website', value);
      break;
  }
  
  // Update preview with new state
  updatePreview(portfolioState);
}

/**
 * Handles adding a new project
 * Creates a new project form group and updates the UI
 */
function handleProjectAdd() {
  // Add empty project to state
  addProject({ title: '', description: '', link: '' });
  
  // Re-render project form inputs
  renderProjectInputs();
  
  // Update preview
  updatePreview(portfolioState);
}

/**
 * Handles profile photo upload
 * Converts image to Base64 and updates state
 * @param {Event} event - The file input change event
 */
function handlePhotoUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  
  // Validate file size (500KB max)
  if (file.size > 500 * 1024) {
    alert('Photo file is too large! Please choose an image under 500KB.');
    event.target.value = '';
    return;
  }
  
  // Validate file type
  if (!file.type.startsWith('image/')) {
    alert('Please upload an image file (JPG, PNG, GIF, etc.)');
    event.target.value = '';
    return;
  }
  
  // Read file and convert to Base64
  const reader = new FileReader();
  reader.onload = function(e) {
    portfolioState.photoFile = e.target.result;
    portfolioState.photoFileName = file.name;
    portfolioState.photoUrl = e.target.result; // For backward compatibility
    
    // Show success message
    showFileUploadSuccess(event.target, file.name);
    
    // Update preview
    updatePreview(portfolioState);
  };
  reader.onerror = function() {
    alert('Error reading file. Please try again.');
  };
  reader.readAsDataURL(file);
}

/**
 * Handles CV/Resume upload
 * Converts file to Base64 and updates state
 * @param {Event} event - The file input change event
 */
function handleCVUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  
  // Validate file size (2MB max)
  if (file.size > 2 * 1024 * 1024) {
    alert('CV file is too large! Please choose a file under 2MB.');
    event.target.value = '';
    return;
  }
  
  // Validate file type
  const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
  if (!validTypes.includes(file.type)) {
    alert('Please upload a PDF or Word document (.pdf, .doc, .docx)');
    event.target.value = '';
    return;
  }
  
  // Read file and convert to Base64
  const reader = new FileReader();
  reader.onload = function(e) {
    portfolioState.cvFile = e.target.result;
    portfolioState.cvFileName = file.name;
    
    // Show success message
    showFileUploadSuccess(event.target, file.name);
    
    // Update preview to show Download CV button
    updatePreview(portfolioState);
  };
  reader.onerror = function() {
    alert('Error reading file. Please try again.');
  };
  reader.readAsDataURL(file);
}

/**
 * Shows a success message after file upload
 * @param {HTMLElement} input - The file input element
 * @param {string} fileName - Name of the uploaded file
 */
function showFileUploadSuccess(input, fileName) {
  // Remove any existing success message
  const existingMsg = input.parentElement.querySelector('.file-uploaded');
  if (existingMsg) {
    existingMsg.remove();
  }
  
  // Create and show success message
  const successMsg = document.createElement('div');
  successMsg.className = 'file-uploaded';
  successMsg.textContent = fileName;
  input.parentElement.appendChild(successMsg);
}

/**
 * Handles removing a project
 * @param {number} index - The index of the project to remove
 */
function handleProjectRemove(index) {
  // Remove project from state
  removeProject(index);
  
  // Re-render project form inputs
  renderProjectInputs();
  
  // Update preview
  updatePreview(portfolioState);
}

/**
 * Handles project field changes
 * @param {number} index - The index of the project being updated
 * @param {string} field - The field name (title, description, or link)
 * @param {string} value - The new value
 */
function handleProjectChange(index, field, value) {
  // Update the specific project field
  updateProject(index, { [field]: value });
  
  // Update preview
  updatePreview(portfolioState);
}

/**
 * Renders project input fields based on current state
 * Creates form groups for each project in the state
 */
function renderProjectInputs() {
  const projectsContainer = document.getElementById('projects-container');
  
  if (!projectsContainer) {
    return;
  }
  
  // Clear existing inputs
  projectsContainer.innerHTML = '';
  
  // Create form group for each project
  portfolioState.projects.forEach((project, index) => {
    const projectGroup = document.createElement('div');
    projectGroup.className = 'project-group';
    projectGroup.innerHTML = `
      <div class="project-header">
        <h3>Project ${index + 1}</h3>
        <button type="button" class="btn-remove" data-index="${index}">Remove</button>
      </div>
      <div class="form-group">
        <label for="project-title-${index}">Title</label>
        <input type="text" id="project-title-${index}" class="project-title" data-index="${index}" value="${project.title}" placeholder="Project title">
      </div>
      <div class="form-group">
        <label for="project-description-${index}">Description</label>
        <textarea id="project-description-${index}" class="project-description" data-index="${index}" rows="3" placeholder="Project description">${project.description}</textarea>
      </div>
      <div class="form-group">
        <label for="project-link-${index}">Link</label>
        <input type="url" id="project-link-${index}" class="project-link" data-index="${index}" value="${project.link}" placeholder="https://project-url.com">
      </div>
    `;
    
    projectsContainer.appendChild(projectGroup);
  });
  
  // Attach event listeners to new project inputs
  attachProjectEventListeners();
}

/**
 * Attaches event listeners to project input fields
 * Called after rendering project inputs
 */
function attachProjectEventListeners() {
  // Title inputs
  document.querySelectorAll('.project-title').forEach(input => {
    input.addEventListener('input', (e) => {
      const index = parseInt(e.target.dataset.index);
      handleProjectChange(index, 'title', e.target.value);
    });
  });
  
  // Description inputs
  document.querySelectorAll('.project-description').forEach(input => {
    input.addEventListener('input', (e) => {
      const index = parseInt(e.target.dataset.index);
      handleProjectChange(index, 'description', e.target.value);
    });
  });
  
  // Link inputs
  document.querySelectorAll('.project-link').forEach(input => {
    input.addEventListener('input', (e) => {
      const index = parseInt(e.target.dataset.index);
      handleProjectChange(index, 'link', e.target.value);
    });
  });
  
  // Remove buttons
  document.querySelectorAll('.btn-remove').forEach(button => {
    button.addEventListener('click', (e) => {
      const index = parseInt(e.target.dataset.index);
      handleProjectRemove(index);
    });
  });
}

/**
 * Sets up all event listeners for the application
 * Registers input and change event listeners on form fields
 */
function setupEventListeners() {
  // Basic information fields
  const nameInput = document.getElementById('name');
  const roleInput = document.getElementById('role');
  const aboutInput = document.getElementById('about');
  const skillsInput = document.getElementById('skills');
  
  // File upload fields
  const photoUpload = document.getElementById('photo-upload');
  const cvUpload = document.getElementById('cv-upload');
  
  // Social link fields
  const facebookInput = document.getElementById('facebook');
  const twitterInput = document.getElementById('twitter');
  const linkedinInput = document.getElementById('linkedin');
  const emailInput = document.getElementById('email');
  const websiteInput = document.getElementById('website');
  
  // Add input event listeners for real-time updates
  if (nameInput) nameInput.addEventListener('input', handleInputChange);
  if (roleInput) roleInput.addEventListener('input', handleInputChange);
  if (aboutInput) aboutInput.addEventListener('input', handleInputChange);
  if (skillsInput) skillsInput.addEventListener('input', handleInputChange);
  
  // File upload listeners
  if (photoUpload) photoUpload.addEventListener('change', handlePhotoUpload);
  if (cvUpload) cvUpload.addEventListener('change', handleCVUpload);
  
  if (facebookInput) facebookInput.addEventListener('input', handleInputChange);
  if (twitterInput) twitterInput.addEventListener('input', handleInputChange);
  if (linkedinInput) linkedinInput.addEventListener('input', handleInputChange);
  if (emailInput) emailInput.addEventListener('input', handleInputChange);
  if (websiteInput) websiteInput.addEventListener('input', handleInputChange);
  
  // Project management
  const addProjectBtn = document.getElementById('add-project-btn');
  if (addProjectBtn) {
    addProjectBtn.addEventListener('click', handleProjectAdd);
  }
  
  // Export button
  const exportBtn = document.getElementById('export-btn');
  if (exportBtn) {
    exportBtn.addEventListener('click', handleExport);
  }
  
  // Initialize project inputs (if any exist in state)
  renderProjectInputs();
}

/**
 * Initializes the application when DOM is ready
 * Sets up event listeners and renders initial preview
 */
function initializeApp() {
  // Setup all event listeners
  setupEventListeners();
  
  // Render initial preview with empty state
  updatePreview(portfolioState);
  
  console.log('Portfolio Generator initialized');
}

// ============================================================================
// EXPORT MODULE
// ============================================================================

/**
 * Generates export package with standalone HTML and CSS
 * Creates a ZIP file containing index.html, styles.css, and assets folder structure
 * @param {Object} state - The complete portfolio state object
 * @returns {Promise<Blob>} Promise resolving to ZIP file blob
 */
async function generateExportPackage(state) {
  try {
    // Validate state object
    if (!state || typeof state !== 'object') {
      throw new Error('Invalid portfolio state');
    }
    
    // Create new JSZip instance
    const zip = new JSZip();
    
    // Get the CSS content from the styles.css file
    const cssResponse = await fetch('styles.css');
    if (!cssResponse.ok) {
      throw new Error('Failed to load CSS file');
    }
    const cssContent = await cssResponse.text();
    
    // Extract only the portfolio-specific CSS (exclude form pane styles)
    // We'll create a cleaned version for the exported portfolio
    const exportCSS = generateExportCSS(cssContent);
    
    // Get the selected theme CSS if available
    const themeCSS = window.getSelectedThemeCSS ? window.getSelectedThemeCSS() : '';
    
    // Combine base CSS with theme CSS
    const finalCSS = exportCSS + '\n\n' + themeCSS;
    
    // Generate the full HTML with embedded CSS
    const htmlTemplate = generateFullPortfolioHTML(state);
    const finalHTML = htmlTemplate.replace('/* CSS will be embedded here */', finalCSS);
    
    // Add files to ZIP
    zip.file('index.html', finalHTML);
    zip.file('styles.css', exportCSS);
    
    // Create assets folder structure if photo URL is present
    if (state.photoUrl && state.photoUrl.trim() !== '') {
      // Create an empty assets folder with a README
      const assetsReadme = 'Place your photo and other assets in this folder.\n\nUpdate the photo path in index.html if needed.';
      zip.folder('assets').file('README.txt', assetsReadme);
    }
    
    // Generate ZIP blob
    const blob = await zip.generateAsync({ type: 'blob' });
    return blob;
  } catch (error) {
    console.error('Error generating export package:', error);
    throw new Error('Failed to generate export package. Please try again.');
  }
}

/**
 * Generates cleaned CSS for export (removes form-specific styles)
 * @param {string} fullCSS - The complete CSS content
 * @returns {string} Cleaned CSS for portfolio export
 */
function generateExportCSS(fullCSS) {
  // For the exported portfolio, we need to adapt the CSS
  // Remove form-pane specific styles and adjust the layout
  
  const exportCSS = `
/* Portfolio Styles */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

:root {
    --primary-color: #2563eb;
    --primary-hover: #1d4ed8;
    --secondary-color: #64748b;
    --background: #ffffff;
    --surface: #f8fafc;
    --border: #e2e8f0;
    --text-primary: #0f172a;
    --text-secondary: #475569;
    --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    line-height: 1.6;
    color: var(--text-primary);
    background-color: var(--surface);
    padding: 2rem;
}

.portfolio-container {
    max-width: 900px;
    margin: 0 auto;
    background-color: var(--background);
    border-radius: 0.5rem;
    box-shadow: var(--shadow-lg);
    overflow: hidden;
}

.portfolio-header,
.portfolio-about,
.portfolio-skills,
.portfolio-projects,
.portfolio-footer {
    padding: 2rem;
    border-bottom: 1px solid var(--border);
}

.portfolio-footer {
    border-bottom: none;
}

.portfolio-header h2,
.portfolio-about h2,
.portfolio-skills h2,
.portfolio-projects h2 {
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 1rem;
    color: var(--text-primary);
}

/* Header */
.portfolio-header {
    background: linear-gradient(135deg, var(--primary-color) 0%, #1e40af 100%);
    color: white;
    text-align: center;
}

.header-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
}

.photo-container {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    overflow: hidden;
    border: 4px solid rgba(255, 255, 255, 0.3);
    background-color: rgba(255, 255, 255, 0.1);
}

.photo-container img,
.profile-photo {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.header-text h1 {
    font-size: 2.5rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
}

.header-text .role {
    font-size: 1.25rem;
    font-weight: 400;
    opacity: 0.9;
}

/* About */
.portfolio-about p {
    color: var(--text-secondary);
    line-height: 1.8;
}

/* Skills */
.skills-container {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
}

.skill-tag {
    display: inline-block;
    padding: 0.5rem 1rem;
    background-color: var(--primary-color);
    color: white;
    border-radius: 9999px;
    font-size: 0.875rem;
    font-weight: 500;
}

/* Projects */
.projects-container {
    display: grid;
    gap: 1.5rem;
}

.project-card {
    padding: 1.5rem;
    background-color: var(--surface);
    border: 1px solid var(--border);
    border-radius: 0.5rem;
    transition: box-shadow 0.2s, transform 0.2s;
}

.project-card:hover {
    box-shadow: var(--shadow-md);
    transform: translateY(-2px);
}

.project-card h3 {
    font-size: 1.25rem;
    font-weight: 600;
    margin-bottom: 0.75rem;
    color: var(--text-primary);
}

.project-card p {
    color: var(--text-secondary);
    margin-bottom: 1rem;
    line-height: 1.6;
}

.project-link {
    display: inline-flex;
    align-items: center;
    color: var(--primary-color);
    text-decoration: none;
    font-weight: 500;
    font-size: 0.9375rem;
}

.project-link:hover {
    text-decoration: underline;
}

/* Footer */
.portfolio-footer {
    background-color: var(--surface);
    text-align: center;
}

.social-container {
    display: flex;
    justify-content: center;
    gap: 1.5rem;
    flex-wrap: wrap;
}

.social-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    background-color: var(--primary-color);
    color: white;
    border-radius: 50%;
    text-decoration: none;
    transition: background-color 0.2s, transform 0.2s;
}

.social-link:hover {
    background-color: var(--primary-hover);
    transform: scale(1.1);
}

/* Responsive Design */
@media (max-width: 767px) {
    body {
        padding: 1rem;
    }
    
    .portfolio-header,
    .portfolio-about,
    .portfolio-skills,
    .portfolio-projects,
    .portfolio-footer {
        padding: 1.5rem;
    }
    
    .header-text h1 {
        font-size: 2rem;
    }
    
    .header-text .role {
        font-size: 1.125rem;
    }
    
    .photo-container {
        width: 100px;
        height: 100px;
    }
    
    .portfolio-header h2,
    .portfolio-about h2,
    .portfolio-skills h2,
    .portfolio-projects h2 {
        font-size: 1.25rem;
    }
    
    .project-card {
        padding: 1.25rem;
    }
    
    .social-link {
        width: 44px;
        height: 44px;
    }
}

@media (max-width: 479px) {
    body {
        padding: 0.5rem;
    }
    
    .portfolio-container {
        border-radius: 0.25rem;
    }
    
    .portfolio-header,
    .portfolio-about,
    .portfolio-skills,
    .portfolio-projects,
    .portfolio-footer {
        padding: 1.25rem;
    }
    
    .header-text h1 {
        font-size: 1.75rem;
    }
    
    .skills-container {
        gap: 0.5rem;
    }
    
    .skill-tag {
        padding: 0.375rem 0.875rem;
        font-size: 0.8125rem;
    }
}
`;
  
  return exportCSS;
}

/**
 * Triggers browser download of ZIP file
 * @param {Blob} blob - The ZIP file blob
 * @param {string} filename - The desired filename for download
 */
function downloadZip(blob, filename) {
  try {
    // Create a temporary URL for the blob
    const url = URL.createObjectURL(blob);
    
    // Create a temporary anchor element
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    
    // Trigger download
    document.body.appendChild(a);
    a.click();
    
    // Cleanup
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Error downloading ZIP:', error);
    throw new Error('Failed to download portfolio. Please try again.');
  }
}

/**
 * Handles export button click
 * Validates portfolio, generates export package, and triggers download
 */
async function handleExport() {
  const exportBtn = document.getElementById('export-btn');
  
  try {
    // Validate portfolio before export
    const validation = validatePortfolio(portfolioState);
    
    if (!validation.valid) {
      // Display validation errors
      const errorMessage = 'Please fix the following errors before exporting:\n\n' + 
                          validation.errors.join('\n');
      displayError(errorMessage, 'Validation Error');
      return;
    }
    
    // Show loading state
    if (exportBtn) {
      const originalText = exportBtn.textContent;
      exportBtn.textContent = 'Generating...';
      exportBtn.disabled = true;
      
      // Store original text for later restoration
      exportBtn.dataset.originalText = originalText;
    }
    
    // Generate export package
    const zipBlob = await generateExportPackage(portfolioState);
    
    // Generate filename based on user's name
    const filename = portfolioState.name 
      ? `${portfolioState.name.replace(/\s+/g, '-').toLowerCase()}-portfolio.zip`
      : 'portfolio.zip';
    
    // Trigger download
    downloadZip(zipBlob, filename);
    
    // Reset button state
    if (exportBtn) {
      exportBtn.textContent = exportBtn.dataset.originalText || 'Export Portfolio';
      exportBtn.disabled = false;
    }
    
    // Show success message
    displaySuccess('Portfolio exported successfully!');
  } catch (error) {
    console.error('Export error:', error);
    
    // Reset button state
    if (exportBtn) {
      exportBtn.textContent = exportBtn.dataset.originalText || 'Export Portfolio';
      exportBtn.disabled = false;
    }
    
    // Show error message
    displayError(error.message || 'An error occurred during export. Please try again.', 'Export Error');
  }
}

// Initialize app when DOM is fully loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  // DOM is already loaded
  initializeApp();
}
