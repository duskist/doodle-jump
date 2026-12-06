export default class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.w = 35;
        this.h = 35;
        this.speed = 5;
    }

    move() {

        if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) {
            this.x -= this.speed;
        }


        if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) {
            this.x += this.speed;
        }


        if (this.x > width) {
            this.x = -this.w;
        }
        if (this.x + this.w < 0) {
            this.x = width;
        }
    }

    display() {
        fill(255, 15, 120);
        stroke(40);
        strokeWeight(3);
        rect(this.x, this.y, this.w, this.h, 8);
    }
}