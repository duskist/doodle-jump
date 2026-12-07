export default class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.w = 35;
        this.h = 45;
        this.speed = 5;

        //vertical physics
        this.vy = 0;
        this.gravity = 0.4;
        this.jumpForce = -12;
    }

    move() {
        if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) {
            this.x -= this.speed;
        }
        if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) {
            this.x += this.speed;
        }

        // screen wrapping
        if (this.x > width) {
            this.x = -this.w;
        }
        if (this.x + this.w < 0) {
            this.x = width;
        }
    }

    applyGravity() {
        this.vy += this.gravity; // gravity pulls downward every frame
        this.y += this.vy;      // Update vertical position
    }

    jump() {
        this.vy = this.jumpForce; // launches the player upward by setting a negative verical velocity
    }

    // Returns true only when falling onto the top of a platform
    landsOn(platform) {
        let isFalling = this.vy > 0;
        let horizontalHit =
            this.x + this.w > platform.x && this.x < platform.x + platform.w;
        let verticalHit =
            this.y + this.h >= platform.y &&
            this.y + this.h <= platform.y + platform.h + this.vy;

        return isFalling && horizontalHit && verticalHit;
    }
    // draws the player as a rectangle and colors it 
    display() {
        fill(255, 15, 160);
        stroke(40);
        strokeWeight(1);
        rect(this.x, this.y, this.w, this.h, 8);
    }
}