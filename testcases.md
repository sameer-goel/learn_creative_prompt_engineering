# Test Cases - Prompt Engineering for Self Growth

## Game Flow Tests

### TC001: Welcome Screen
- **Test**: Load game
- **Expected**: Welcome screen displays with title, subtitle, creator name, and "Begin Your Journey" button
- **Status**: ✅

### TC002: Level Progression
- **Test**: Click "Begin Your Journey" → Complete Level 1 → Continue to Level 2
- **Expected**: All 6 levels (5 main + 1 bonus) load sequentially
- **Status**: ✅

### TC003: Story Display
- **Test**: Each level shows story content
- **Expected**: Level title, origin story, prompt used, and top 3 benefits display correctly
- **Status**: ✅

## Quiz Functionality Tests

### TC004: Submit Button Visibility
- **Test**: Navigate to any quiz question
- **Expected**: Submit button is always visible and functional
- **Status**: ✅ (Fixed)

### TC005: Option Selection
- **Test**: Click on answer options
- **Expected**: Selected option highlights, Submit button enables
- **Status**: ✅

### TC006: Answer Submission
- **Test**: Select answer → Click Submit
- **Expected**: 
  - Correct answers show green highlight + motivational message
  - Wrong answers show red highlight + encouraging message
  - Submit button changes to "Submitted" and disables
- **Status**: ✅

## Scoring System Tests

### TC007: Score Calculation
- **Test**: Answer questions correctly/incorrectly
- **Expected**: 
  - Correct answer: +40 points
  - Wrong answer: -10 points (minimum 0)
  - Total possible: 480 points
- **Status**: ✅

### TC008: Progress Bar
- **Test**: Complete questions and observe progress
- **Expected**: 
  - Progress bar fills based on score percentage
  - Percentage displays inside progress bar
  - Score display updates in real-time
- **Status**: ✅ (Fixed)

### TC009: Final Score
- **Test**: Complete all levels
- **Expected**: Final score displays as percentage on completion screen
- **Status**: ✅

## UI/UX Tests

### TC010: Dark Theme
- **Test**: Visual appearance
- **Expected**: Dark background, light text, proper contrast
- **Status**: ✅

### TC011: Responsive Design
- **Test**: View on mobile/desktop
- **Expected**: Layout adapts properly to screen size
- **Status**: ✅

### TC012: Feedback Messages
- **Test**: Answer questions correctly/incorrectly
- **Expected**: 
  - Random motivational messages for correct answers
  - Random encouraging messages for wrong answers
- **Status**: ✅

## Edge Cases

### TC013: Multiple Wrong Answers
- **Test**: Answer multiple questions incorrectly
- **Expected**: Score never goes below 0%
- **Status**: ✅

### TC014: Game Restart
- **Test**: Click "Start Again" on completion screen
- **Expected**: Game resets to welcome screen, score resets to 0
- **Status**: ✅

### TC015: Image Placeholders
- **Test**: Check each level
- **Expected**: 16:9 image placeholders display for each level
- **Status**: ✅ (Placeholders ready)

## Known Issues
- None currently identified

## Browser Compatibility
- ✅ Chrome
- ✅ Firefox  
- ✅ Safari
- ✅ Mobile browsers