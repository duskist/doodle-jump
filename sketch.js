import Player from "./player.js";
import Platform from "./platform.js";

let player;
let platforms = []; // Array to store all Platform objects
const PLATFORM_COUNT = 7;

function setup() {
    createCanvas(400, 600);
    startWorld();
}

function startWorld() {
    platforms = [];
    let spacing = height / PLATFORM_COUNT;

    // Fill the platforms array from the bottom of the screen to the top
    for (let i = 0; i < PLATFORM_COUNT; i++) {
        let y = height - i * spacing - 40;

        // Put the very first platform directly under the player so you never fall immediately
        let x;
        if (i === 0) {
            x = width / 2 - 40;
        } else {
            x = random(10, width - 90);
        }

        platforms.push(new Platform(x, y));
    }

    player = new Player(width / 2 - 17, height - 100);
}

function draw() {
    background(245, 243, 235);

    player.move();
    player.applyGravity();

    // Loop through every platform to draw it and check if the player landed on it
    for (let p of platforms) {
        p.display();

        if (player.landsOn(p)) {
            player.jump();
        }
    }

    // Camera scroll: when the player climbs above the middle of the screen, 
    // hold the player at the midpoint and push all platforms downward
    if (player.y < height / 2) {
        let scrollAmount = height / 2 - player.y;
        player.y = height / 2;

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
            platforms.push(new Platform(random(10, width - 90), highestY - spacing));
        }
    }

    // Temporary restart if you fall off the bottom (we will replace this with a Game Over screen next)
    if (player.y > height) {
        startWorld();
    }

    player.display();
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

window.setup = setup;
window.draw = draw;
