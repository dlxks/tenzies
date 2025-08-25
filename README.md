# 🎲 Tenzies Game

A modern, interactive implementation of the classic Tenzies dice game built with React and Vite. Roll dice, lock values, and race to get all dice showing the same number!

## 📋 Table of Contents
- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Game Rules](#game-rules)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Future Enhancements](#future-enhancements)
## 🎯 About

Tenzies is a fast-paced dice game where players race to get all ten dice showing the same number. This web implementation brings the classic game to life with smooth animations, responsive design, and an intuitive user interface.

## ✨ Features

- **Interactive Gameplay**: Click dice to lock/unlock values
- **Real-time Scoring**: Track your rolls and time
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Smooth Animations**: Dice rolling with CSS transitions
- **Win Detection**: Automatic win condition checking
- **Reset Functionality**: Start fresh anytime
- **Visual Feedback**: Clear indication of locked vs unlocked dice
- **Confetti Celebration**: Fun visual effect when you win
- **Accessibility**: ARIA labels and keyboard navigation support

## 🛠 Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: CSS Modules
- **Animation**: React Confetti
- **Utilities**: NanoID for unique IDs
- **Icons**: Custom pip-based dice faces

## 🎮 Game Rules

1. **Objective**: Get all 10 dice to show the same number
2. **Gameplay**:
   - Click "Roll" to roll all unlocked dice
   - Click individual dice to lock/unlock them
   - Locked dice keep their value between rolls
   - Continue rolling until all dice match
3. **Winning**: The game ends when all dice are the same value and all are locked
4. **Scoring**: Track your rolls and time to beat your best scores

## 🚀 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Steps
1. Clone the repository:
   ```bash
   git clone [your-repo-url]
   cd tenzies
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## 🎯 Usage

1. **Starting the Game**: Click "Roll" to begin
2. **Locking Dice**: Click on any die to lock its value (turns green)
3. **Rolling**: Only unlocked dice will roll new values
4. **Winning**: When all dice show the same value and are locked, you win!
5. **New Game**: Click "New Game" to start over

## 📁 Project Structure

```
tenzies/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Main.jsx      # Main game logic and state
│   │   └── Die.jsx       # Individual die component
│   ├── App.jsx           # Root component
│   ├── App.css           # Global styles
│   ├── index.css         # Base styles
│   └── main.jsx          # Entry point
├── package.json
├── vite.config.js
├── README.md
└── ...other config files
```

## 🔮 Future Enhancements

- [ ] **High Score System**: Track best times and rolls
- [ ] **Difficulty Levels**: Different dice counts
- [ ] **Sound Effects**: Rolling and win sounds
- [ ] **Themes**: Multiple visual themes
- [ ] **Multiplayer**: Online competitive mode
- [ ] **Statistics**: Detailed game analytics
- [ ] **Animations**: Enhanced rolling animations
- [ ] **Settings**: Customizable game options
