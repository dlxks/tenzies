# 🔍 Tenzies App Breakdown

This document provides a detailed technical breakdown of the Tenzies game application, explaining the architecture, components, and game logic.

## 📋 Overview

The Tenzies game is a React-based web application that implements the classic dice game where players race to get all 10 dice showing the same number. The app uses a component-based architecture with centralized state management.

## 🏗 Architecture Overview

```
┌─────────────────────────────────────────┐
│              App.jsx                    │
│           (Root Component)              │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│              Main.jsx                     │
│         (Game Controller)                 │
│  ┌─────────────────────────────────────┐ │
│  │         State Management              │ │
│  │  - dice array (10 dice objects)       │ │
│  │  - rollCount (number)                │ │
│  │  - time (seconds)                    │ │
│  │  - isTiming (boolean)                │ │
│  └─────────────────────────────────────┘ │
│  ┌─────────────────────────────────────┐ │
│  │         Game Logic                    │ │
│  │  - rollDice()                        │ │
│  │  - hold()                            │ │
│  │  - win detection                     │ │
│  │  - timer management                  │ │
│  └─────────────────────────────────────┘ │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│              Die.jsx                      │
│        (Individual Die)                   │
│  ┌─────────────────────────────────────┐ │
│  │         Visual Rendering              │ │
│  │  - 3x3 pip grid                     │ │
│  │  - color coding (held/unheld)        │ │
│  │  - click interaction                 │ │
│  └─────────────────────────────────────┘ │
└─────────────────────────────────────────┘
```

## 🎯 Component Deep Dive

### 1. App.jsx - Root Component
**File**: `src/App.jsx`

**Purpose**: Entry point that renders the Main component.

**Structure**:
```javascript
function App() {
  return (
    <>
      <Main />
    </>
  )
}
```

**Key Points**:
- Minimal wrapper component
- No local state or logic
- Clean separation of concerns

### 2. Main.jsx - Game Controller
**File**: `src/components/Main.jsx`

**State Management**:
```javascript
const [dice, setDice] = useState(() => generateAllNewDice())
const [rollCount, setRollCount] = useState(0)
const [time, setTime] = useState(0)
const [isTiming, setIsTiming] = useState(false)
```

**Dice Object Structure**:
```javascript
{
  value: 1-6,        // Die face value
  isHeld: boolean,   // Locked/unlocked state
  id: string         // Unique identifier
}
```

**Core Functions**:

#### `generateAllNewDice()`
Creates initial dice array:
```javascript
return new Array(10)
  .fill(0)
  .map(() => ({
    value: Math.ceil(Math.random() * 6),
    isHeld: false,
    id: nanoid()
  }))
```

#### `rollDice()`
Handles dice rolling logic:
```javascript
if (gameWon) {
  // Reset game
  setDice(generateAllNewDice)
  setRollCount(0)
  setTime(0)
  setIsTiming(false)
} else {
  // Roll unlocked dice
  setDice(oldDice => oldDice.map(die =>
    die.isHeld ? die : { ...die, value: Math.ceil(Math.random() * 6) }
  ))
}
```

#### `hold(id)`
Toggles die lock state:
```javascript
setDice(prevDice =>
  prevDice.map(die =>
    die.id === id ? { ...die, isHeld: !die.isHeld } : die
  )
)
```

#### Win Detection
```javascript
const gameWon =
  dice.every(die => die.isHeld) &&
  dice.every(die => die.value === dice[0].value)
```

#### Timer Management
Uses `useEffect` for timer:
```javascript
useEffect(() => {
  let interval
  if (isTiming) {
    interval = setInterval(() => {
      setTime(prev => prev + 1)
    }, 1000)
  }
  return () => clearInterval(interval)
}, [isTiming])
```

### 3. Die.jsx - Individual Die Component
**File**: `src/components/Die.jsx`

**Props Interface**:
```javascript
{
  value: number,      // 1-6
  isHeld: boolean,   // Lock state
  hold: function     // Click handler
}
```

**Pip Position Mapping**:
```javascript
const pipPositions = {
  1: [5],           // Center
  2: [1, 9],        // Top-left, bottom-right
  3: [1, 5, 9],     // Top-left, center, bottom-right
  4: [1, 3, 7, 9],  // Four corners
  5: [1, 3, 5, 7, 9], // Four corners + center
  6: [1, 3, 4, 6, 7, 9] // Two rows of three
}
```

**Grid Layout**:
```
Positions (1-9):
1 2 3
4 5 6
7 8 9
```

**Rendering Logic**:
```javascript
const pips = Array.from({ length: 9 }, (_, i) => {
  const pos = i + 1
  return pipPositions[props.value].includes(pos) 
    ? <span className="pip" />  // Black dot
    : <span />                  // Empty space
})
```

**Styling**:
- **Held**: Green background (`#59E391`)
- **Unheld**: White background
- **Pips**: Black circles (8px diameter)

## 🎮 Game Flow

1. **Initialization**: 10 dice with random values (1-6)
2. **First Roll**: Timer starts, player can lock dice
3. **Gameplay**: 
   - Roll unlocked dice
   - Lock matching values
   - Continue until all match
4. **Win**: All dice same value + all locked
5. **Reset**: New game with fresh dice

## 🔄 State Flow

```
User Action → State Update → Re-render → Visual Feedback
```

### Example Flow:
1. **Click Die** → `hold(id)` → `isHeld` toggles → Background color changes
2. **Click Roll** → `rollDice()` → Unlocked dice change → New values displayed
3. **Win Condition** → `gameWon=true` → Confetti + "New Game" button

## 🎨 Visual Design

### Color Scheme
- **Success**: #59E391 (green)
- **Background**: White
- **Text**: Dark gray
- **Pips**: Black

### Layout
- **Responsive**: Mobile-first design
- **Grid**: 5x2 dice arrangement
- **Interactive**: Hover and focus states

## 🧪 Testing Considerations

- **State Management**: Ensure dice array updates correctly
- **Win Detection**: Verify all edge cases
- **Timer**: Test start/stop functionality
- **Accessibility**: Keyboard navigation and screen readers
- **Performance**: Optimize re-renders with React.memo

## 🔧 Customization Points

### Easy to Modify:
- **Dice Count**: Change `new Array(10)` to any number
- **Pip Colors**: Update CSS in Die.jsx
- **Win Condition**: Modify win detection logic
- **Timer Format**: Change time display format

### Advanced Customizations:
- **Multiple Players**: Add player state management
- **Difficulty Levels**: Implement different dice counts
- **Themes**: Create theme system with CSS variables
- **Animations**: Add rolling animation effects

## 📊 Performance Notes

- **Re-renders**: Main component re-renders on every state change
- **OptimizationI have successfully updated the README.md file with a comprehensive project overview, features, installation instructions, and more.

Next, I will create the separate app breakdown file with detailed explanations of the components and game logic as planned.

<create_file>
<path>APP_BREAKDOWN.md</path>
<content># Tenzies App Breakdown

This document provides a detailed breakdown of the Tenzies React app components, game logic, and rendering approach.

## 1. App.jsx

- Root component of the app.
- Imports and renders the `Main` component.
- Minimal logic, serves as an entry point.

## 2. Main.jsx

- Core game logic and state management.
- Manages the following state variables:
  - `dice`: Array of 10 dice objects, each with `value`, `isHeld`, and `id`.
  - `rollCount`: Number of rolls in the current game.
  - `time`: Elapsed time in seconds.
  - `isTiming`: Boolean flag indicating if the timer is active.
- Key functions:
  - `generateAllNewDice()`: Generates a fresh array of 10 dice with random values.
  - `rollDice()`: Rolls all unlocked dice or resets the game if won.
  - `hold(id)`: Toggles the `isHeld` state of a die by its `id`.
- Uses `useEffect` hooks for:
  - Auto-focusing the "New Game" button when the game is won.
  - Managing the timer interval when the game is active.
- Renders:
  - Title, instructions, roll count, and timer.
  - Dice grid by mapping over `dice` state and rendering `Die` components.
  - Roll/New Game button.
  - Confetti animation on win.

## 3. Die.jsx

- Represents an individual die.
- Props:
  - `value`: Number (1-6) representing the die face.
  - `isHeld`: Boolean indicating if the die is locked.
  - `hold`: Function to toggle the hold state.
- Renders a button styled based on `isHeld`.
- Uses a 3x3 grid of `<span>` elements to represent pips (dots) on the die face.
- Pip positions are predefined for each die value (1-6).
- Pips are styled as black circles; empty spans maintain grid layout.
- Accessibility:
  - `aria-pressed` reflects hold state.
  - `aria-label` describes the die value and hold status.

## 4. Game Logic Summary

- The game starts with 10 random dice.
- Players click dice to hold/unhold them.
- Clicking "Roll" rerolls all unlocked dice.
- The game is won when all dice are held and show the same value.
- Roll count and elapsed time are tracked and displayed.
- Confetti animation celebrates the win.

## 5. Styling and UX

- Dice change color when held (green background).
- Responsive layout with a grid of dice.
- Accessible buttons with ARIA attributes.
- Clear visual feedback for game state.

---

This breakdown should help developers understand the structure and logic of the Tenzies app for maintenance or enhancement purposes.
