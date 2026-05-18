// ---------- SPELL LOGIC ----------
function updateSpellCharges(deltaSec) {
    for (let id of gameState.knownSpells) {
        let def = SPELL_DEFS[id];
        let state = playerSpellState[id];
        if (!def || def.infiniteCharges) continue;
        if (!state) continue;
        let rechargeTime = def.baseRechargeTime / (state.rechargeMultiplier || 1);
        let regen = deltaSec / rechargeTime;
        state.currentCharges = Math.min(def.baseMaxCharges, state.currentCharges + regen);
    }
}

function tryCastSpell(spellId) {
    if (gameState.isCasting) return;
    let def = SPELL_DEFS[spellId];
    if (!def) return;

    // For normal spells we need state and charges; infinite spells skip charge logic
    if (!def.infiniteCharges) {
        let state = playerSpellState[spellId];
        if (!state || state.currentCharges < 1) return;

        // Stone Pulse stabilizer cap (only applies to stone_pulse, which is normal)
        if (def.stabilizerCapPerCombat && state.stabilizerUsesThisCombat >= def.stabilizerCapPerCombat) {
            addLog("Stone Pulse stabilizer cap reached this combat.");
            return;
        }

        state.currentCharges -= 1;
        if (def.stabilizerCapPerCombat && def.instabilityAdd < 0) {
            state.stabilizerUsesThisCombat += 1;
        }
    }

    gameState.instability += def.instabilityAdd;
    gameState.isCasting = true;
    gameState.castRemainingTime = def.castTime;
    gameState.currentCastSpellId = spellId;
    addLog(`Casting ${def.name}...`);
    updateUI();
}

function finishCast(spellId) {
    let def = SPELL_DEFS[spellId];
    let target = gameState.currentEnemy;
    if (!target) return;

    let damage = def.baseDamage;

    // Spark backfire
    if (spellId === "spark" && Math.random() < 0.10) {
        gameState.hp -= def.baseDamage;
        addLog(`Spark backfires! You take ${def.baseDamage} damage.`);
        if (gameState.hp <= 0){
            handlePlayerDeath();
            return;                 //skips damaging or killing enemy when you die bcz of backfire
        }
    }

    target.hp -= damage;
    addLog(`${def.name} hits ${target.name} for ${damage} damage.`);
 
    //Gale effect
    if (spellId === "gale" && target) {
        target.nextAttackDelay = (target.nextAttackDelay || 0) + 1.5;
        addLog(`Gale delays ${target.name}'s next attack by 1.5s.`);
    }

    if (target.hp <= 0) {
        handleEnemyDeath();
    }
}