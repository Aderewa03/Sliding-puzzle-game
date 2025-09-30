const rows = 3;
const columns = 3;

let currTile;
let otherTile;

let turns = 0;
const maxTurns = 15; //MAX NUMBER OF TURNS

const imgOrder = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

window.onload = function() {
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < columns; c++) {
            const tile = document.createElement("img");
            tile.id = r.toString() + "-" + c.toString();
            tile.src = "Images/" + imgOrder.shift() + ".jpg";

            // DRAG FUNCTIONALITY
            tile.addEventListener("dragstart", dragStart);
            tile.addEventListener("dragover", dragOver); // drag an image
            tile.addEventListener("dragenter", dragEnter);
            tile.addEventListener("dragleave", dragLeave);
            tile.addEventListener("drop", dragDrop);
            tile.addEventListener("dragend", dragEnd);

            document.getElementById("board").append(tile);
        }
    }
};

function dragStart() {
    currTile = this;
}

function dragOver(e) {
    e.preventDefault();
}

function dragEnter(e) {
    e.preventDefault();
}

function dragLeave() {}

function dragDrop() {
    otherTile = this;
}

function dragEnd() {

    // Stop swapping if max turns is reached
    if (turns >= maxTurns) {
        document.getElementById("message").innerText = " Out of turns!";
        return;
    }

    const currCoords = currTile.id.split("-");
    const r  = parseInt(currCoords[0]);
    const c  = parseInt(currCoords[1]);

    const otherCoords = otherTile.id.split("-");
    const r2 = parseInt(otherCoords[0]);
    const c2 = parseInt(otherCoords[1]);

    const moveLeft  = r === r2 && c2 === c - 1;
    const moveRight = r === r2 && c2 === c + 1;
    const moveUp    = c === c2 && r2 === r - 1;
    const moveDown  = c === c2 && r2 === r + 1;

    const isAdjacent = moveLeft || moveRight || moveUp || moveDown;

    if (isAdjacent) {
        const currImg  = currTile.src;
        const otherImg = otherTile.src;

        currTile.src = otherImg;
        otherTile.src = currImg;

        turns += 1;
        document.getElementById("turns").innerText = turns;

        // Check if the puzzle is solved after every valid swap
        if (checkSolved()) {
            document.getElementById("message").innerText = "Yay!!!!, Puzzle Complete!";
        }
        else if (turns === maxTurns) {
            document.getElementById("message").innerText = "Oops!, Out of turns!";
        }
    }
}

// Function to check if all tiles are in correct order
function checkSolved() {
    const tiles = document.querySelectorAll("#board img");
    for (let i = 0; i < tiles.length; i++) {
        const srcNum = tiles[i].src.split("/").pop().split(".")[0];
        if (srcNum !== String(i + 1)) {
            return false;
        }
    }
    return true;
}
