const API_KEY = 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

let leaderboard = JSON.parse(localStorage.getItem("rizzBoard")) || [];

updateBoard();

async function roastRizz() {
    const rizz = document.getElementById("rizzInput").value;
    const resultBox = document.getElementById("roastResult");

    if (!rizz.trim()) {
        resultBox.innerText = "Sisesta kõigepealt rizz! 💀";
        return;
    }

    resultBox.innerText = "AI mõtleb...";

    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + API_KEY
            },
            body: JSON.stringify({
                model: "gpt-4.1-mini",
                messages: [
                    { role: "system", content: "You brutally roast bad pickup lines in a funny TikTok style." },
                    { role: "user", content: "Roast this pickup line: " + rizz }
                ]
            })
        });

        const data = await response.json();
        const roast = data.choices[0].message.content;

        resultBox.innerText = roast;

        // lisa leaderboardi
        leaderboard.push({ rizz, roast });
        localStorage.setItem("rizzBoard", JSON.stringify(leaderboard));
        updateBoard();

    } catch (err) {
        resultBox.innerText = "Ups, midagi läks valesti 😭";
        console.error(err);
    }
}

function updateBoard() {
    const list = document.getElementById("leaderboard");
    list.innerHTML = "";
    // näita viimaseid 5 rizz'i
    leaderboard.slice(-5).reverse().forEach(item => {
        const li = document.createElement("li");
        li.innerText = `"${item.rizz}" → ${item.roast}`;
        list.appendChild(li);
    });
}