# Recreation Guide - Prompt Engineering for Self Growth

## Responsible Person: **Technical Documentation Specialist**

## Complete Recreation Instructions

### Project Vision
Create a spiritual learning module that teaches conscious prompt engineering through gamified personal stories. Users should feel: "Wow, I've never thought of asking this way before."

### Core Requirements

#### 1. Technical Stack
- **Frontend**: Vanilla HTML/CSS/JavaScript
- **Hosting**: GitHub Pages (static)
- **Data**: JSON files + localStorage
- **Images**: 16:9 PNG format

#### 2. Game Structure
```
Welcome → Level Story → Quiz (2 MCQ) → Next Level → Completion
```

#### 3. Content Framework
Each level needs:
- **Personal Origin Story** (150-200 words)
- **Specific Prompt Technique** 
- **Top 3 Benefits**
- **Personal Expression** (one powerful sentence)
- **16:9 Visual Image**
- **2 Multiple Choice Questions**

### Detailed Recreation Steps

#### Step 1: Content Creation
**Responsible**: Learning Experience Designer

Create 6 modules following this template:
```
Level X: [Technique Name]
Story: [Personal experience with the technique]
Prompt: "[Exact prompt used]"
Benefits: [3 specific benefits]
Expression: "[Emotional impact sentence]"
Questions: [2 MCQ testing understanding]
```

#### Step 2: Visual Design
**Responsible**: Visual Content Creator

Create 6 images (16:9 PNG):
1. Man with Einstein hologram discussion
2. "Don't assume anything" laptop scene
3. Memory vs Think choice interface
4. Rocket blueprint drawing
5. Silent self-reflection scene
6. Illusion vs reality contrast

#### Step 3: Technical Implementation
**Responsible**: Frontend Developer

##### HTML Structure:
```html
- Welcome screen
- Level display screen
- Quiz screen with options
- Completion screen
- Theme toggle button
- Progress bar with percentage
```

##### CSS Requirements:
```css
- Dark theme (cosmic blues/purples)
- Light theme (clean whites)
- CSS variables for theme switching
- Responsive design (mobile/desktop)
- Smooth animations and transitions
```

##### JavaScript Logic:
```javascript
- Level progression system
- Quiz functionality with feedback
- Theme toggle with localStorage
- Progress tracking (completion %)
- Motivational feedback messages
```

#### Step 4: Data Structure
**Responsible**: Content Architect

JSON format:
```json
{
  "levels": [
    {
      "id": 1,
      "title": "Level 1: Technique Name",
      "story": "Personal story with expression",
      "prompt": "Exact prompt used",
      "benefits": ["Benefit 1", "Benefit 2", "Benefit 3"],
      "image": "images/level1.png",
      "questions": [
        {
          "question": "Question text",
          "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
          "correct": 0
        }
      ]
    }
  ]
}
```

### Key Features to Implement

#### 1. Theme System
- Dark/Light toggle button
- CSS variables for colors
- localStorage persistence
- Smooth transitions

#### 2. Progress Tracking
- Visual progress bar
- Percentage display inside bar
- Completion-based (not score-based)

#### 3. Quiz Mechanics
- Option selection highlighting
- Submit button transforms to Next
- Motivational feedback (random messages)
- Visual correct/incorrect indicators

#### 4. Accessibility
- Descriptive alt text for images
- Keyboard navigation support
- Screen reader compatibility

### Content Philosophy Guidelines

#### Writing Style:
- Personal, vulnerable storytelling
- Spiritual/contemplative tone
- Focus on transformation, not instruction
- Include emotional impact statements

#### Visual Style:
- Clean, poetic, organic design
- Modern animation aesthetic
- Breathing UI elements
- Minimal but meaningful

#### User Experience:
- 5-7 minutes per level
- Emotion-driven feedback
- No pressure scoring
- Celebration of completion

### Testing Requirements
**Responsible**: User Experience Tester

Test all scenarios in `testcases.md`:
- Game flow completion
- Theme switching
- Mobile responsiveness
- Cross-browser compatibility
- Accessibility features

### Deployment Process
**Responsible**: DevOps Specialist

Follow `DEPLOYMENT.md` for:
- GitHub repository setup
- GitHub Pages configuration
- Custom domain setup (optional)
- Performance optimization

### Quality Assurance Checklist
- [ ] All 6 levels complete with content
- [ ] Images properly sized and placed
- [ ] Theme toggle functional
- [ ] Progress tracking accurate
- [ ] Quiz feedback motivational
- [ ] Mobile responsive design
- [ ] Cross-browser tested
- [ ] Accessibility compliant
- [ ] Documentation complete

### Success Metrics
- User completes all 6 levels
- Positive emotional response to content
- Understanding of prompt engineering concepts
- Desire to apply techniques learned

This guide ensures anyone can recreate the exact learning portal with the same spiritual depth and technical functionality.