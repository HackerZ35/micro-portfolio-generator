# 🎨 Micro Portfolio Generator

A beautiful, lightweight client-side portfolio generator with live preview, theme customization, and file upload capabilities. Create stunning professional portfolios without any backend!

![Micro Portfolio Generator](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![No Backend](https://img.shields.io/badge/backend-none-orange)

## ✨ Features

### 🎯 Core Functionality
- **Split-screen interface** - Form on left, live preview on right
- **Real-time updates** - See changes instantly as you type
- **Export to ZIP** - Download standalone HTML portfolio
- **No backend required** - Everything runs in the browser
- **Fully responsive** - Works on desktop, tablet, and mobile

### 🎨 Theming System
- **6 Professional Themes**:
  - Purple Dream
  - Ocean Breeze
  - Sunset Glow
  - Forest Mist
  - Midnight Sky
  - Cherry Blossom
- **5 Font Options**: System, Inter, Poppins, Playfair Display, Roboto Mono
- **Theme-aware design** - All elements change color with theme

### 📁 File Upload
- **Profile Photo Upload** - Upload images (max 500KB)
- **CV/Resume Upload** - Upload PDF/DOC files (max 2MB)
- **Base64 Embedding** - Files embedded in exported HTML
- **No server needed** - All processing client-side

### 📝 Sections
- **Basic Information** - Name, role, about, photo
- **Skills** - Comma-separated skill tags
- **Experience** - Dynamic work experience entries
- **Education** - Dynamic education entries
- **Projects** - Project showcase with links
- **Social Links** - Facebook, Twitter, LinkedIn, Email, Website

### 💎 Design Features
- **Minimalist SVG icons** - Theme-colored section icons
- **Glass morphism effects** - Modern, elegant UI
- **Smooth animations** - Polished interactions
- **Elegant hover effects** - Theme-aware highlights
- **Download CV button** - Prominent call-to-action in header

## 🚀 Quick Start

### Option 1: Direct Use
1. Clone the repository
2. Open `index.html` in your browser
3. Start creating your portfolio!

### Option 2: Local Server
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Then open http://localhost:8000
```

## 📖 How to Use

### 1. Fill in Your Information
- Enter your name, role, and about section
- Upload your profile photo
- Upload your CV/Resume (optional)
- Add your skills (comma-separated)

### 2. Add Experience & Education
- Click "+ Add Experience" to add work history
- Click "+ Add Education" to add academic background
- Fill in details for each entry

### 3. Add Projects
- Click "+ Add Project" to showcase your work
- Add title, description, and link for each project

### 4. Add Social Links
- Enter your social media URLs
- Supports Facebook, Twitter, LinkedIn, Email, Website

### 5. Customize Theme
- Click the theme button (top right of preview)
- Choose from 6 professional color themes
- Click the font button to change typography

### 6. Export Your Portfolio
- Click "Export Portfolio" button
- Download ZIP file with standalone HTML
- Share your portfolio anywhere!

## 🎨 Themes

| Theme | Primary Color | Best For |
|-------|--------------|----------|
| Purple Dream | Purple | Creative professionals |
| Ocean Breeze | Cyan | Tech & developers |
| Sunset Glow | Orange | Designers & artists |
| Forest Mist | Green | Environmental & nature |
| Midnight Sky | Blue | Corporate & business |
| Cherry Blossom | Pink | Fashion & lifestyle |

## 📁 Project Structure

```
micro-portfolio-generator/
├── index.html              # Main application
├── styles.css              # All styling
├── script.js               # Core logic
├── enhancements-simple.js  # Theme system & dynamic features
├── favicon.svg             # Browser icon
├── package.json            # Dependencies (for testing)
├── vitest.config.js        # Test configuration
├── script.test.js          # Unit tests
└── README.md               # This file
```

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with flexbox/grid
- **Vanilla JavaScript (ES6+)** - No frameworks
- **JSZip** - ZIP file generation (CDN)
- **FileReader API** - File upload handling
- **Base64 Encoding** - File embedding

## � Key Features Explained

### File Upload System
Files are converted to Base64 and embedded directly in the HTML:
- **Profile photos** → Displayed in header circle
- **CV/Resume** → Downloadable via button in header
- **No server needed** → Everything client-side

### Theme System
Dynamic CSS injection changes colors throughout:
- Header background
- Section icons
- Hover effects
- Borders and accents
- Social icons
- Skill tags

### Export Functionality
Creates a standalone HTML file with:
- All content embedded
- All files (photos, CV) as Base64
- Complete CSS styling
- Works offline
- No dependencies

## 🧪 Testing

```bash
# Install dependencies
npm install

# Run tests
npm test

# Run tests in watch mode
npm run test:watch
```

## 📱 Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

## 🎯 Use Cases

- **Job Seekers** - Create professional portfolios for applications
- **Freelancers** - Showcase your work and skills
- **Students** - Build academic portfolios
- **Professionals** - Personal branding and networking
- **Developers** - Quick portfolio without backend setup

## � FTips

1. **Image Size**: Keep profile photos under 500KB for best performance
2. **CV Size**: Keep resume files under 2MB
3. **Skills**: Use comma-separated format (e.g., "JavaScript, React, Node.js")
4. **Links**: Always include `https://` in URLs
5. **Export**: Test your exported portfolio before sharing

## 🔒 Privacy

- **No data collection** - Everything stays on your device
- **No server uploads** - Files processed locally
- **No tracking** - Completely private
- **Offline capable** - Works without internet after download

## 📄 License

MIT License - Feel free to use, modify, and distribute!

## 👨‍💻 Author

**Saif Ali Shugan** (HackerZ35)  
Created with ❤️ and passion for beautiful web design

- 🎮 Gaming Nick: **HackerZ35**
- 💼 Professional: **Saif Ali Shugan**
- 🌟 Project: **Micro Portfolio Generator**

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## 📞 Support

If you encounter any issues or have questions:
1. Check the documentation
2. Open an issue on GitHub
3. Contact the author

## 🎉 Acknowledgments

- Icons: Custom SVG icons
- Fonts: Google Fonts (Inter, Poppins, Playfair Display, Roboto Mono)
- ZIP Library: JSZip
- Inspiration: Modern portfolio designs

## 🚀 Future Enhancements

Potential features for future versions:
- [ ] Project file uploads
- [ ] More theme options
- [ ] Custom color picker
- [ ] Template library
- [ ] PDF export
- [ ] Multiple language support

---

**Made with 💜 by developers, for developers**

⭐ Star this repo if you find it useful!
