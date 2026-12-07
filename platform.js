export default class Platform {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.w = 80;
        this.h = 15;
    }

    display() {
        fill(80, 190, 90);
        rect(this.x, this.y, this.w, this.h, 6);
    }
}
