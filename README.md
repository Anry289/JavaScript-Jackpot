# JavaScript Slot Machine Game

A browser-based slot machine game built with vanilla HTML, CSS, and JavaScript. The project includes animated reels, adjustable betting, a growing jackpot counter, and automatic save support using localStorage.

## Features

- Three animated slot reels
- Credit and betting system
- Growing jackpot counter
- Jackpot win condition on `7 7 7`
- Automatic save and restore with localStorage
- Total spins and total winnings tracking
- Clean project structure for beginners

## Project Structure

```
slot-machine-github-repo/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## How to Run

1. Download or clone the repository.
2. Open `index.html` in your browser.
3. Click **Spin** and play.

## How the Game Works

- You start with 1.000.000 credits.
- The default bet is 10 credits.
- Each spin subtracts the current bet.
- Each spin also increases the jackpot.
- Matching reels pay out based on the payout rules.
- Landing `7 7 7` pays 8x the bet and awards the full jackpot.

## Payout Rules

- `⭐ ⭐ ⭐` = 3x bet
- `7 7 7` = 3x bet + jackpot
- `🍒 🍒 🍒` = 3x bet
- Any 3 matching symbols = 1x bet
- Any 2 matching symbols = 1x bet

## localStorage Support

The game automatically saves:

- Credits
- Current bet
- Last win
- Jackpot amount
- Total spins
- Total winnings

Refreshing the page will restore the last saved game state.

## Ideas for Expansion

- Add sound effects
- Add symbol images instead of emoji
- Add multiple paylines
- Add a game history panel
- Add a bonus round system
- Add difficulty or probability tuning

## License

This project is provided for educational and personal use.
