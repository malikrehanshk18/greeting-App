# Modern Greeting Web Application

A beautiful, modern greeting web application with three different background animations.

## Features

- **User-friendly Interface**: Clean, centered design with attractive styling
- **Name Input**: Text input field with placeholder "Type your name here"
- **Greeting Display**: Shows "Hello [name]" when the button is clicked
- **Three Animations**: 
  - Confetti animation
  - Party popper effect
  - Glowing burst effect
- **Smart Animation System**: Randomly selects one animation per click, ensures no overlapping animations

## Project Structure

```
.
├── index.html          # Main HTML file
├── styles.css          # Styling and animations
├── app.js             # Main application logic
├── animations.js      # Animation manager and effects
├── tests.html         # Browser-based test suite
├── test-runner.js     # Node.js test runner
├── package.json       # Project dependencies
└── README.md          # This file
```

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Application

### Option 1: Using npm start (recommended)
```bash
npm start
```
This will automatically open the app in your default browser at http://localhost:8080

### Option 2: Using http-server directly
```bash
npx http-server . -p 8080 -o
```

### Option 3: Open directly
Simply open `index.html` in your web browser.

## Running Tests

### Browser-based Tests
Open `tests.html` in your browser - tests will run automatically.

### Command-line Tests
```bash
npm test
```

## Usage

1. Enter your name in the text input field
2. Click the "Greet" button (or press Enter)
3. Watch as a random animation plays and your greeting appears!

## Technical Details

- **Animations**: CSS keyframe animations with JavaScript control
- **Animation Management**: Ensures only one animation plays at a time
- **Responsive Design**: Works on desktop and mobile devices
- **Modern CSS**: Uses gradients, backdrop filters, and smooth transitions
