
class Player {
  constructor(name, maxHp) {
    if (Player._instance) return Player._instance;
    this.name        = name;
    this.maxHp       = maxHp;
    this.hp          = maxHp;
    this.attackPower = 18;
    Player._instance = this;
  }

  static getInstance() {
    if (!Player._instance) new Player("Bob Esponja", 100);
    return Player._instance;
  }

  takeDamage(amount) {
    this.hp = Math.max(0, this.hp - amount);
  }

  isAlive() { return this.hp > 0; }

  static reset() { Player._instance = null; }
}
