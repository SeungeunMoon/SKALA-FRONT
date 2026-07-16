function startGame() {
    let computerNum = Math.floor(Math.random() * 50) + 1;
    let total = 0;

    while (true) {
        total++;
        let userGuess = Number(prompt("1부터 50사이의 숫자 중 무엇일까요?"));

        if (userGuess === 0) {
            alert("게임이 취소되었습니다.");
            break;
        }

        if (Number.isNaN(userGuess)) {
            alert("숫자를 입력하시오");
        } else if (userGuess > computerNum) {
            alert("DOWN!");
        } else if (userGuess < computerNum) {
            alert("UP!");
        } else if (userGuess == computerNum) {
            alert(`축하합니다! ${total}번만에 맞추셨습니다`);
            break;
        }
    }
}
