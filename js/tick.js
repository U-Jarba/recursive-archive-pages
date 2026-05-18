//GAME TICK
let gameInterval = null;

function gameTick() {
    updateSpellCharges(DELTA_SEC);

    if (gameState.isCasting) {
        gameState.castRemainingTime -= DELTA_SEC;
        if (gameState.castRemainingTime <= 0) {
            finishCast(gameState.currentCastSpellId);
            gameState.isCasting = false;
            gameState.currentCastSpellId = null;
        }
    }

    regenHpAndInstability(DELTA_SEC);

    if (gameState.hp <= 0 || gameState.instability >= 100) {
        handlePlayerDeath();
        return;
    }

    processEnemyAttacks(DELTA_SEC);
    updateUI();
}