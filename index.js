let gridContainer = document.querySelector(".gridContainer");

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

buildGrid(50);
