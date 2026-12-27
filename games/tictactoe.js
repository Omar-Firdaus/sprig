
const x = "x"
const o = "o"
const cursor = "c"
const vertical = "v"
const horizontal = "h"

setLegend(
  [x, bitmap`
................
................
..33........33..
...33......33...
....33....33....
.....33..33.....
......3333......
.......33.......
.......33.......
......3333......
.....33..33.....
....33....33....
...33......33...
..33........33..
................
................`],

  [o, bitmap`
................
......4444......
....44....44....
...4........4...
..4..........4..
..4..........4..
.4............4.
.4............4.
.4............4.
.4............4.
..4..........4..
..4..........4..
...4........4...
....44....44....
......4444......
................`],

  [cursor, bitmap`
5555555555555555
5..............5
5..............5
5..............5
5..............5
5..............5
5..............5
5..............5
5..............5
5..............5
5..............5
5..............5
5..............5
5..............5
5..............5
5555555555555555`],

  [vertical, bitmap`
................
................
................
................
................
................
................
..............44
..............44
................
................
................
................
................
................
................`],

  [horizontal, bitmap`
................
................
................
................
................
................
................
................
4444444444444444
4444444444444444
................
................
................
................
................
................`]
)

setSolids([])

const boardMap = map`
..v..v..
..v..v..
hhhhhhhh
..v..v..
..v..v..
hhhhhhhh
..v..v..
..v..v..`

const positions = [
  [1, 1], [4, 1], [7, 1],
  [1, 3], [4, 3], [7, 3],
  [1, 6], [4, 6], [7, 6]
]

const wins = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
]

let board
let currentPlayer
let selected
let gameOver
let cursorSprite

function startGame() {
  setMap(boardMap)

  board = [
    "", "", "",
    "", "", "",
    "", "", ""
  ]

  currentPlayer = "X"
  selected = 0
  gameOver = false

  addSprite(1, 1, cursor)
  cursorSprite = getFirst(cursor)

  updateStatus()
  moveCursor()
}

function moveCursor() {
  cursorSprite.x = positions[selected][0]
  cursorSprite.y = positions[selected][1]
}

function updateStatus() {
  clearText()

  if (gameOver) return

  addText(currentPlayer + "'S TURN", {
    x: 2,
    y: 0,
    color: currentPlayer === "X"
      ? color`3`
      : color`4`
  })
}

function checkWinner() {
  for (let combination of wins) {
    let a = combination[0]
    let b = combination[1]
    let c = combination[2]

    if (
      board[a] !== "" &&
      board[a] === board[b] &&
      board[b] === board[c]
    ) {
      return board[a]
    }
  }

  return null
}

function placeMark() {
  if (gameOver) return
  if (board[selected] !== "") return

  let px = positions[selected][0]
  let py = positions[selected][1]

  if (currentPlayer === "X") {
    addSprite(px, py, x)
  } else {
    addSprite(px, py, o)
  }

  board[selected] = currentPlayer

  let winner = checkWinner()

  if (winner) {
    gameOver = true
    clearText()

    addText(winner + " WINS!", {
      x: 2,
      y: 0,
      color: color`3`
    })

    addText("L TO RESTART", {
      x: 1,
      y: 7,
      color: color`3`
    })

    return
  }

  if (!board.includes("")) {
    gameOver = true
    clearText()

    addText("DRAW!", {
      x: 3,
      y: 0,
      color: color`3`
    })

    addText("L TO RESTART", {
      x: 1,
      y: 7,
      color: color`3`
    })

    return
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X"
  updateStatus()
}

onInput("w", () => {
  if (gameOver) return

  if (selected >= 3) {
    selected -= 3
    moveCursor()
  }
})

onInput("s", () => {
  if (gameOver) return

  if (selected <= 5) {
    selected += 3
    moveCursor()
  }
})

onInput("a", () => {
  if (gameOver) return

  if (selected % 3 !== 0) {
    selected--
    moveCursor()
  }
})

onInput("d", () => {
  if (gameOver) return

  if (selected % 3 !== 2) {
    selected++
    moveCursor()
  }
})

onInput("j", () => {
  placeMark()
})

onInput("l", () => {
  if (gameOver) {
    startGame()
  }
})

startGame()
