//GLOBAL STATE
let gameState = {
    hp: BASE_HP,
    maxHp: BASE_HP,
    instability: 0,
    currentFloor: 1,
    bossDefeated: false,
    isCasting: false,
    castRemainingTime: 0,
    currentCastSpellId: null,
    currentEnemy: null,
    echoes: { vital_echo: 0 },
    knownSpells: ["mana_bolt", "ember", "spark", "ice_shard", "stone_pulse", "gale", "void_bolt"]
};

let playerSpellState = {};

let combatLog = [];

//HELPER FUNCTIONS
function addLog(msg) {
    combatLog.push(msg);
    if (combatLog.length > 50) combatLog.shift();
    let logDiv = document.getElementById("log");
    if (logDiv) logDiv.innerText = combatLog.join("\n");
    logDiv.scrollTop = logDiv.scrollHeight;
}

function recalcMaxHp() {
    gameState.maxHp = BASE_HP + (gameState.echoes.vital_echo || 0);
    if (gameState.hp > gameState.maxHp) gameState.hp = gameState.maxHp;
}