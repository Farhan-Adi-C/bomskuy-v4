// welcome section
let welcomeSection = document.getElementById("welcome");
let inputUsername = document.getElementById("username");
let inputLevel = document.getElementById("level");
let buttonPlay = document.getElementById("buttonPlay");
let buttonIntruction = document.getElementById("buttonIntruction");
let buttonCloseIntruction = document.getElementById("closeIntruction");
let modalIntruction = document.getElementById("modalIntruction");
modalIntruction.style.display = "none"

buttonIntruction.addEventListener("click", () => {
    modalIntruction.style.display = "block";
})

buttonCloseIntruction.addEventListener("click", () => {
    modalIntruction.style.display = "none"
})


//gameover section 
let buttonSaveScore = document.getElementById("buttonSaveScore");
let buttonLeaderboard = document.getElementById("buttonLeaderboard");
let gameoverSection = document.getElementById("gameover");
let usernameSpan = document.getElementById("usernameSpan");
let timeSpan = document.getElementById("timeSpan");
let wallCrackSpan = document.getElementById("WallCrackSpan");
let tntSpan = document.getElementById("tntSpan");
let iceSpan = document.getElementById("iceSpan");


// leaderboard Section
let leaderboardSection = document.getElementById("leaderboard");
let table = document.getElementById("table");
let buttonPlayAgain = document.getElementById("buttonPlayAgain");
let buttonReset = document.getElementById("buttonReset")


// canvas 
let canvas = document.getElementById("canvas")
let canvasWidth = 1000;
let canvasHeight = 600;
let blockSize = canvasHeight / 9;
canvas.width = canvasWidth;
canvas.height = canvasHeight;
canvas.style.backgroundColor = "rgb(41, 41, 41)";
canvas.style.display = "none";
let ctx = canvas.getContext("2d");


// data game 
let animationId;
let row = 9;
let col = 11;

let maps = [
    "XXXXXXXXXXX",
    "Xc        X",
    "X X X X X X",
    "X         X",
    "X X X X X X",
    "X         X",
    "X X X X X X",
    "X         X",
    "XXXXXXXXXXX"
];

// data user
let username;
let level;
let detik = 0;
let time = "00:00:00";
let interval;


// char 
let char;
let charWidth = blockSize - 10;
let charHeight = blockSize - 10
let charIsDamage = false;
let alpha = 0
let keys = {
    right: false,
    left: false,
    up: false,
    down: false
}
let charSpeed = 3;
let charHeart = 3;
let iceGet = 0;
let tntGet = 0;
let wallCrackGet = 0;
let heartItemGet = 0

// block 
let stones = [];
let walls = [];
let roads = [];
let dogs = [];
let dogIsMove = false;
let dogCount;
let heartItems = [];
let tntItems = [];
let iceItems = [];
let bombs = [];
let explosions = [];

// state Game 
let isStart = false;
let isGameOver = false;
let isLeaderboard = false;


// setup Image
let backgroundImage;
let bombImage;
let charDownImage;
let charLeftImage;
let charRightImage;
let charUpImage;
let dogDownImage;
let dogLeftImage;
let dogRightImage;
let dogUpImage;
let explosionImage;
let heartImage;
let heartItemImage;
let iceItemImage;
let logoWhiteImage;
let tntItemImage;
let wallCrackImage;
let wallImage;


buttonPlay.addEventListener("click", () => {
    if(!inputUsername.value || inputLevel.value == " "){
        alert("Username dan level wajib diisi");
    }else{

        isStart = true;
        username = inputUsername.value;
        level = inputLevel.value;
        
        game();
    }

})


window.onload = () => {
    loadImages();
    game()
}

function loadImages() {
    backgroundImage = new Image();
    backgroundImage.src = "./images/background.jpg";
    bombImage = new Image();
    bombImage.src = "./images/bomb.png";
    charDownImage = new Image();
    charDownImage.src = "./images/char_down.png";
    charLeftImage = new Image();
    charLeftImage.src = "./images/char_left.png";
    charRightImage = new Image();
    charRightImage.src = "./images/char_right.png";
    charUpImage = new Image();
    charUpImage.src = "./images/char_up.png";
    dogDownImage = new Image();
    dogDownImage.src = "./images/dog_down.png";
    dogLeftImage = new Image();
    dogLeftImage.src = "./images/dog_left.png";
    dogRightImage = new Image();
    dogRightImage.src = "./images/dog_right.png";
    dogUpImage = new Image();
    dogUpImage.src = "./images/dog_up.png";
    explosionImage = new Image();
    explosionImage.src = "./images/duar.jpg";
    heartImage = new Image();
    heartImage.src = "./images/heart_indicator.png";
    heartItemImage = new Image();
    heartItemImage.src = "./images/heart.png";
    iceItemImage = new Image();
    iceItemImage.src = "./images/ice.png";
    logoWhiteImage = new Image();
    logoWhiteImage.src = "./images/logo_white.png";
    tntItemImage = new Image()
    tntItemImage.src = "./images/tnt.png";
    wallCrackImage = new Image();
    wallCrackImage.src = "./images/wall_crack.png";
    wallImage = new Image();
    wallImage.src = "./images/wall.png";
}

function game() {
    if(isStart) {
        welcomeSection.style.display = "none";
        canvas.style.display = "inline-block";
        start()
    }
    if(isGameOver) {
        canvas.style.display = "none";
        gameoverSection.style.display = "block";
        gameover();
    }
    if(isLeaderboard) {
        leaderboard();
    }
}

function start() {

    stones = [];
    walls = [];
    roads = [];
    dogs = [];
    dogIsMove = false;
    if(level == "easy") dogCount = 1;
    if(level == "medium") dogCount = 2;
    if(level == "hard") dogCount = 3;
    heartItems = [];
    tntItems = [];
    iceItems = [];
    bombs = [];
    explosions = [];

    charSpeed = 3;
    charHeart = 3;
    iceGet = 0;
    tntGet = 0;
    wallCrackGet = 0;
    heartItemGet = 0;
    isGameOver = false;

     detik = 0;
     time = "00:00:00";

    loadGame();
    getTime()
    update();

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("keyup", handleKeyUp);
}



function loadGame() {
    for (let i = 0; i < row; i++) {
        for (let j = 0; j < col; j++) {
            let rowMap = maps[i];
            let item = rowMap[j];

            if (item == "X") {
                stones.push(new Block("null", blockSize * j, blockSize * i, blockSize, blockSize));
            }
            if (item == " ") {
                roads.push(new Block("null", blockSize * j, blockSize * i, blockSize, blockSize));
            }
            if (item == "c") {
                char = new Block(charDownImage, blockSize * j + 5, blockSize * i + 5, charWidth, charHeight);
            }
        }
    }

    for (let i = 0; i < 100; i++) {
        if (walls.length >= 10) {
            break;
        }
        let random = Math.floor(Math.random() * (roads.length - 5) + 5)
        let potentialWall = roads[random];
        let checkWall = walls.includes(potentialWall);
        if (!checkWall) {
            walls.push(potentialWall);
        }

    }

    for (let i = 0; i < 100; i++) {
        let random = Math.floor(Math.random() * (roads.length - 5) + 5);
        let potentialDog = roads[random];
        let checkWall = walls.includes(potentialDog);

        let dog = new Block(dogDownImage, potentialDog.x + 3, potentialDog.y + 3, blockSize - 6, blockSize - 6);
        let checkDog = dogs.includes(dog);

        if (!checkDog && !checkWall && dogs.length < dogCount) {
            dogs.push(dog);
        }

    }
    setTimeout(() => {
        dogIsMove = true;
    }, 3000);

    for (let dog of dogs) {
        dog.randomDirectionDog();
    }
}

function update() {
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    drawMap();

    move();
    draw();
    animationId = requestAnimationFrame(update);

    if(charHeart <=0 || tntGet == 3 && iceGet == 3 && wallCrackGet == 10) {
        clearInterval(interval);
        isStart = false;
        isGameOver = true;
        game();
        cancelAnimationFrame(animationId);
        return;
    }
}



function drawMap() {
    ctx.drawImage(backgroundImage, 0, 0, blockSize * 11, blockSize * 9);
    ctx.drawImage(logoWhiteImage, blockSize * 11 + 40, 30, 170, 25);
    ctx.font = "25px arial";
    ctx.fillStyle = "white";
    ctx.fillText(`Player : ${username}`, blockSize * 11 + 40, blockSize * 1 + 50);
    ctx.fillText(`Time : ${time}`, blockSize * 11 + 40, blockSize * 2 + 20);

    for (let i = 0; i < 3; i++) {
        if (i < charHeart) {
            ctx.drawImage(heartImage, 0, 0, 36, 30, blockSize * 11 + 50 + (40 * i), blockSize * 2 + 50, 36, 30)
        } else {
            ctx.drawImage(heartImage, 72, 0, 36, 30, blockSize * 11 + 50 + (40 * i), blockSize * 2 + 50, 36, 30)

        }
    }

    ctx.font = "30px arial"
    ctx.drawImage(wallCrackImage, blockSize * 11 + 40, blockSize * 4, 50, 50);
    ctx.fillText(` = ${wallCrackGet}`, blockSize * 12 + 50, blockSize * 4 + 30);

    ctx.drawImage(tntItemImage, blockSize * 11 + 40, blockSize * 5 + 20, 50, 50);
    ctx.fillText(` = ${tntGet}`, blockSize * 12 + 50, blockSize * 5 + 50);

    ctx.drawImage(iceItemImage, blockSize * 11 + 40, blockSize * 6 + 40, 50, 50);
    ctx.fillText(` = ${iceGet}`, blockSize * 12 + 50, blockSize * 6 + 70);


}

function draw() {
    alpha++;

    let charHitBox = {
        x: char.x + 3,
        y: char.y + 3,
        width: char.width - 6,
        height: char.height - 6
    };


    for (let i = walls.length - 1; i >= 0; i--) {
        let wall = walls[i];
        ctx.drawImage(wallImage, wall.x, wall.y, wall.width, wall.height);

        for (let explosion of explosions) {
            let expHitBox = {
                x: explosion.x + 3,
                y: explosion.y + 3,
                width: explosion.width - 6,
                height: explosion.height - 6
            };
            if (collision(expHitBox, wall)) {

                for (let j = 0; j < 100; j++) {

                    let random = Math.floor(Math.random() * 3);
                    if (random == 0 && heartItemGet < 1) {
                        heartItems.push(new Block(heartItemImage, wall.x, wall.y, blockSize, blockSize));
                        break;
                    }
                    if (random == 1 && tntItems.length + tntGet < 3) {
                        tntItems.push(new Block(tntItemImage, wall.x, wall.y, blockSize, blockSize));
                        break;
                    }
                    if (random == 2 && iceItems.length + iceGet < 3) {
                        iceItems.push(new Block(iceItemImage, wall.x, wall.y, blockSize, blockSize));
                        break;
                    }
                }

                walls.splice(i, 1);
                wallCrackGet++;
            }
        }
    }


    for (let i = heartItems.length - 1; i >= 0; i--) {
        let heartItem = heartItems[i];
        ctx.drawImage(heartItem.image, heartItem.x, heartItem.y, heartItem.width, heartItem.height);

        if (collision(charHitBox, heartItem)) {
            charHeart--;
            heartItemGet++;
            heartItems.splice(i, 1);
        }
    }

    for (let i = tntItems.length - 1; i >= 0; i--) {
        let tnt = tntItems[i];
        ctx.drawImage(tnt.image, tnt.x, tnt.y, tnt.width, tnt.height);
        if (collision(charHitBox, tnt)) {
            tntItems.splice(i, 1);
            tntGet++;
        }
    }

    for (let i = iceItems.length - 1; i >= 0; i--) {
        let ice = iceItems[i];
        ctx.drawImage(ice.image, ice.x, ice.y, ice.width, ice.height);
        if (collision(charHitBox, ice)) {
            iceItems.splice(i, 1);
            iceGet++;
        }
    }


    for (let explosion of explosions) {
        ctx.drawImage(explosion.image, explosion.x, explosion.y, explosion.width, explosion.height);
    }

    for (let bomb of bombs) {
        ctx.drawImage(bomb.image, bomb.x, bomb.y, bomb.width, bomb.height)
    }

    for (let dog of dogs) {
        ctx.drawImage(dog.image, dog.x, dog.y, dog.width, dog.height)
    }

    if (alpha % 6 == 0 && charIsDamage) {
        ctx.globalAlpha = .3;
    }
    ctx.drawImage(char.image, char.x, char.y, char.width, char.height);

    ctx.globalAlpha = 1;


}


function move() {
    char.x += char.velocityX;
    char.y += char.velocityY;

    let charHitBox = {
        x: char.x + 3,
        y: char.y + 3,
        width: char.width - 6,
        height: char.height - 6
    };

    for (let dog of dogs) {
        if (dogIsMove) {
            dog.x += dog.velocityX;
            dog.y += dog.velocityY;
        }


        if (collision(dog, charHitBox) && !charIsDamage) {
            charHeart--;
            charIsDamage = true;
            setTimeout(() => {
                charIsDamage = false;
            }, 3000);
        }
    }

    for (let stone of stones) {
        if (collision(stone, charHitBox)) {

            char.stop();
        }

        for (let dog of dogs) {
            if (collision(dog, stone)) {
                dog.dogStop();
            }
        }
    }

    for (let wall of walls) {
        if (collision(charHitBox, wall)) {

            char.stop();
        }

        for (let dog of dogs) {
            if (collision(dog, wall)) {
                dog.dogStop();
            }
        }
    }

    for (let explosion of explosions) {
        if (collision(charHitBox, explosion) && !charIsDamage) {
            charIsDamage = true;
            charHeart--;
            setTimeout(() => {
                charIsDamage = false;
            }, 3000);
        }
    }


    if (keys.up) {
        char.velocityX = 0;
        char.velocityY = -charSpeed;
        char.image = charUpImage;
    }
    if (keys.down) {
        char.velocityX = 0;
        char.velocityY = charSpeed;
        char.image = charDownImage;
    }
    if (keys.right) {
        char.velocityX = charSpeed;
        char.velocityY = 0;
        char.image = charRightImage;
    }
    if (keys.left) {
        char.velocityX = -charSpeed;
        char.velocityY = 0;
        char.image = charLeftImage;
    }
}


function handleKeyDown(e) {
    if (e.code == "KeyW" || e.code == "ArrowUp") {
        keys.up = true;
        keys.down = false;
        keys.left = false;
        keys.right = false;
    }
    if (e.code == "KeyS" || e.code == "ArrowDown") {
        keys.down = true;
        keys.up = false;
        keys.left = false;
        keys.right = false;
    }
    if (e.code == "KeyD" || e.code == "ArrowRight") {
        keys.right = true;
        keys.up = false;
        keys.down = false;
        keys.left = false;
    }
    if (e.code == "KeyA" || e.code == "ArrowLeft") {
        keys.left = true;
        keys.up = false;
        keys.down = false;
        keys.right = false;
    }

    if (e.code == "Space") {
        if (bombs.length < 1) {
            let xBomb = Math.round(char.x / blockSize) * blockSize;
            let yBomb = Math.round(char.y / blockSize) * blockSize;
            bombs.push(new Block(bombImage, xBomb, yBomb, blockSize, blockSize));
            setTimeout(() => {
                let explosionUp = new Block(explosionImage, xBomb, yBomb - blockSize, blockSize, blockSize);
                let explosionDown = new Block(explosionImage, xBomb, yBomb + blockSize, blockSize, blockSize);
                let explosionRight = new Block(explosionImage, xBomb + blockSize, yBomb, blockSize, blockSize);
                let explosionLeft = new Block(explosionImage, xBomb - blockSize, yBomb, blockSize, blockSize);
                let explosionCenter = new Block(explosionImage, xBomb, yBomb, blockSize, blockSize);
                let potentialExplosion = [explosionUp, explosionDown, explosionRight, explosionLeft, explosionCenter];
                potentialExplosion.forEach(exp => {
                    let expHitBox = {
                        x: exp.x + 3,
                        y: exp.y + 3,
                        width: exp.width - 6,
                        height: exp.height - 6
                    };

                    let checkExplotion = stones.some((stone) => collision(stone, expHitBox));
                    if (!checkExplotion) explosions.push(exp);
                });

                setTimeout(() => {
                    explosions = [];
                }, 500);
                bombs = [];
            }, 1000);
        }
    }
}

function handleKeyUp(e) {
    if (e.code == "KeyW" || e.code == "ArrowUp") {
        keys.up = false;
        char.velocityX = 0;
        char.velocityY = 0;
    }
    if (e.code == "KeyS" || e.code == "ArrowDown") {
        keys.down = false;
        char.velocityX = 0;
        char.velocityY = 0;
    }
    if (e.code == "KeyD" || e.code == "ArrowRight") {
        keys.right = false;
        char.velocityX = 0;
        char.velocityY = 0;
    }
    if (e.code == "KeyA" || e.code == "ArrowLeft") {
        keys.left = false;
        char.velocityX = 0;
        char.velocityY = 0;
    }
}

function collision(a, b) {
    return a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y;
}

function getTime() {
   interval = setInterval(() => {
        detik++;

        let h = Math.floor(detik / 3600);
        let m = Math.floor(detik % 3600 / 60);
        let s = Math.floor(detik % 60);  

         time = String(h).padStart(2, "0") + ":" +
                    String(m).padStart(2, "0") + ":" + 
                    String(s).padStart(2, "0");
    }, 1000);

}

function gameover() {
    usernameSpan.innerHTML = username;
    timeSpan.innerHTML = time;
    wallCrackSpan.innerHTML = wallCrackGet;
    tntSpan.innerHTML = tntGet;
    iceSpan.innerHTML = iceGet;

    buttonSaveScore.addEventListener("click", () => {
        let prevData = JSON.parse(localStorage.getItem("leaderboard")) ?? [];
        let data = {
            username: username,
            time: time,
            wallCrackGet: wallCrackGet,
            tntGet: tntGet,
            iceGet: iceGet
        };

        prevData.push(data);
        
        localStorage.setItem("leaderboard", JSON.stringify(prevData));

        alert("berhasil menyimpan data")
    })

    buttonLeaderboard.addEventListener("click", () => {
        isLeaderboard = true;
        isGameOver = false;
        gameoverSection.style.display = "none";
        leaderboardSection.style.display = "block";
        game();
    })
}

function leaderboard() {
    table.innerHTML = `
    <tr>
                <td>Player Name</td>
                <td>Time</td>
                <td><img src="./images/wall_crack.png" alt=""></td>
                <td><img src="./images/tnt.png" alt=""></td>
                <td><img src="./images/ice.png" alt=""></td>
            </tr>
    `;

    let data = JSON.parse(localStorage.getItem("leaderboard")) ?? [];
    data.forEach((item) => {
        table.innerHTML += `
            <tr>
                <td>${item.username}</td>
                <td>${item.time}</td>
                <td>${item.wallCrackGet}</td>
                <td>${item.tntGet}</td>
                <td>${item.iceGet}</td>
            </tr>
        `
    })

    buttonReset.addEventListener("click", () => {
        localStorage.removeItem("leaderboard");
    alert("berhasil reset data")

         table.innerHTML = `
    <tr>
                <td>Player Name</td>
                <td>Time</td>
                <td><img src="./images/wall_crack.png" alt=""></td>
                <td><img src="./images/tnt.png" alt=""></td>
                <td><img src="./images/ice.png" alt=""></td>
            </tr>
    `;

    })

    buttonPlayAgain.addEventListener("click", () => {
        isLeaderboard = false;
        isStart = false;
        leaderboardSection.style.display = "none";
        welcomeSection.style.display = "grid";
        inputUsername.value = "";
        inputLevel.value = " "
    })
}

class Block {
    constructor(image, x, y, width, height) {
        this.image = image;
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.direction = "R";
        this.velocityX = 0;
        this.velocityY = 0;
    }

    stop() {
        this.x -= this.velocityX;
        this.y -= this.velocityY;
        this.velocityX = 0;
        this.velocityY = 0;
    }

    randomDirectionDog() {
        let random = Math.floor(Math.random() * 4);
        if (random == 0) {
            this.velocityX = 0;
            this.velocityY = -2;
        }
        if (random == 1) {
            this.velocityX = 0;
            this.velocityY = 2;
        }
        if (random == 2) {
            this.velocityX = 2;
            this.velocityY = 0;
        }
        if (random == 3) {
            this.velocityX = -2;
            this.velocityY = 0;
        }
    }

    dogStop() {
        this.x -= this.velocityX;
        this.y -= this.velocityY;
        this.velocityX = 0;
        this.velocityY = 0;

        this.randomDirectionDog();

    }
}
