let board = document.querySelector(".board")
const startbtn = document.querySelector(".btn-start")
const restartbtn = document.querySelector(".btn-restart")
const modal = document.querySelector(".modal")
const startGame = document.querySelector(".start-game")
const endGame = document.querySelector(".end-game")

let highScoreElement = document.querySelector("#high-score")
let scoreElement = document.querySelector("#score")
let timeElement = document.querySelector("#time")

score = 0;
highScore = localStorage.getItem("highScore") || 0;
time = `00-00`
highScoreElement.innerText = highScore;


const blockHeight = 50;
const blockWidth = 50;

const rows = Math.floor(board.clientHeight / blockHeight)
const cols = Math.floor(board.clientWidth / blockWidth)


let intervalId = null
let timerIntervalId = null

let blocks = []
let food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }
let snake = [
    {
        x: 1, y: 3
    },
]

let direction = 'down';

// board me block bnane ka code

for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        let block = document.createElement("div");
        block.classList.add("block");
        board.appendChild(block)
        blocks[`${row}-${col}`] = block;
    }
}


// snake k movement ka code 

function render() {

    let head = null

    blocks[`${food.x}-${food.y}`].classList.add("food")

    if (direction === "left") {
        head = { x: snake[0].x, y: snake[0].y - 1 }
    }
    else if (direction === "right") {
        head = { x: snake[0].x, y: snake[0].y + 1 }
    }
    else if (direction === "down") {
        head = { x: snake[0].x + 1, y: snake[0].y }
    }
    else if (direction === "up") {
        head = { x: snake[0].x - 1, y: snake[0].y }
    }

    // if snake touches the boundary 
    
    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {

        modal.style.display = "flex";
        startGame.style.display = "none"
        endGame.style.display = "flex";

        clearInterval(intervalId)
        return;
    }

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill")
    })

    snake.unshift(head)
    snake.pop()


// food ka block

    if (head.x === food.x && head.y === food.y) {
        blocks[`${food.x}-${food.y}`].classList.remove("food")
        food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }
        blocks[`${food.x}-${food.y}`].classList.add("food")
        snake.unshift(head)

        score += 10;
        scoreElement.innerHTML = score

        if (score > highScore) {
            highScore = score;
            localStorage.setItem("highScore", highScore.toString())
        }

    }

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.add("fill")
    })
}

// start ka code

startbtn.addEventListener("click", function () {
    intervalId = setInterval(() => {
        render()
    }, 300);

    timerIntervalId = setInterval(() => {
        let [min, sec] = time.split("-").map(Number)

            if(sec === 59){
            min += 1;
            sec = 0;
        }else{
            sec += 1;
        }
        time = `${min}-${sec}`
        timeElement.innerText = time;
       
    },1000);

modal.style.display = "none"
})


//restart ka code 
restartbtn.addEventListener("click", restartGame)

function restartGame() {
    blocks[`${food.x}-${food.y}`].classList.remove("food")
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill")
    })

    score = 0;
    time = `00-00`

    scoreElement.innerText = score
    highScoreElement.innerText = highScore
    timeElement.innerText = time

    modal.style.display = "none";
    snake = [
        {
            x: 4, y: 13
        },
    ]
    food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }
    intervalId = setInterval(() => {
        render()
    }, 400);

}


// key press se direction

addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp") {
        direction = "up"
    }
    else if (event.key === "ArrowDown") {
        direction = "down"
    }
    else if (event.key === "ArrowRight") {
        direction = "right"
    }
    else if (event.key === "ArrowLeft") {
        direction = "left"
    }
})

