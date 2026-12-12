import Player from "./player.js";
import Platform from "./platform.js";

let player;
let playerImg; // to hold player image
let platforms = []; // Array to store all Platform objects
const PLATFORM_COUNT = 7;
let lastWasBreaking = false; // allows us to not have two breaking platforms in a row

let gameState = "START"; // Can be "START", "PLAYING", or "GAME_OVER"
let score = 0;
let highScore = 0;

function preload() {
    playerImg = loadImage("player.png");
}

function setup() {
    createCanvas(400, 600);
    startWorld();
}

function startWorld() {
    platforms = [];
    lastWasBreaking = false;
    score = 0; // Reset score on new game
    let spacing = height / PLATFORM_COUNT;

    // Fill the platforms array from the bottom of the screen to the top
    for (let i = 0; i < PLATFORM_COUNT; i++) {
        let y = height - i * spacing - 40;

        // Put the very first platform directly under the player so you never fall immediately
        if (i === 0) {
            platforms.push(new Platform(width / 2 - 40, y, "normal"));
        } else {
            let type;
            if (lastWasBreaking) {
                type = random(["normal", "moving"]);
                lastWasBreaking = false;
            } else {
                type = random(["normal", "normal", "moving", "breaking"]);
                if (type === "breaking") {
                    lastWasBreaking = true;
                }
            }
            platforms.push(new Platform(random(10, width - 90), y, type));
        }
    }

    player = new Player(width / 2 - 17, height - 100, playerImg);
}

function draw() {
    background(243, 216, 252);

    if (gameState === "START") {
        drawStartScreen();
    } else if (gameState === "PLAYING") {
        playGame();
    } else if (gameState === "GAME_OVER") {
        drawGameOverScreen();
    }
}

function playGame() {
    player.move();
    player.applyGravity();

    // Loop through every platform to draw it and check if the player landed on it
    for (let p of platforms) {
        p.update();
        p.display();

        if (!p.broken && player.landsOn(p)) {
            if (p.type === "breaking") {
                p.broken = true;
            } else {
                player.jump();
            }
        }
    }

    // Camera scroll: when the player climbs above the middle of the screen,
    // hold the player at the midpoint and push all platforms downward
    if (player.y < height / 2) {
        let scrollAmount = height / 2 - player.y;
        player.y = height / 2;
        score += scrollAmount * 0.1; // Add height climbed to score

        for (let p of platforms) {
            p.y += scrollAmount;
        }
    }

    // Recycle platforms that scroll off the bottom of the screen
    for (let i = platforms.length - 1; i >= 0; i--) {
        if (platforms[i].y > height) {
            platforms.splice(i, 1); // Remove the off-screen platform

            // Spawn a new platform above the current highest platform
            let highestY = getHighestPlatformY();
            let spacing = height / PLATFORM_COUNT;

            let type;
            if (lastWasBreaking) {
                type = random(["normal", "moving"]);
                lastWasBreaking = false;
            } else {
                type = random(["normal", "normal", "moving", "breaking"]);
                if (type === "breaking") {
                    lastWasBreaking = true;
                }
            }

            platforms.push(new Platform(random(10, width - 90), highestY - spacing, type));
        }
    }

    player.display();
    drawScore();

    // Switch to Game Over screen if the player falls off the bottom
    if (player.y > height) {
        if (score > highScore) {
            highScore = score;
        }
        gameState = "GAME_OVER";
    }
}

function drawScore() {
    fill(40);
    noStroke();
    textAlign(LEFT, TOP);
    textSize(20);
    text("Score: " + floor(score), 15, 15);
}

function drawStartScreen() {
    // Draw the starting platforms and player in the background as a live preview
    for (let p of platforms) {
        p.display();
    }
    player.display();

    // Semi-transparent overlay so text is easy to read
    fill(245, 243, 235, 210);
    noStroke();
    rect(0, 0, width, height);

    fill(40);
    textAlign(CENTER, CENTER);
    textFont("monospace");
    textSize(48);
    text("DOODLE JUMP", width / 2, height / 2 - 80);

    textSize(16);
    text("Move: A / D or Left / Right Arrows", width / 2, height / 2 - 20);

    textSize(20);
    text("Press SPACE or Click to Start", width / 2, height / 2 + 40);
}

function drawGameOverScreen() {
    fill(40);
    noStroke();
    textAlign(CENTER, CENTER);

    textFont("monospace");
    textSize(48);
    text("GAME OVER", width / 2, height / 2 - 80);

    textSize(22);
    text("Final Score: " + floor(score), width / 2, height / 2 - 20);
    text("Best Score: " + floor(highScore), width / 2, height / 2 + 15);

    textSize(18);
    text("Press SPACE or Click to Play Again", width / 2, height / 2 + 75);
}

function keyPressed() {
    if (key === " " && (gameState === "START" || gameState === "GAME_OVER")) {
        startWorld();
        gameState = "PLAYING";
    }
}

function mousePressed() {
    if (gameState === "START" || gameState === "GAME_OVER") {
        startWorld();
        gameState = "PLAYING";
    }
}

// Helper function to find the highest platform (smallest y value)
function getHighestPlatformY() {
    let highestY = height;
    for (let p of platforms) {
        if (p.y < highestY) {
            highestY = p.y;
        }
    }
    return highestY;
}

window.preload = preload;
window.setup = setup;
window.draw = draw;
window.keyPressed = keyPressed;
window.mousePressed = mousePressed;