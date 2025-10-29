let gridContainer = document.querySelector(".gridContainer");

buildGrid(50);
fillPixels();

function buildGrid(size) {

    for (let i = 0; i < size; i++){
        let gridRow = document.createElement("div");
        gridRow.classList.add("gridRows");
        gridContainer.appendChild(gridRow);

        for (let j = 0; j < size; j++){
            let gridBox = document.createElement("div");
            gridBox.classList.add("gridBoxes");
            gridRow.appendChild(gridBox);
        }
    }

}

function fillPixels() {
    let gridPixels = document.querySelectorAll(".gridBoxes");

    gridPixels.forEach(pixel => {
        pixel.addEventListener("mouseenter", () => {
            pixel.style.backgroundColor = "black";
        })
    })
}
