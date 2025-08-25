import { useEffect, useRef, useState } from "react"
import Die from "./Die"
import { nanoid } from "nanoid";
import Confetti from 'react-confetti'
import { useWindowSize } from 'react-use'

function Main() {

  const [dice, setDice] = useState(() => generateAllNewDice())
  const [rollCount, setRollCount] = useState(0) // hold number of rolls per turn
  const [time, setTime] = useState(0) // create a state to hold the time
  const [isTiming, setIsTiming] = useState(false) // initialize timer

  const gameWon =
    dice.every(die => die.isHeld) &&
    dice.every(die => die.value === dice[0].value)

  const { width, height } = useWindowSize()
  const buttonRef = useRef(null)

  function generateAllNewDice() {
    return new Array(10)
      .fill(0)
      .map(() => ({
        value: Math.ceil(Math.random() * 6),
        isHeld: false,
        id: nanoid()
      }))
  }

  function rollDice() {
    if (gameWon) {
      setDice(generateAllNewDice) // reset the game
      setRollCount(0) // reset roll count
      setTime(0) // reset time
      setIsTiming(false) // stop timer
    } else {
      if (!isTiming) setIsTiming(true) // start the timer
      setRollCount(prev => prev + 1) // increase roll count depending on how many times roll button is clicked
      setDice(oldDice => oldDice.map(die =>
        die.isHeld ? die : { ...die, value: Math.ceil(Math.random() * 6) }
      )) // generate new random values for dice that is not held
    }
  }

  // Hold selected die
  function hold(id) {
    setDice(prevDice =>
      prevDice.map(die =>
        die.id === id ? { ...die, isHeld: !die.isHeld } : die
      )
    )
  }

  const diceElements = dice.map(die => (
    <Die
      value={die.value}
      key={die.id}
      isHeld={die.isHeld}
      hold={() => hold(die.id)}
    />
  ))

  // Auto-focus New Game button when won
  useEffect(() => {
    if (gameWon) {
      setIsTiming(false)
      buttonRef.current.focus()
    }
  }, [gameWon])

  // Timer effect
  useEffect(() => {
    let interval
    if (isTiming) {
      interval = setInterval(() => {
        setTime(prev => prev + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isTiming])

  return (
    <main>
      {gameWon && <Confetti width={width} height={height} />}
      <div aria-live="polite" className="sr-only">
        {gameWon && <p>Congratulations! You won! Press "New Game" to start again.</p>}
      </div>

      <h1 className="title">Tenzies</h1>
      <p className="instructions">
        Roll until all dice are the same. Click each die to freeze it at its current value between rolls.
      </p>

      <div className="stats">
        <p>Rolls: {rollCount}</p>
        <p>Time: {time}s</p>
      </div>

      <div className="dice-container">
        {diceElements}
      </div>

      <button
        className="roll-btn"
        onClick={rollDice}
        ref={buttonRef}
      >
        {gameWon ? "New Game" : "Roll"}
      </button>
    </main>
  )
}

export default Main
