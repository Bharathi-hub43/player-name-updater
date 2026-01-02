const list = document.createElement("ul");
document.body.appendChild(list);

async function loadPlayers() {
    const res = await fetch("/players");
    const players = await res.json();

    list.innerHTML = "";
    players.forEach(p => {
        const li = document.createElement("li");
        li.textContent = p.name;
        list.appendChild(li);
    });
}

async function addPlayer() {
    const name = prompt("Enter player name");
    if (!name) return;

    await fetch("/players", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name })
    });

    loadPlayers();
}

document.querySelector(".player-btn").onclick = addPlayer;
loadPlayers();
ayer();
