// Uma única classe que retorna um dentre um conjunto de objetos de mesmo tipo, através de um input e uma condicional. Não respeita open/closed

export type Race = "Xelor" | "Iop" | "Eniripsia" | "Enutrof";

interface Character {
  name: string;
  hp: number;
  race: Race;
  actionPoints: number;
  movementPoints: number;
  level: number;
}

class Xelor implements Character {
  name: string;
  hp: number;
  race: Race;
  actionPoints: number;
  movementPoints: number;
  level: number;
  constructor(name: string) {
    this.name = name;
    this.hp = 100;
    this.race = "Xelor";
    this.actionPoints = 6;
    this.movementPoints = 3;
    this.level = 1;
  }
}

class Iop implements Character {
  name: string;
  hp: number;
  race: Race;
  actionPoints: number;
  movementPoints: number;
  level: number;
  constructor(name: string) {
    this.name = name;
    this.hp = 200;
    this.race = "Iop";
    this.actionPoints = 6;
    this.movementPoints = 3;
    this.level = 1;
  }
}

class CharacterFactory {
  create(race: Race, name: string): Character {
    switch (race) {
      case "Iop":
        return new Iop(name);

      case "Xelor":
        return new Xelor(name);

      default:
        throw new Error(`Unknown race: ${race}`);
    }
  }
}

const factory = new CharacterFactory();
const xelor = factory.create("Xelor", "TimeMaster");
const iop = factory.create("Iop", "SwordSlinger");
console.log(xelor);
console.log(iop);
