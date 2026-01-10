function showCharacterSelect() {
    document.getElementById('intro-screen').style.display = 'none';
    document.getElementById('start-screen').style.display = 'flex';
}

function showBriefing(charId) {
    const char = window.gameData.characters[charId];
    document.getElementById('start-screen').style.display = 'none';
    document.getElementById('briefing-screen').style.display = 'flex';

    document.getElementById('briefing-name').innerText = char.name;
    // Utilise l'image de départ du perso pour le briefing
    const startLoc = window.gameData.locations[char.startLocation];
    document.getElementById('briefing-image').style.backgroundImage = `url('${startLoc.image}')`;
    
    document.getElementById('briefing-desc').innerText = charId === 'dracula' ? 
        "Maître des ténèbres, vous devez défendre votre trône contre les intrus." : 
        "Prisonnier du destin, vous devez survivre et vous échapper de cet enfer.";

    const list = document.getElementById('briefing-items');
    list.innerHTML = char.inventory.map(i => `<li>${i}</li>`).join('');

    document.getElementById('start-game-btn').onclick = () => startGame(charId);
}

function startGame(character) {
    const charData = window.gameData.characters[character];
    document.getElementById('briefing-screen').style.display = 'none';
    document.getElementById('game-ui').style.display = 'block';
    document.getElementById('char-name').innerText = charData.name;
    loadLocation(charData.startLocation);
}

function loadLocation(id) {
    const loc = window.gameData.locations[id];
    const bg = document.getElementById('scene-background');
    bg.style.backgroundImage = `url('${loc.image}')`;
    
    document.getElementById('location-title').innerText = loc.title;
    document.getElementById('location-desc').innerText = loc.description;
    
    const container = document.getElementById('choices-container');
    container.innerHTML = "";
    loc.choices.forEach(choice => {
        const btn = document.createElement('button');
        btn.className = "choice-btn";
        btn.innerText = choice.text;
        btn.onclick = () => loadLocation(choice.destination);
        container.appendChild(btn);
    });
}