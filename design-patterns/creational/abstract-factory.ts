// A factory mais complexa. Consiste em criar uma AbstractFactory com diversos methods que criam FAMILIAS de objetos (objetos relacionados)
// Por exemplo: Uma WarriorFactory pode criar um Warrior, Greatsword e HeavyArmor tudo em um único lugar caso todo Warrior possuir estas mesmas configurações

type Race = "Eniripsia" | "Enutrof";
type WeaponType = "Melee" | "Ranged" | "Magical";
type AbilityDamageType = "Physical" | "Magical";

interface Character {
  name: string;
  hp: number;
  race: Race;
  actionPoints: number;
  movementPoints: number;
  level: number;
}

interface Weapon {
  damage: number;
  durability: number;
  type: WeaponType;
}

interface Ability {
  abilityDamageType: AbilityDamageType;
  cost: number;
}

class Eniripsia implements Character {
  name: string;
  hp: number;
  race: Race;
  actionPoints: number;
  movementPoints: number;
  level: number;
  constructor(name: string) {
    this.name = name;
    this.hp = 100;
    this.race = "Eniripsia";
    this.actionPoints = 6;
    this.movementPoints = 3;
    this.level = 1;
  }
}

class Enutrof implements Character {
  name: string;
  hp: number;
  race: Race;
  actionPoints: number;
  movementPoints: number;
  level: number;
  constructor(name: string) {
    this.name = name;
    this.hp = 150;
    this.race = "Enutrof";
    this.actionPoints = 6;
    this.movementPoints = 4;
    this.level = 1;
  }
}

class Wand implements Weapon {
  damage: number;
  durability: number;
  type: WeaponType;

  constructor(damage: number, durability: number) {
    this.damage = damage;
    this.durability = durability;
    this.type = "Magical";
  }
}

class Shovel implements Weapon {
  damage: number;
  durability: number;
  type: WeaponType;

  constructor(damage: number, durability: number) {
    this.damage = damage;
    this.durability = durability;
    this.type = "Melee";
  }
}

class Fireball implements Ability {
  abilityDamageType: AbilityDamageType;
  cost: number;

  constructor(cost: number) {
    this.abilityDamageType = "Magical";
    this.cost = cost;
  }
}

class ShovelStrike implements Ability {
  abilityDamageType: AbilityDamageType;
  cost: number;

  constructor(cost: number) {
    this.abilityDamageType = "Physical";
    this.cost = cost;
  }
}

abstract class AbstractFactory {
  abstract createCharacter(name: string): Character;
  abstract createWeapon(): Weapon;
  abstract createAbility(): Ability;
}

class EniripsiaFactory implements AbstractFactory {
  createCharacter(name: string): Eniripsia {
    return new Eniripsia(name);
  }
  createWeapon(): Weapon {
    return new Wand(10, 100);
  }
  createAbility(): Ability {
    return new Fireball(3);
  }
}

class EnutrofFactory implements AbstractFactory {
  createCharacter(name: string): Enutrof {
    return new Enutrof(name);
  }
  createWeapon(): Weapon {
    return new Shovel(40, 100);
  }

  createAbility(): Ability {
    return new ShovelStrike(4);
  }
}

function createGroupResources(factory: AbstractFactory, name: string) {
  const character = factory.createCharacter(name);
  const weapon = factory.createWeapon();
  const ability = factory.createAbility();

  return {
    character,
    weapon,
    ability,
  };
}

console.log(createGroupResources(new EniripsiaFactory(), "Eni"));
console.log(createGroupResources(new EnutrofFactory(), "Enu"));
