import Player from "./player.js";
import Platform from "./platform.js";

let player;
let platform;

function setup() {
    createCanvas(400, 600);

    player = new Player(width / 2 - 17, height - 220);
    platform = new Platform(width / 2 - 40, height - 60);
}

function draw() {
    background(245, 243, 235);

    player.move();
    player.applyGravity();


    if (player.landsOn(platform)) {
        player.jump();
    }


    if (player.y > height) {
        player.y = 50;
        player.vy = 0;
    }

    platform.display();
    player.display();
}

window.setup = setup;
window.draw = draw;