## v0.1.1 18th May, 2026
### Added
- Modular file structure (definitions.js, gameState.js, spells.js, enemies.js, tick.js, save.js, main.js)
- Instability combat gain (+0.05/sec while enemy alive)
- Gale spell now delays enemy attacks by 1.5s (tick‑based)
- Spell button visual feedback: depleted (red) for zero charges or stabilizer cap
- Brighter cast‑lock transition
- Combat log resets on new game ("A new timeline begins.")

### Changed
- Mana Bolt rebalanced: element "aether", cast time 1.0s, damage 2, infinite charges
- Enemy damage reduced: Ash Walker 5→3, Cinder Hound 7→5, Ember Wisp 4→3
- Enemy attack cooldowns increased: Ash Walker 2.0→3.0, Cinder Hound 1.2→2.5, Ember Wisp 1.5→2.5, boss 2.5→3.5
- Player HP regen increased 0.2→0.5/sec
- Boss damage temporarily lowered 10 -> 7 (rollback when spell leveling implemented)


### Fixed
- Spark backfire no longer damages enemy if it kills the player
- Stone Pulse stabilizer cap now has proper UI feedback (button greys out)