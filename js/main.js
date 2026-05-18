// ---------- UI ----------
function updateUI() {
    // HP
    let hpPercent = (gameState.hp / gameState.maxHp) * 100;
    document.getElementById("hp-bar").style.width = Math.max(0, hpPercent) + "%";
    document.getElementById("hp-text").innerText = Math.floor(gameState.hp) + " / " + gameState.maxHp;

    // Instability
    let instPercent = Math.min(100, gameState.instability);
    document.getElementById("instability-bar").style.width = instPercent + "%";
    document.getElementById("instability-text").innerText = gameState.instability.toFixed(1);

    // Enemy
    let enemy = gameState.currentEnemy;
    if (enemy) {
        document.getElementById("enemy-name").innerText = enemy.name;
        let enemyPercent = (enemy.hp / enemy.maxHp) * 100;
        document.getElementById("enemy-hp-bar").style.width = Math.max(0, enemyPercent) + "%";
        document.getElementById("enemy-hp-text").innerText = Math.max(0, Math.floor(enemy.hp)) + " / " + enemy.maxHp;
    } else {
        document.getElementById("enemy-name").innerText = "None";
        document.getElementById("enemy-hp-bar").style.width = "0%";
        document.getElementById("enemy-hp-text").innerText = "0 / 0";
    }
    // Spell buttons charges
    for (let id of gameState.knownSpells) {
        let def = SPELL_DEFS[id];
        let btn = document.getElementById("btn-" + id);
        if(!btn) continue;

        let textSpan = btn.querySelector(".btn-text");
        let fillDiv = btn.querySelector(".progress-fill");

        //1. Charge Text (∞ for infinite)
        if (def.infiniteCharges) {
            if (textSpan) textSpan.innerText = `${def.name} (∞)`;
        } else {
            let state = playerSpellState[id];
            let charges = state ? Math.floor(state.currentCharges) : 0;
            if (textSpan) textSpan.innerText = `${def.name} (${charges}/${def.baseMaxCharges})`;
        }

        //2. Depleted state: stabilizer cap reached OR out of charges
        let depleted = false;
        if (!def.infiniteCharges) {
            let state = playerSpellState[id];
            if (state) {
                // Out of charges
                if (state.currentCharges < 1) depleted = true;
                // Stabilizer cap reached
                if (def.stabilizerCapPerCombat && state.stabilizerUsesThisCombat >= def.stabilizerCapPerCombat) depleted = true;
            }
        }
        if (depleted) {
            btn.classList.add("depleted");
        } else {
            btn.classList.remove("depleted");
        }

        //3. Global cast lock visual
        if (gameState.isCasting) {
            btn.classList.add("locked");
            if (gameState.currentCastSpellId === id && def.castTime > 0) {
                let progress = (def.castTime - gameState.castRemainingTime) / def.castTime;
                progress = Math.min(1, Math.max(0, progress));
                fillDiv.style.width = (progress * 100) + "%";
            } else {
                fillDiv.style.width = "0%";
            }
        } else {
            btn.classList.remove("locked");
            fillDiv.style.width = "0%";
        }
    }

    // Recurse button visibility
    let recurseBtn = document.getElementById("recurse-btn");
    if (recurseBtn) recurseBtn.style.display = gameState.bossDefeated ? "inline-block" : "none";

    // Floor
    document.getElementById("floor-text").innerText = gameState.currentFloor;
}

function buildSpellButtons() {
    let container = document.getElementById("spell-buttons");
    container.innerHTML = "";
    for (let id of gameState.knownSpells) {
        let def = SPELL_DEFS[id];
        let btn = document.createElement("button");
        btn.id = "btn-" + id;
        btn.className = "spell-btn";

        //Inner structure: a text span and progress fill div
        btn.innerHTML = `<span class="btn-text"></span><div class="progress-fill" style="width:0%"></div>`;
        btn.onclick = (function(sid){ return function() {tryCastSpell(sid);};})(id);
        container.appendChild(btn);
    }
}

//INITIALIZATION
function initGame() {
    // Init spell states
    for (let id of gameState.knownSpells) {
        let def = SPELL_DEFS[id];
        if (!def || def.infiniteCharges) continue;
        playerSpellState[id] = {
            currentCharges: def.baseMaxCharges,
            rechargeMultiplier: 1.0,
            stabilizerUsesThisCombat: 0
        };
    }
    gameState.currentEnemy = createEnemy(getEnemyIdForFloor(1));
    recalcMaxHp();
    gameState.hp = gameState.maxHp;
    buildSpellButtons();
    combatLog = [];
    addLog("A new timeline begins.");
    updateUI();

    if (gameInterval) clearInterval(gameInterval);
    gameInterval = setInterval(gameTick, TICK_MS);
}

// Wire UI buttons
document.getElementById("recurse-btn").onclick = performRecursion;
document.getElementById("save-btn").onclick = saveGame;
document.getElementById("load-btn").onclick = loadGame;

window.onload = initGame;