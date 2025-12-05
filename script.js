const cup = document.getElementById("cup");
const bean = document.getElementById("bean");
const scoreDisplay = document.getElementById("score");
const missesDisplay = document.getElementById("misses");
const gameOverText = document.getElementById("gameOver");
const restartBtn = document.getElementById("restartBtn");

const startScreen = document.getElementById("startScreen");
const playBtn = document.getElementById("playBtn");

let score = 0;
let misses = 0;
let speed = 2;
let gameRunning = false;  

const fallingImages = [
    "bean1.png",
    "bean2.png",
    "bean3.png",
    "bean4.png",
    "bean5.png"
];

// Random fallingImages
function setRandomBeanImage() {
    const index = Math.floor(Math.random() * fallingImages.length);
    bean.style.backgroundImage = `url('${fallingImages[index]}')`;
}

// Play Button
playBtn.addEventListener("click", () => {
    startScreen.style.display = "none";  
    gameRunning = true;
    resetBean();
    dropBean();
});

// Cup controller
document.addEventListener("keydown", event => {
    if (!gameRunning) return;

    // Touch controls (mobile)
let touchStartX = 0;

document.addEventListener("touchstart", (e) => {
    if (!gameRunning) return;
    touchStartX = e.touches[0].clientX; // where the finger started touching
});

document.addEventListener("touchmove", (e) => {
    if (!gameRunning) return;

    const touchX = e.touches[0].clientX; // current finger position
    const moveX = touchX - touchStartX;   // how far finger moved

    let cupLeft = parseInt(getComputedStyle(cup).left);

    // Move cup by drag distance
    cup.style.left = (cupLeft + moveX) + "px";

    // Update starting point so movement is smooth
    touchStartX = touchX;

    // Limit movement so cup stays inside the game area
    if (parseInt(cup.style.left) < 0) {
        cup.style.left = "0px";
    }
    if (parseInt(cup.style.left) > 300) { 
        cup.style.left = "300px";
    }
});

    let cupLeft = parseInt(getComputedStyle(cup).left);

    if (event.key === "ArrowLeft" && cupLeft > 0) {
        cup.style.left = (cupLeft - 20) + "px";
    }

    if (event.key === "ArrowRight" && cupLeft < 300) {
        cup.style.left = (cupLeft + 20) + "px";
    }
});

// DropBean
function dropBean() {
    if (!gameRunning) return;

    const beanTop = parseInt(getComputedStyle(bean).top);
    const beanLeft = parseInt(getComputedStyle(bean).left);
    const cupLeft = parseInt(getComputedStyle(cup).left);

    bean.style.top = (beanTop + speed) + "px";

  
    if (beanTop > 465) {
        const caught = beanLeft > cupLeft - 10 && beanLeft < cupLeft + 60;
        

        if (caught) {
            score++;
            scoreDisplay.textContent = score;
            speed += 0.2;
        } else {
            misses++;
            missesDisplay.textContent = misses;

            if (misses >= 5) {
                gameRunning = false;
                gameOverText.style.display = "block";
                restartBtn.style.display = "block";
                alert(`Catch the pastries, not feelings`);
                return;
            }
        }

        resetBean();
    }

    requestAnimationFrame(dropBean);
}

// To reset drop bean
function resetBean() {
    bean.style.top = "-40px";
    bean.style.left = Math.floor(Math.random() * 280) + "px";
    setRandomBeanImage();
}

// Restart the game
restartBtn.addEventListener("click", () => {
    score = 0;
    misses = 0;
    speed = 2;
    gameRunning = true;

    scoreDisplay.textContent = score;
    missesDisplay.textContent = misses;
    gameOverText.style.display = "none";
    restartBtn.style.display = "none";

    cup.style.left = "120px";

    resetBean();
    dropBean();
});
