function checkGrade() {
    const subjects = ["HTML", "CSS", "JavaScript"];
    let total = 0;
    let userInput;

    for (let i = 0; i < subjects.length; i++) {
        while (true) {
            userInput = Number(prompt(`${subjects[i]} 점수를 입력하세요.`));
            if (Number.isNaN(userInput)) {
                alert("숫자 점수를 입력하세요");
            } else if (userInput === 0) {
                break;
            } else {
                break;
            }
        }

        if (userInput === 0) break;

        total += userInput;
    }

    if (userInput !== 0) {
        const avgScore = Math.floor(total / 3);
        let result;

        if (avgScore >= 60) result = "합격";
        else result = "불합격";

        alert(`
            ----- 📶 성적 결과표 -----
            총점: ${total}
            평균: ${avgScore}
            -----------------------
            결과: ${result}입니다! 
            `);
    }
}
