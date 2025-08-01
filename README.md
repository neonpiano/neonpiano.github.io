# Neon Piano Website

Simple landing page for Neon Piano app hosted on GitHub Pages.

## Setup

1. **GitHub Repository Setup**
   - Upload this folder content to your GitHub repository
   - Enable Pages in repository settings
   - Set source to "Deploy from a branch" and select main branch

2. **Configure App Store Links**
   - Edit `script.js` and replace the placeholder links:
   ```javascript
   // iOS App Store link
   window.open('https://apps.apple.com/app/your-app-id', '_blank');
   
   // Google Play Store link  
   window.open('https://play.google.com/store/apps/details?id=your.package.name', '_blank');
   ```

## Files
```
NeonPianoSite/
├── index.html      # Main HTML file
├── styles.css      # Simple green on black styling
├── script.js       # Download button functionality
└── README.md       # This file
```

## Features
- Clean, minimal design
- Black background with neon green text
- Responsive design for all devices
- iOS/Android download buttons
- Contact email in footer