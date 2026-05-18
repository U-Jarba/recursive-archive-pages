//CONSTANTS
const SPELL_DEFS = {
    ember: { id:"ember", name:"Ember", tier:1,element:"fire", castTime:0.5, baseMaxCharges:5, baseRechargeTime:30, baseDamage:3, instabilityAdd:0.3 },
    spark: { id:"spark", name:"Spark", tier:1, element:"electric", castTime:0.2, baseMaxCharges:4, baseRechargeTime:20, baseDamage:2, instabilityAdd:0.5 },
    ice_shard: { id:"ice_shard", name:"Ice Shard", tier:1,element: "ice", castTime:0.8, baseMaxCharges:3, baseRechargeTime:45, baseDamage:5, instabilityAdd:0.05 },
    stone_pulse: { id:"stone_pulse", name:"Stone Pulse", tier:1, element:"nature", castTime:1.0, baseMaxCharges:3, baseRechargeTime:40, baseDamage:1, instabilityAdd:-2, stabilizerCapPerCombat:3 },
    gale: { id:"gale", name:"Gale", tier:1, element: "wind", castTime:0.6, baseMaxCharges:4, baseRechargeTime:25, baseDamage:0, instabilityAdd:0.2 }, //might rename wind element to aero or something else
    void_bolt: { id:"void_bolt", name:"Void Bolt", tier:2, element: "void", castTime:1.0, baseMaxCharges:2, baseRechargeTime:60, baseDamage:5, instabilityAdd:2 },
    mana_bolt: { id:"mana_bolt", name:"Mana Bolt", tier:0, element:"aether", castTime:1.0, baseMaxCharges:0, baseRechargeTime:0, baseDamage:2, instabilityAdd:0, infiniteCharges:true }
};

const ENEMY_DEFS = {
    ash_walker: { id:"ash_walker", name:"Ash Walker", baseHp:30, baseDamage:3, attackCooldown:3.0, instabilityOnDeath:1 },
    cinder_hound: { id:"cinder_hound", name:"Cinder Hound", baseHp:20, baseDamage:5, attackCooldown:2.5, instabilityOnDeath:2 },
    ember_wisp: { id:"ember_wisp", name:"Ember Wisp", baseHp:15, baseDamage:3, attackCooldown:2.5, instabilityOnDeath:5 },
    first_collapse: { id:"first_collapse", name:"The First Collapse", baseHp:120, baseDamage:7, attackCooldown:3.5, instabilityOnDeath:20, isBoss:true }
};

const WORLD_CONFIG = { normalEnemyPool:["ash_walker","cinder_hound","ember_wisp"], bossId:"first_collapse", floorsPerBoss:10 };
const TICK_MS = 200;
const DELTA_SEC = 0.2;
const BASE_HP = 100;
