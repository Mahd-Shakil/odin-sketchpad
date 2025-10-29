let gridContainer = document.querySelector(".gridContainer");

buildGrid(50);
fillPixels();

function newGrid(){
    let pixels = 0;

    while(true){
        pixels = prompt("Choose grid size between 10 and 100");
        if (pixels >= 10 && pixels <= 100) {
            break;
        } else {
            alert("Invalid Input");
        }
    }

    let gridRows = document.querySelectorAll(".gridRows");

    gridRows.forEach(pixel => {
        pixel.remove();
    })

    buildGrid(pixels);
    fillPixels();
}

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
