# Deployment Guide - Prompt Engineering for Self Growth

## Responsible Person: **DevOps Specialist**

## Prerequisites
- GitHub account
- All project files ready
- Images properly placed in `/images/` folder

## Step-by-Step Deployment

### 1. GitHub Repository Setup
```bash
# Create new repository on GitHub
# Repository name: prompt-engineering-game (or preferred name)
# Make it public for GitHub Pages
```

### 2. Upload Project Files
```
Upload all files maintaining this structure:
/
├── index.html
├── css/styles.css
├── js/game.js
├── data/levels.json
├── images/
│   ├── level1.png
│   ├── level2.png
│   ├── level3.png
│   ├── level4.png
│   ├── level5.png
│   └── bonus.png
├── README.md
├── levelmeta.md
├── testcases.md
├── logging.md
└── DEPLOYMENT.md
```

### 3. Enable GitHub Pages
1. Go to repository Settings
2. Scroll to "Pages" section
3. Source: Deploy from a branch
4. Branch: main (or master)
5. Folder: / (root)
6. Click Save

### 4. Access Your Game
- URL: `https://[username].github.io/[repository-name]`
- Example: `https://sameerai.github.io/prompt-engineering-game`

### 5. Custom Domain (Optional)
1. Add CNAME file with your domain
2. Update DNS settings
3. Enable HTTPS in GitHub Pages settings

## Testing Checklist
- [ ] All images load correctly
- [ ] Theme toggle works
- [ ] All 6 levels accessible
- [ ] Quiz functionality working
- [ ] Progress tracking accurate
- [ ] Mobile responsive
- [ ] Cross-browser compatible

## Troubleshooting
- **Images not loading**: Check file paths and case sensitivity
- **Theme not persisting**: Verify localStorage is enabled
- **Mobile issues**: Test responsive CSS breakpoints
- **404 errors**: Ensure all file paths are relative

## Performance Optimization
- Images already optimized as PNG
- CSS/JS minification not required for this size
- CDN not necessary for static GitHub Pages

## Maintenance
- Update content in `data/levels.json`
- Add new images to `/images/` folder
- Modify themes in CSS variables
- Track changes in `logging.md`

## Support
For technical issues, refer to:
- `testcases.md` for testing scenarios
- `README.md` for project overview
- `logging.md` for change history