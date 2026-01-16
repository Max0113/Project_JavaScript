// Game Constants
const BOARD_SIZE = 20; // 20x20 grid
const GAME_SPEED = 150; // Milliseconds per frame

// Game State
let snake = [{ x: 10, y: 10 }]; // Snake starts in the middle
let food = { x: 15, y: 15 };
let direction = { x: 0, y: 0 }; // Initial direction (stationary)
let nextDirection = { x: 0, y: 0 }; // To prevent 180-degree turns per frame
let score = 0;
let gameInterval;
let gameRunning = false;

// DOM Elements
const boardElement = document.getElementById('game-board');
const scoreElement = document.getElementById('score');

// Initialize Game
function initGame() {
    snake = [{ x: 10, y: 10 }];
    food = generateFood();
    direction = { x: 0, y: 0 };
    nextDirection = { x: 0, y: 0 };
    score = 0;
    gameRunning = false;
    updateScore();
    draw();

    // Clear any existing interval
    if (gameInterval) clearInterval(gameInterval);

    // Start the game loop only after first key press (handled in input)
}

function startGameLoop() {
    if (!gameRunning) {
        gameRunning = true;
        gameInterval = setInterval(gameLoop, GAME_SPEED);
    }
}

// Main Game Loop
function gameLoop() {
    if (!gameRunning) return;

    update();
    draw();

    if (checkGameOver()) {
        endGame();
    }
}

// Update Game State
function update() {
    // Update direction
    direction = nextDirection;

    // If no direction is set (start of game), don't move
    if (direction.x === 0 && direction.y === 0) return;

    // Calculate new head position
    const head = { ...snake[0] };
    head.x += direction.x;
    head.y += direction.y;

    // Add new head
    snake.unshift(head);

    // Check if ate food
    if (head.x === food.x && head.y === food.y) {
        score += 10;
        updateScore();
        food = generateFood();
        // Don't pop the tail, so snake grows
    } else {
        // Remove tail
        snake.pop();
    }
}

// Draw the game
function draw() {
    boardElement.innerHTML = ''; // Clear board

    // Draw Food
    const foodElement = document.createElement('div');
    foodElement.style.gridRowStart = food.y;
    foodElement.style.gridColumnStart = food.x;
    foodElement.classList.add('food');
    boardElement.appendChild(foodElement);

    // Draw Snake
    snake.forEach((segment, index) => {
        const snakeElement = document.createElement('div');
        snakeElement.style.gridRowStart = segment.y;
        snakeElement.style.gridColumnStart = segment.x;
        snakeElement.classList.add('snake');
        if (index === 0) snakeElement.classList.add('head'); // Highlight head
        boardElement.appendChild(snakeElement);
    });
}

// Helper: Generate random food position not on snake
function generateFood() {
    let newFood;
    while (true) {
        newFood = {
            x: Math.floor(Math.random() * BOARD_SIZE) + 1,
            y: Math.floor(Math.random() * BOARD_SIZE) + 1
        };

        // Check if food is on snake body
        const onSnake = snake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
        if (!onSnake) break;
    }
    return newFood;
}

// Helper: Check collisions
function checkGameOver() {
    const head = snake[0];

    // Wall Collision
    if (head.x < 1 || head.x > BOARD_SIZE || head.y < 1 || head.y > BOARD_SIZE) {
        return true;
    }

    // Self Collision (ignore head itself which is index 0)
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }

    return false;
}

function endGame() {
    gameRunning = false;
    clearInterval(gameInterval);
    alert(`Game Over! Your Score: ${score}`);
    initGame();
}

function resetGame() {
    initGame();
}

function updateScore() {
    scoreElement.innerText = score;
}

// Input Handling
window.addEventListener('keydown', e => {
    switch (e.key) {
        case 'ArrowUp':
            if (direction.y !== 0) break; // Cannot reverse vertical
            nextDirection = { x: 0, y: -1 };
            startGameLoop();
            break;
        case 'ArrowDown':
            if (direction.y !== 0) break;
            nextDirection = { x: 0, y: 1 };
            startGameLoop();
            break;
        case 'ArrowLeft':
            if (direction.x !== 0) break; // Cannot reverse horizontal
            nextDirection = { x: -1, y: 0 };
            startGameLoop();
            break;
        case 'ArrowRight':
            if (direction.x !== 0) break;
            nextDirection = { x: 1, y: 0 };
            startGameLoop();
            break;
    }
});

function handleMobileInput(key) {
    const event = { key: key };
    // Dispatch a fake keydown event or just call logic
    // We can simulate the logic directly for simplicity
    switch (key) {
        case 'ArrowUp':
            if (direction.y !== 0) break;
            nextDirection = { x: 0, y: -1 };
            startGameLoop();
            break;
        case 'ArrowDown':
            if (direction.y !== 0) break;
            nextDirection = { x: 0, y: 1 };
            startGameLoop();
            break;
        case 'ArrowLeft':
            if (direction.x !== 0) break;
            nextDirection = { x: -1, y: 0 };
            startGameLoop();
            break;
        case 'ArrowRight':
            if (direction.x !== 0) break;
            nextDirection = { x: 1, y: 0 };
            startGameLoop();
            break;
    }
}

// Start
initGame();
