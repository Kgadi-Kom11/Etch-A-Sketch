const container = document.querySelector("#container");
const size = document.querySelector(".sizes");
const reset = document.querySelector(".reset");

function createSquares(width, height) {
    container.textContent = ""; //Clears the container
    for (let i = 0; i < width * height; i++) {
        let square = document.createElement("div");
        square.classList.add("hover");

        square.style.width = width;
        square.style.height = height;

        square.addEventListener("mouseover", () => {
            square.style.backgroundColor = "black"
        })
        container.appendChild(square)
    }
}

reset.addEventListener("click", () => {
    const squares = document.querySelectorAll(".hover")
    squares.forEach((square) => {
        square.style.backgroundColor = "white";
    } )
    //createSquares(width, height)
} )

size.addEventListener("click", () => {
    let newWidth = prompt("Enter new width size:");
    let newHeight = prompt("Enter new height size:")
    if (newWidth > 1 && newHeight > 1 && newWidth <= 100 && newHeight <= 100) {
        createSquares(newWidth, newHeight)

    }else {
        console.log("Please enter a number between 0 and 100")
    }
})


//createSquares(10, 10)
    