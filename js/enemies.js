//ENEMY & COMBAT FUNCTIONS
function getEnemyIdForFloor(floor) {
    if (floor % WORLD_CONFIG.floorsPerBoss === 0) return WORLD_CONFIG.bossId;
    let pool = WORLD_CONFIG.normalEnemyPool;
    return pool[Math.floor(Math.random() * pool.length)];
}

function createEnemy(enemyId) {
    let def = ENEMY_DEFS[enemyId];
    return {
        id: def.id,
        name: def.name,
        maxHp: def.baseHp,
        hp: def.baseHp,
        damage: def.baseDamage,
        attackCooldown: def.attackCooldown,
        instabilityOnDeath: def.instabilityOnDeath || 0,
        isBoss: def.isBoss || false,
        lastAttackTime: 0,
        nextAttackDelay: 0,
        speedMultiplier: 1.0
    };
}

function handleEnemyDeath() {
    let enemy = gameState.currentEnemy;
    if (!enemy) return;
    gameState.instability += enemy.instabilityOnDeath;

    if (enemy.isBoss) {
        gameState.bossDefeated = true;
        addLog("The First Collapse shatters. Recursion is now possible.");
    }

    gameState.currentFloor += 1;
    let nextEnemyId = getEnemyIdForFloor(gameState.currentFloor);
    gameState.currentEnemy = createEnemy(nextEnemyId);
    addLog(`Floor ${gameState.currentFloor}. ${gameState.currentEnemy.name} appears.`);

    // Reset stabilizer uses for all spells
    for (let id of gameState.knownSpells) {
        let state = playerSpellState[id];
        if (state) state.stabilizerUsesThisCombat = 0;
    }

    recalcMaxHp();
}

function processEnemyAttacks(deltaSec) {
    let enemy = gameState.currentEnemy;
    if (!enemy || gameState.hp <= 0) return;

    if (enemy.nextAttackDelay > 0) {
        enemy.nextAttackDelay = Math.max(0, enemy.nextAttackDelay - deltaSec);
        return;
    }

    enemy.lastAttackTime += deltaSec;
    let attackInterval = enemy.attackCooldown / enemy.speedMultiplier;
    if (enemy.lastAttackTime >= attackInterval) {
        gameState.hp -= enemy.damage;
        enemy.lastAttackTime = 0;
        addLog(`${enemy.name} attacks for ${enemy.damage} damage.`);
        if (gameState.hp <= 0) {
            handlePlayerDeath();
        }
    }
}

function regenHpAndInstability(deltaSec) {
    gameState.hp = Math.min(gameState.maxHp, gameState.hp + 0.5 * deltaSec);
    gameState.instability -= 0.5 * deltaSec;
    if (gameState.currentEnemy && gameState.hp > 0) {
        gameState.instability += 0.05 * deltaSec;  
    }
    gameState.instability = Math.max(0, Math.min(200, gameState.instability));
}

function handlePlayerDeath() {
    addLog("You have died. The timeline resets.");
    gameState.instability = 0;
    gameState.hp = gameState.maxHp;
    gameState.currentFloor = 1;
    gameState.bossDefeated = false;
    gameState.isCasting = false;
    gameState.castRemainingTime = 0;
    gameState.currentCastSpellId = null;

    // Reset charges
    for (let id of gameState.knownSpells) {
        let def = SPELL_DEFS[id];
        if(!def || def.infiniteCharges) continue;
        let state = playerSpellState[id];
        if (state) {
            state.currentCharges = def.baseMaxCharges;
            state.stabilizerUsesThisCombat = 0;
        }
    }

    gameState.currentEnemy = createEnemy(getEnemyIdForFloor(1));
    recalcMaxHp();
    gameState.hp = gameState.maxHp;
    saveGame();
    updateUI();
}

function performRecursion() {
    if (!gameState.bossDefeated) return;
    addLog("You abandon this timeline, preserving yourself.");

    // Grant Vital Echo
    gameState.echoes.vital_echo = (gameState.echoes.vital_echo || 0) + 1;

    // Reset world
    gameState.currentFloor = 1;
    gameState.bossDefeated = false;
    gameState.instability = 0;
    gameState.isCasting = false;
    gameState.castRemainingTime = 0;
    gameState.currentCastSpellId = null;

    for (let id of gameState.knownSpells) {
        let def = SPELL_DEFS[id];
        if(!def || def.infiniteCharges) continue;
        let state = playerSpellState[id];
        if (state) {
            state.currentCharges = def.baseMaxCharges;
            state.stabilizerUsesThisCombat = 0;
        }
    }

    recalcMaxHp();
    gameState.hp = gameState.maxHp;
    gameState.currentEnemy = createEnemy(getEnemyIdForFloor(1));
    saveGame();
    updateUI();
}