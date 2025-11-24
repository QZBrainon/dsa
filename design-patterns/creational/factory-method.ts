// Bem próximo ao simple-factory, mas respeita o open/closed. A ideia principal é ter uma abstract factory ou interface para a factory, então cria-se novas
// factories para cada tipo de objeto. Desse jeito, cada factory gera seu produto e caso novos produtos sejam introduzidos, apenas cria-se novas classes, respeitando
// Open/Closed

export type Faction = "Bonta" | "Brakmar";

interface Character {
  name: string;
  hp: number;
  faction: Faction;
  actionPoints: number;
  movementPoints: number;
  level: number;
}

class Xelor implements Character {
  actionPoints: number;
  faction: Faction;
  hp: number;
  level: number;
  movementPoints: number;
  name: string;
  constructor(name: string) {
    this.name = name;
    this.actionPoints = 6;
    this.faction = "Bonta";
    this.movementPoints = 3;
    this.level = 1;
    this.hp = 100;
  }
}

class Iop implements Character {
  actionPoints: number;
  faction: Faction;
  hp: number;
  level: number;
  movementPoints: number;
  name: string;
  constructor(name: string) {
    this.name = name;
    this.actionPoints = 6;
    this.faction = "Brakmar";
    this.movementPoints = 3;
    this.level = 1;
    this.hp = 200;
  }
}

abstract class Factory {
  abstract createCharacter(name: string): Character;
}

class BontaFactory implements Factory {
  createCharacter(name: string): Character {
    return new Xelor(name);
  }
}

class BrakmarFactory implements Factory {
  createCharacter(name: string): Character {
    return new Iop(name);
  }
}

const bontaFactory = new BontaFactory();
const brakmarFactory = new BrakmarFactory();

const xelor = bontaFactory.createCharacter("Rolex");
const iop = brakmarFactory.createCharacter("Poi");

console.log(xelor);
console.log(iop);
