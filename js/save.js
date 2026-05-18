//SAVE / LOAD
function saveGame() {
    let data = {
        version: 1,
        hp: gameState.hp,
        maxHp: gameState.maxHp,
        instability: gameState.instability,
        currentFloor: gameState.currentFloor,
        bossDefeated: gameState.bossDefeated,
        echoes: { ...gameState.echoes },
        playerSpellState: {}
    };
    for (let id of gameState.knownSpells) {
        let s = playerSpellState[id];
        if (s) {
            data.playerSpellState[id] = {
                currentCharges: s.currentCharges,
                stabilizerUsesThisCombat: s.stabilizerUsesThisCombat
            };
        }
    }
    localStorage.setItem("RecursiveArchivePrototype", JSON.stringify(data));
    alert("Game saved.");
}

function loadGame() {
    let raw = localStorage.getItem("RecursiveArchivePrototype");
    if (!raw) { alert("No save found."); return; }
    try {
        let data = JSON.parse(raw);
        if (data.version !== 1) { alert("Save version mismatch."); return; }
        gameState.hp = data.hp;
        gameState.maxHp = data.maxHp;
        gameState.instability = data.instability;
        gameState.currentFloor = data.currentFloor;
        gameState.bossDefeated = data.bossDefeated;
        gameState.echoes = data.echoes || { vital_echo: 0 };
        for (let id of gameState.knownSpells) {
            if (data.playerSpellState && data.playerSpellState[id]) {
                playerSpellState[id].currentCharges = data.playerSpellState[id].currentCharges;
                playerSpellState[id].stabilizerUsesThisCombat = data.playerSpellState[id].stabilizerUsesThisCombat || 0;
            }
        }
        gameState.currentEnemy = createEnemy(getEnemyIdForFloor(gameState.currentFloor));
        gameState.isCasting = false;
        gameState.castRemainingTime = 0;
        gameState.currentCastSpellId = null;
        recalcMaxHp();
        updateUI();
        addLog("Game loaded.");
    } catch(e) {
        alert("Failed to load save: " + e);
    }
}