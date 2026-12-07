export default class Platform {
    constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.w = 80;
        this.h = 15;
        this.type = type; // "normal", "moving", or "breaking"
        this.broken = false;
        this.vx = 0;

        if (this.type === "moving") {
            this.vx = 2;
        }
    }

    update() {
        if (this.type === "moving") {
            this.x += this.vx;

            // Bounce off the left and right edges of the screen
            if (this.x <= 0 || this.x + this.w >= width) {
                this.vx *= -1;
            }
        }
    }

    display() {
        // Dont draw breaking platforms after the player lands on them
        if (this.broken) {
            return;
        }

        noStroke();

        if (this.type === "normal") {
            fill(80, 190, 90); // Green
        } else if (this.type === "moving") {
            fill(70, 150, 230); // Blue
        } else if (this.type === "breaking") {
            fill(175, 110, 60); // Brown
        }

        rect(this.x, this.y, this.w, this.h, 6);
    }
}
