function Die(props) {
  const dieStyle = {
    background: props.isHeld
      ? "linear-gradient(135deg, #e1a0ffff 0%, #ff683aff 100%)"
      : "white",
    color: props.isHeld ? "white" : "black",
  }

  // Positions in a 3x3 grid for each pip
  const pipPositions = {
    1: [5],
    2: [1, 9],
    3: [1, 5, 9],
    4: [1, 3, 7, 9],
    5: [1, 3, 5, 7, 9],
    6: [1, 3, 4, 6, 7, 9],
  }

  const pips = Array.from({ length: 9 }, (_, i) => {
    const pos = i + 1
    return pipPositions[props.value].includes(pos) ? (
      <span
        key={pos}
        style={{
          width: "8px",
          height: "8px",
          backgroundColor: "black",
          borderRadius: "50%",
        }}
      />
    ) : (
      <span key={pos} />
    )
  })

  return (
    <button
      style={dieStyle}
      onClick={props.hold}
      aria-pressed={props.isHeld}
      aria-label={`Die with value of ${props.value}, ${props.isHeld ? "held" : "not held"}`}
      className="die"
    >
      {pips}
    </button>
  )
}

export default Die
