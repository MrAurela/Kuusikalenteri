
import { PUZZLES, CURRENT_DATE } from "./config/config.js";

function OpenPuzzle(year, day) {
    window.location.href = "./puzzle.html?year="+year+"&day="+day;
}

function BoxOnClick(year, day) {
    if (day === state.substring(1)) {
        OpenPuzzle(year, day);
    } else {
        const note = BoxHasNote(year, day);
        SetStateById(day, note);
    }
}

function SetStateByString(strState) {
    state = strState;
    const calendar = document.getElementById("calendar");
    const src = `./images/${state}.webp`;

    if (imageCache[src] && imageCache[src].complete) {
        // Switch instantly if alreaydy in cache:
        calendar.style.backgroundImage = `url(${src})`;
    } else {
        // Otherwise load image into cache before displaying it:
        const img = imageCache[src] || new Image();
        imageCache[src] = img;
        img.src = src;

        // Only switch to new image after it has loaded (and if still correct state)
        img.onload = () => {
            if (state === strState) calendar.style.backgroundImage = `url(${src})`;
        };
    }

}

function SetStateById(id, note=true) {
    if (id >= 1 && id <= 24) {
        // Build the image name:
        // - letter n (=with Note) / e (=empty)
        // - number 1-24 matching the box
        var strState = (note ? "n" : "e") + id.toString();
        SetStateByString(strState);
    } else {
        // Default state image:
       SetStateByString("kuusikalenteri");
    }
}

function BoxHasNote(year, day) {
    /* Has note: if the puzzle is active (unlocked but unsolved)
     * Empty: if the puzzle is inactive (solved or not yet unlocked)
     * TODO: handling for solved puzzles
    */
    const boxDate = new Date(year, 11, day, 6, 0, 0);
    return boxDate <= CURRENT_DATE;
}

// Set how the boxes are displayed:
var state = "";
const imageCache = {};
SetStateById(0);

var year = CURRENT_DATE.getFullYear();
// TODO: Implement year selection

// Set onClick handling to each box
for (let i=1; i<=24; i++) {
    let buttonId = "button" + i.toString();
    document.getElementById(buttonId).onclick = function() { BoxOnClick(year, i.toString()); }
}

