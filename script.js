const players = document.querySelector(".players");
const message = document.querySelector(".message");
const player = document.querySelector(".player");
const continerStartGame = document.querySelector(".continer-message");
const winers = document.querySelector(".winers"); 
const resetBtn = document.querySelector(".reset");
const startBtn = document.querySelector(".btn-start");
const items = document.querySelectorAll(".items");
let circle = Number(localStorage.getItem("circleWin")) || 0;
let xmark = Number(localStorage.getItem("xmarkWin")) || 0;
winers.innerHTML = `${xmark} - ${circle}`;
let a = true;
let cube = 9;
let itemClass;
let cubeItem = [
    ["1", "2", "3"],
    ["4", "5", "6"],
    ["7", "8", "9"]
];
const startGame = () => {
    continerStartGame.style.display = 'none';
}
const setItems = (item, row, column) => {
    item.classList.remove("clicked");
    cube--;
    a ? item.classList.add("fa-regular", "fa-circle") :
        item.classList.add("fa-fa-sharp", "fa-solid", "fa-xmark");
    players.style.justifyContent = a ? "start" : "end"
    players.innerHTML = `<i class="plaeying ${a ? "fa-fa-sharp fa-solid fa-xmark" : "fa-regular fa-circle"}"></i>`;
    itemClass = item.classList.contains("fa-circle") ?
        "fa-circle" : "fa-xmark";
    cubeItem[row][column] = itemClass;
}
const resetGame = () => {
       cubeItem = [
            ["1", "2", "3"],
            ["4", "5", "6"],
            ["7", "8", "9"]
        ];
    items.forEach(el => {
        el.classList.remove("fa-regular", "fa-circle", "fa-fa-sharp", "fa-solid", "fa-xmark");
        el.classList.add("clicked");
    });
    players.style.justifyContent = "center";
    players.innerHTML = `<i class="fa-solid fa-user player player-1"></i>`;
    player.classList.remove("plaeying");
    cube = 9;
    a = true
}
const checkItems = (item, row, column) => {
    a = !a;
    if (item.classList.contains("clicked")) {
        setItems(item, row, column);
    }
    if (cube == 0) {
        resetGame();
    }
    if (cubeItem[0][0] === cubeItem[0][1] && cubeItem[0][1] === cubeItem[0][2] ||
        cubeItem[1][0] === cubeItem[1][1] && cubeItem[1][1] === cubeItem[1][2] ||
        cubeItem[2][0] === cubeItem[2][1] && cubeItem[2][1] === cubeItem[2][2] ||
        cubeItem[0][0] === cubeItem[1][0] && cubeItem[1][0] === cubeItem[2][0] ||
        cubeItem[0][1] === cubeItem[1][1] && cubeItem[1][1] === cubeItem[2][1] ||
        cubeItem[0][2] === cubeItem[1][2] && cubeItem[1][2] === cubeItem[2][2] ||
        cubeItem[0][0] === cubeItem[1][1] && cubeItem[1][1] === cubeItem[2][2] ||
        cubeItem[0][2] === cubeItem[1][1] && cubeItem[1][1] === cubeItem[2][0]) {
        players.style.justifyContent === "start" ? circle++ : xmark++;
        continerStartGame.style.display = 'flex';
        message.innerHTML = `<i class=" ${players.style.justifyContent !== "start" ?
            "fa-fa-sharp fa-solid fa-xmark" :
            "fa-regular fa-circle"}"></i> is the winner
        <div>
        <i class="fa-fa-sharp fa-solid fa-xmark"></i>
        ${xmark} - ${circle}
        <i class="fa-regular fa-circle"></i>
      </div>
        `;
        startBtn.innerHTML='Play again';
        localStorage.setItem("circleWin", circle);
        localStorage.setItem("xmarkWin", xmark);
        winers.innerHTML = `${xmark} - ${circle}`;

     
        resetGame();
    }
};
resetBtn.addEventListener("click", () => {
    resetGame();
    xmark = 0;
    circle = 0;
    localStorage.setItem("circleWin", circle);
    localStorage.setItem("xmarkWin", xmark);
    winers.innerHTML = `${xmark} - ${circle}`;
});