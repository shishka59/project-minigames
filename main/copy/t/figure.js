class Figure {
    x;
    y;
    size;
    color;
    pos;
    matrix;
    status;
    type;

    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size
        this.status = true;
        this.pos = 1;
        this.type = Math.round(Math.abs(Math.random() * 6))
    }

    build_test(pos) {
        this.matrix = [
            [0, 0, 0, 0],
            [0, 1, 1, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
        ];
    }

    build_O(pos) {
        if (pos == 1 || pos == 2 || pos == 3 || pos == 4) {
            this.matrix = [
                [0, 0, 0, 0],
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 0]
            ];
        }
    }

    build_L(pos) {
        if (pos == 1) {
            this.matrix = [
                [0, 0, 0, 0],
                [0, 1, 0, 0],
                [0, 1, 0, 0],
                [0, 1, 1, 0]
            ];
        } else if (pos == 2) {
            this.matrix = [
                [0, 0, 0, 0],
                [0, 0, 1, 0],
                [1, 1, 1, 0],
                [0, 0, 0, 0]
            ];
        } else if (pos == 3) {
            this.matrix = [
                [0, 0, 0, 0],
                [1, 1, 0, 0],
                [0, 1, 0, 0],
                [0, 1, 0, 0]
            ];
        } else if (pos == 4) {
            this.matrix = [
                [0, 0, 0, 0],
                [0, 0, 0, 0],
                [1, 1, 1, 0],
                [1, 0, 0, 0]
            ];
        }
    }

    build_I(pos) {
        if (pos == 1 || pos == 3) {
            this.matrix = [
                [0, 1, 0, 0],
                [0, 1, 0, 0],
                [0, 1, 0, 0],
                [0, 1, 0, 0]
            ];
        } else if (pos == 2 || pos == 4) {
            this.matrix = [
                [0, 0, 0, 0],
                [1, 1, 1, 1],
                [0, 0, 0, 0],
                [0, 0, 0, 0]
            ];
        }
    }

    build_S(pos) {
        if (pos == 1 || pos == 3) {
            this.matrix = [
                [0, 0, 0, 0],
                [0, 1, 1, 0],
                [1, 1, 0, 0],
                [0, 0, 0, 0]
            ];
        } else if (pos == 2 || pos == 4) {
            this.matrix = [
                [0, 1, 0, 0],
                [0, 1, 1, 0],
                [0, 0, 1, 0],
                [0, 0, 0, 0]
            ];
        }
    }

    build_Z(pos) {
        if (pos == 1 || pos == 3) {
            this.matrix = [
                [0, 0, 0, 0],
                [1, 1, 0, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 0]
            ];
        } else if (pos == 2 || pos == 4) {
            this.matrix = [
                [0, 0, 1, 0],
                [0, 1, 1, 0],
                [0, 1, 0, 0],
                [0, 0, 0, 0]
            ];
        }
    }

    build_J(pos) {
        if (pos == 1) {
            this.matrix = [
                [0, 0, 0, 0],
                [0, 1, 0, 0],
                [0, 1, 0, 0],
                [1, 1, 0, 0]
            ];
        } else if (pos == 2) {
            this.matrix = [
                [0, 0, 0, 0],
                [0, 0, 0, 0],
                [1, 1, 1, 0],
                [0, 0, 1, 0]
            ];
        } else if (pos == 3) {
            this.matrix = [
                [0, 0, 0, 0],
                [0, 1, 1, 0],
                [0, 1, 0, 0],
                [0, 1, 0, 0]
            ];
        } else if (pos == 4) {
            this.matrix = [
                [0, 0, 0, 0],
                [1, 0, 0, 0],
                [1, 1, 1, 0],
                [0, 0, 0, 0]
            ];
        }
    }

    build_T(pos) {
        if (pos == 1) {
            this.matrix = [
                [0, 0, 0, 0],
                [0, 1, 0, 0],
                [1, 1, 1, 0],
                [0, 0, 0, 0]
            ];
        } else if (pos == 2) {
            this.matrix = [
                [0, 0, 0, 0],
                [0, 1, 0, 0],
                [0, 1, 1, 0],
                [0, 1, 0, 0]
            ];
        } else if (pos == 3) {
            this.matrix = [
                [0, 0, 0, 0],
                [0, 0, 0, 0],
                [1, 1, 1, 0],
                [0, 1, 0, 0]
            ];
        } else if (pos == 4) {
            this.matrix = [
                [0, 0, 0, 0],
                [0, 1, 0, 0],
                [1, 1, 0, 0],
                [0, 1, 0, 0]
            ];
        }
    }

    buildRndFigure(pos, ct) {
        // switch (this.type) {
        //     case 0:
        //         ct.fillStyle = '#00e3fb';
        //         this.build_I(pos)
        //         break;
        //     case 1:
        //         ct.fillStyle = '#111cd4';
        //         this.build_J(pos)
        //         break;
        //     case 2:
        //         ct.fillStyle = '#77240f';
        //         this.build_L(pos)
        //         break;
        //     case 3:
        //         ct.fillStyle = '#04e8fd';
        //         this.build_O(pos)
        //         break;
        //     case 4:
        //         ct.fillStyle = '#f40201';
        //         this.build_S(pos)
        //         break;
        //     case 5:
        //         ct.fillStyle = '#46b538';
        //         this.build_Z(pos)
        //         break;
        //     case 6:
        //         ct.fillStyle = '#9e0196';
        //         this.build_T(pos)
        //         break;
        // }
        ct.fillStyle = '#018324';
        this.build_test(pos)
    }

    draw(ct) {
        for (let i = 0; i < this.matrix.length; i++) {
            for (let j = 0; j < this.matrix[i].length; j++) {
                if (this.matrix[i][j] == 1) {
                    ct.beginPath();
                    // cxt.rect(this.x + (j * 10), this.y + (i * 10), 10, 10);
                    ct.roundRect(this.x + (j * this.size), this.y + (i * this.size), this.size - 1, this.size - 1, 3);
                    ct.fill()
                }
            }
        }
    }

    coll(objects) {
        for (let mi = 0; mi < this.matrix.length; mi++) {
            for (let mj = 0; mj < this.matrix[mi].length; mj++) {
                if (this.matrix[mi][mj] == 1) {
                    let x = this.x + (mj * this.size)
                    let y = this.y + (mi * this.size)
                    for (let w = 0; w < objects.length; w++) {
                        for (let i = objects[w].x; i <= objects[w].x + objects[w].wid; i++) {
                            for (let j = objects[w].y; j <= objects[w].y + objects[w].hei; j++) {
                                if ((x + 1 == i && y == j)
                                    || (x + 1 + this.size - 2 == i && y + this.size - 2 == j)
                                    || (x + 1 == i && y + this.size - 2 == j)
                                    || (x + 1 + this.size - 2 == i && y == j)) {
                                    return true;
                                }
                            }
                        }
                    }
                }
            }
        }
        return false;
    }

    splitObj() {
        let res = []
        for (let i = 0; i < this.matrix.length; i++) {
            for (let j = 0; j < this.matrix[i].length; j++) {
                if (this.matrix[i][j] == 1) {
                    res.push(new Rect(this.x + (j * this.size), this.y + (i * this.size) - 1, this.size, this.size))
                }
            }
        }
        return res;
    }

}

class Rect {
    x;
    y;
    wid;
    hei;


    constructor(x, y, wid, hei) {
        this.x = x;
        this.y = y;
        this.wid = wid;
        this.hei = hei;
    }

    drawBarRect(ct) {
        ct.fillStyle = '#bfbfbf';
        ct.beginPath();
        // cxt.rect(this.x + (j * 10), this.y + (i * 10), 10, 10);
        ct.roundRect(this.x, this.y, this.wid - 1, this.hei - 1, 3);
        ct.fill()
    }

    coll(objects) {
        for (let w = 0; w < objects.length; w++) {
            for (let i = objects[w].x; i <= objects[w].x + objects[w].wid; i++) {
                for (let j = objects[w].y; j <= objects[w].y + objects[w].hei; j++) {
                    if ((this.x == i && this.y == j)
                        || (this.x + this.wid == i && this.y + this.hei == j)
                        || (this.x == i && this.y + this.hei == j)
                        || (this.x + this.wid == i && this.y == j)) {
                        return true;
                    }
                }
            }
        }
        return false;
    }

    collObj(objects) {
        for (let w = 0; w < objects.length; w++) {
            for (let i = objects[w].x; i <= objects[w].x + objects[w].wid; i++) {
                for (let j = objects[w].y; j <= objects[w].y + objects[w].hei; j++) {
                    if ((this.x == i && this.y == j)
                        || (this.x + this.wid == i && this.y + this.hei == j)
                        || (this.x == i && this.y + this.hei == j)
                        || (this.x + this.wid == i && this.y == j)) {
                        return objects[w];
                    }
                }
            }
        }
        return null;
    }

}