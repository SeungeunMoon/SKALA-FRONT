function showMyBag() {
    const myBag = [
        { name: "✈️ 여권", count: 1 },
        { name: "📱 스마트폰", count: 1 },
        { name: "📚 교재", count: 3 },
        { name: "💳 카드", count: 2 },
    ];

    let result = `🎒 가방 속 물품 목록 \n ----------------- \n`;

    for (const element of myBag) {
        result += `${element.name}: ${element.count}개\n`;
    }

    result += `총 물품 종류 ${myBag.length}가지`;

    alert(result);
}
