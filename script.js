const STORAGE_KEY = "slotMachineGameData_v2";
const STARTING_JACKPOT = 500;
const symbols = ["🍒", "🍋", "🍊", "🍇", "⭐", "7"];

const defaultGameState = {
  credits: 100,
  bet: 10,
  lastWin: 0,
  jackpot: STARTING_JACKPOT,
  totalSpins: 0,
  totalWon: 0
};

let gameState = loadGameState();
let isSpinning = false;

const reelElements = [
  document.getElementById("reel1"),
  document.getElementById("reel2"),
  document.getElementById("reel3")
];

const creditsEl = document.getElementById("credits");
const betEl = document.getElementById("bet");
const lastWinEl = document.getElementById("lastWin");
const jackpotEl = document.getElementById("jackpot");
const totalSpinsEl = document.getElementById("totalSpins");
const totalWonEl = document.getElementById("totalWon");
const messageEl = document.getElementById("message");

const spinBtn = document.getElementById("spinBtn");
const increaseBetBtn = document.getElementById("increaseBet");
const decreaseBetBtn = document.getElementById("decreaseBet");
const resetBtn = document.getElementById("resetBtn");
const clearSaveBtn = document.getElementById("clearSaveBtn");

function loadGameState() {
  const savedData = localStorage.getItem(STORAGE_KEY);

  if (!savedData) {
    return { ...defaultGameState };
  }

  try {
    const parsed = JSON.parse(savedData);
    return { ...defaultGameState, ...parsed };
  } catch (error) {
    console.error("Could not load saved game data:", error);
    return { ...defaultGameState };
  }
}

function saveGameState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
}

function updateDisplay() {
  creditsEl.textContent = gameState.credits;
  betEl.textContent = gameState.bet;
  lastWinEl.textContent = gameState.lastWin;
  jackpotEl.textContent = gameState.jackpot;
  totalSpinsEl.textContent = gameState.totalSpins;
  totalWonEl.textContent = gameState.totalWon;

  spinBtn.disabled = gameState.credits < gameState.bet || isSpinning;
}

function randomSymbol() {
  return symbols[Math.floor(Math.random() * symbols.length)];
}

function setMessage(text) {
  messageEl.textContent = text;
}

function calculateWinnings(results, currentBet) {
  const [a, b, c] = results;
  let payout = 0;
  let jackpotWin = false;

  if (a === "⭐" && b === "⭐" && c === "⭐") {
    payout = currentBet * 10;
  } else if (a === "7" && b === "7" && c === "7") {
    payout = currentBet * 8;
    jackpotWin = true;
  } else if (a === "🍒" && b === "🍒" && c === "🍒") {
    payout = currentBet * 6;
  } else if (a === b && b === c) {
    payout = currentBet * 5;
  } else if (a === b || b === c || a === c) {
    payout = currentBet * 2;
  }

  return { payout, jackpotWin };
}

function animateReel(reel, duration) {
  return new Promise((resolve) => {
    reel.classList.add("spinning");

    const interval = setInterval(() => {
      reel.textContent = randomSymbol();
    }, 100);

    setTimeout(() => {
      clearInterval(interval);
      reel.classList.remove("spinning");
      const finalSymbol = randomSymbol();
      reel.textContent = finalSymbol;
      resolve(finalSymbol);
    }, duration);
  });
}

function toggleControls(disabled) {
  spinBtn.disabled = disabled;
  increaseBetBtn.disabled = disabled;
  decreaseBetBtn.disabled = disabled;
  resetBtn.disabled = disabled;
  clearSaveBtn.disabled = disabled;
}

function syncBetToCredits() {
  if (gameState.bet > gameState.credits && gameState.credits >= 5) {
    gameState.bet = Math.max(5, Math.floor(gameState.credits / 5) * 5);
  }
}

async function spin() {
  if (isSpinning) {
    return;
  }

  if (gameState.credits < gameState.bet) {
    setMessage("Not enough credits. Reset the game or clear the save.");
    return;
  }

  isSpinning = true;
  toggleControls(true);

  gameState.credits -= gameState.bet;
  gameState.lastWin = 0;
  gameState.totalSpins += 1;

  const jackpotIncrease = Math.max(5, Math.floor(gameState.bet * 0.25));
  gameState.jackpot += jackpotIncrease;

  updateDisplay();
  saveGameState();
  setMessage("Spinning...");

  const results = [];
  results.push(await animateReel(reelElements[0], 900));
  results.push(await animateReel(reelElements[1], 1400));
  results.push(await animateReel(reelElements[2], 1900));

  const outcome = calculateWinnings(results, gameState.bet);
  let totalPrize = outcome.payout;

  if (outcome.jackpotWin) {
    totalPrize += gameState.jackpot;
  }

  gameState.lastWin = totalPrize;
  gameState.credits += totalPrize;
  gameState.totalWon += totalPrize;

  if (outcome.jackpotWin) {
    const wonJackpotAmount = gameState.jackpot;
    gameState.jackpot = STARTING_JACKPOT;
    setMessage(`JACKPOT! You won ${totalPrize} credits including ${wonJackpotAmount} jackpot credits!`);
  } else if (totalPrize > 0) {
    setMessage(`You won ${totalPrize} credits!`);
  } else {
    setMessage("No win this time. Try again!");
  }

  if (gameState.credits <= 0) {
    setMessage("Game over! You are out of credits. Reset or clear your save.");
  }

  syncBetToCredits();
  isSpinning = false;
  toggleControls(false);
  updateDisplay();
  saveGameState();
}

function increaseBet() {
  if (isSpinning) {
    return;
  }

  const nextBet = gameState.bet + 5;
  if (nextBet <= 100 && nextBet <= gameState.credits) {
    gameState.bet = nextBet;
    updateDisplay();
    saveGameState();
  }
}

function decreaseBet() {
  if (isSpinning) {
    return;
  }

  const nextBet = gameState.bet - 5;
  if (nextBet >= 5) {
    gameState.bet = nextBet;
    updateDisplay();
    saveGameState();
  }
}

function resetReels() {
  reelElements[0].textContent = "🍒";
  reelElements[1].textContent = "🍋";
  reelElements[2].textContent = "🍊";
}

function resetGame() {
  gameState = { ...defaultGameState };
  resetReels();
  updateDisplay();
  saveGameState();
  setMessage("Game reset. Good luck!");
}

function clearSave() {
  localStorage.removeItem(STORAGE_KEY);
  gameState = { ...defaultGameState };
  resetReels();
  updateDisplay();
  setMessage("Saved game cleared.");
}

spinBtn.addEventListener("click", spin);
increaseBetBtn.addEventListener("click", increaseBet);
decreaseBetBtn.addEventListener("click", decreaseBet);
resetBtn.addEventListener("click", resetGame);
clearSaveBtn.addEventListener("click", clearSave);

resetReels();
updateDisplay();
setMessage("Your game data is saved automatically in localStorage.");
