import Player from "./player.js";

let player;

function setup() {
    createCanvas(400, 600);
    player = new Player(width / 2 - 17, height - 100);
}

function draw() {
    background(255, 243, 235);


    player.move();
    player.display();
}

window.setup = setup;
window.draw = draw;