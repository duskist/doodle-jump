export default class Player {
    constructor(x, y, img) {
        this.x = x;
        this.y = y;
        this.w = 35;
        this.h = 45;
        this.img = img; // stores the loaded image for the player "this" assigns parameter to the player object so it can be used in other methods of the class
        this.speed = 5;

        //vertical physics
        this.vy = 0;
        this.gravity = 0.4;
        this.jumpForce = -12;
    }
    // horizontal movement
    move() {
        if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) {
            this.x -= this.speed;
        }
        if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) {
            this.x += this.speed;
        }

        // screen wrapping loop: if the player moves off one side of the screen, they appear on the other side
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
    // draws the player as an image character 
    display() {
        image(this.img, this.x, this.y, this.w, this.h);
    }
}