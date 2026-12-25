# XO Game (Tic-Tac-Toe)

A clean, lightweight two-player **XO Game (Tic-Tac-Toe)** built with vanilla **HTML**, **CSS**, and **JavaScript**.

## Features

- **Two-Player Local Gameplay:** Alternates turns automatically between **Player X** (red) and **Player O** (blue).
- **Live Turn & Status Indicator:** Displays whose turn it is (`Player X's turn` / `Player O's turn`) and announces the winner or a draw when the round ends.
- **Win & Draw Detection:** Automatically checks all 8 winning combinations (3 rows, 3 columns, and 2 diagonals) as well as full-board draws.
- **One-Click Reset:** Includes a **Restart Game** button to clear the 3×3 grid and start a fresh match immediately.
- **Zero Dependencies:** Runs directly in any modern web browser with no frameworks or build tools required.

## Project Structure

```text
xo-game/
├── index.html      # Game layout, 3x3 board grid, status text, and restart button
├── style.css       # Styling for the board, X/O colors, and layout centering
├── script.js       # Turn management, click handlers, win/draw logic, and reset
└── README.md       # Project documentation
```

## Getting Started

1. **Clone or download** the project files into a local folder.
2. **Open `index.html`** in any web browser (Chrome, Edge, Firefox, Safari).
3. **Play:**
   - Click any empty cell on the 3×3 grid to place your mark (`X` or `O`).
   - The status banner updates to show the active player's turn.
   - Align three of your marks horizontally, vertically, or diagonally to win.
   - Click **Restart Game** at any time to reset the board.

## Game Rules

| Condition | Outcome |
| :--- | :--- |
| Three `X` marks in a row, column, or diagonal | **Player X wins** |
| Three `O` marks in a row, column, or diagonal | **Player O wins** |
| All 9 cells filled with no three-in-a-row | **Draw** |

## Customization Ideas

- Add a scoreboard to track wins for **Player X**, **Player O**, and **Draws**.
- Highlight the winning three-cell line when a player wins.
- Implement a single-player mode against a computer opponent using the Minimax algorithm.
