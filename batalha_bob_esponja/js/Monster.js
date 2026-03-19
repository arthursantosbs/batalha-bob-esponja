
class Monster {
  constructor({ name, emoji, maxHp, strength, scream }) {
    this.name     = name;
    this.emoji    = emoji;    // imagem própria (emoji único)
    this.maxHp    = maxHp;   // energia própria
    this.hp       = maxHp;
    this.strength = strength; // força própria
    this.scream   = scream;   // grito próprio
  }

  takeDamage(amount) {
    this.hp = Math.max(0, this.hp - amount);
  }

  isAlive() { return this.hp > 0; }
}

class MonsterFactory {
  static _templates = {
    plankton: {
      name:     "Plankton",
      emoji:    "👁️",
      maxHp:    60,
      strength: 12,
      scream:   "MEU PLAAAANO ESTÁ FUNCIONANDO!"
    },
    sandy: {
      name:     "Sandy (Malvada)",
      emoji:    "🐿️",
      maxHp:    90,
      strength: 8,
      scream:   "Yee-haw, vou te destruir, parceiro!"
    },
    squidward: {
      name:     "Lula Molusco",
      emoji:    "🦑",
      maxHp:    70,
      strength: 10,
      scream:   "Que coisa mais horrorosa e esponjosa!"
    },
    larry: {
      name:     "Larry Lagosta",
      emoji:    "🦞",
      maxHp:    120,
      strength: 15,
      scream:   "MEUS MÚSCULOS ACABARÃO COM VOCÊ!"
    }
  };

  static create(type) {
    const tmpl = MonsterFactory._templates[type];
    if (!tmpl) throw new Error(`Tipo de monstro desconhecido: ${type}`);
    return new Monster(tmpl);
  }
}
