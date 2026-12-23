
let score = 0;

// 記錄遊戲狀態
let won = false;
let gameOver = false;
let goal = 2048;

// 建立空棋盤
function createStartBoard() {
    return [
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0]
    ];
}


// 目前的棋盤
let board = createStartBoard();


// 顯示棋盤
function renderBoard() {
    const cells = document.querySelectorAll(".cell");

    for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {

            let index = r * 4 + c;
            let value = board[r][c];

            cells[index].textContent =
                value === 0 ? "" : value;

            cells[index].className = "cell";

            if (value !== 0) {
                cells[index].classList.add("tile-" + value);
            }
        }
    }

    document.querySelector("#scoreValue").textContent = score;
}


// 隨機產生新方塊
function addRandomTile() {
    let emptyCells = [];

    for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
            if (board[r][c] === 0) {
                emptyCells.push({ r: r, c: c });
            }
        }
    }

    if (emptyCells.length === 0) {
        return;
    }

    let randomIndex = Math.floor(Math.random() * emptyCells.length);
    let randomCell = emptyCells[randomIndex];
    let randomValue = Math.random() < 0.9 ? 2 : 4;

    board[randomCell.r][randomCell.c] = randomValue;

    renderBoard();
}


// 判斷是否有空格
function hasEmptyCell() {

    for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {

            if (board[r][c] === 0) {
                return true;
            }
        }
    }

    return false;
}


// 判斷是否還能合併
function canMerge() {

    for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {

            // 檢查右邊
            if (c < 3 && board[r][c] === board[r][c + 1]) {
                return true;
            }

            // 檢查下方
            if (r < 3 && board[r][c] === board[r + 1][c]) {
                return true;
            }
        }
    }

    return false;
}


// 判斷遊戲是否結束
function checkGameOver() {

    if (!hasEmptyCell() && !canMerge()) {
        gameOver = true;

        document.querySelector("#message").textContent = "遊戲結束！按重新開始再玩一次。";
    }
}


// 判斷是否勝利
function checkWin() {

    if (!won) {

        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 4; c++) {

                if (board[r][c] >= goal) {
                    won = true;

                    document.querySelector("#message").textContent =
                        "恭喜你！成功達成 " + goal + "！🏆";

                    return;
                }
            }
        }
    }
}


// 移動方塊
function move(direction) {

    // 遊戲結束後不能移動
    if (gameOver) {
        return;
    }

    let oldBoard = JSON.stringify(board);

    for (let i = 0; i < 4; i++) {

        let line = [];

        // 讀取要移動的那一列或那一行
        for (let j = 0; j < 4; j++) {

            let r;
            let c;

            if (direction === "left") {
                r = i;
                c = j;
            } else if (direction === "right") {
                r = i;
                c = 3 - j;
            } else if (direction === "up") {
                r = j;
                c = i;
            } else if (direction === "down") {
                r = 3 - j;
                c = i;
            }

            line.push(board[r][c]);
        }

        // 移除空格
        let newLine = line.filter(value => value !== 0);

        // 合併相同數字
        let mergedLine = [];

        for (let j = 0; j < newLine.length; j++) {

            if (j + 1 < newLine.length && newLine[j] === newLine[j + 1]) {
                let mergedValue = newLine[j] * 2;

                mergedLine.push(mergedValue);

                score += mergedValue;

                // 跳過已經合併的下一個數字
                j++;

            } else {
                mergedLine.push(newLine[j]);
            }
        }

        // 補回空格
        while (mergedLine.length < 4) {
            mergedLine.push(0);
        }

        // 把結果放回棋盤
        for (let j = 0; j < 4; j++) {

            let r;
            let c;

            if (direction === "left") {
                r = i;
                c = j;
            } else if (direction === "right") {
                r = i;
                c = 3 - j;
            } else if (direction === "up") {
                r = j;
                c = i;
            } else if (direction === "down") {
                r = 3 - j;
                c = i;
            }

            board[r][c] = mergedLine[j];
        }
    }

    let newBoard = JSON.stringify(board);

    // 只有棋盤真的改變才產生新方塊
    if (oldBoard !== newBoard) {

        addRandomTile();

        // 檢查勝利
        checkWin();

        // 檢查遊戲結束
        checkGameOver();
    }

    renderBoard();
}


// 偵測鍵盤
document.addEventListener("keydown", function(event) {

    if (event.key === "ArrowLeft") {
        event.preventDefault();
        move("left");
    } else if (event.key === "ArrowRight") {
        event.preventDefault();
        move("right");
    } else if (event.key === "ArrowUp") {
        event.preventDefault();
        move("up");
    } else if (event.key === "ArrowDown") {
        event.preventDefault();
        move("down");
    }

});


// 重新開始遊戲
function restartGame() {

    score = 0;
    won = false;
    gameOver = false;

    board = createStartBoard();

    document.querySelector("#message").textContent = "";

    renderBoard();

    // 開始時產生兩個方塊
    addRandomTile();
    addRandomTile();
}


// 重新開始按鈕
document.querySelector("#restart").addEventListener("click", restartGame);

//改變目標
for (let i = 32; i <= 4096; i *= 2) {
    document.getElementById("goal-" + i).addEventListener("click", function() {
        goal = i;
        document.querySelector("#goalValue").textContent = i;
        console.log(goal);
        restartGame();
    });
}
document.getElementById("goal-custom").addEventListener("click", function() {
    let customGoal = parseInt(prompt("請輸入自訂目標（2的次方）："), 10);
    if (customGoal && Number.isInteger(Math.log2(customGoal))) {
        goal = customGoal;
        document.querySelector("#goalValue").textContent = goal;
        restartGame();
    }
});

//背景顏色改變
for (let i = 1; i <= 8; i++) {
    document.getElementById("b" + i.toString()).addEventListener("click", function() {
        if (i === 1) {
            document.body.style.backgroundColor = "red";
        } else if (i === 2) {
            document.body.style.backgroundColor = "blue";
        } else if (i === 3) {
            document.body.style.backgroundColor = "green";
        } else if (i === 4) {
            document.body.style.backgroundColor = "yellow";
        } else if (i === 5) {
            document.body.style.backgroundColor = "purple";
        } else if (i === 6) {
            document.body.style.backgroundColor = "orange";
        } else if (i === 7) {
            document.body.style.backgroundColor = "pink";
        }else if (i === 8) {
            document.body.style.backgroundColor = "#faf8ef";
        }
    });
}


// 遊戲初始化
renderBoard();
addRandomTile();
addRandomTile();