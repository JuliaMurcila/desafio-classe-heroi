class Character{
    constructor(name, age, type){
    this.name = name
    this.age = age
    this.type = type
}
attack() {
    let attack;

    switch (this.type) {
      case "mago":
        attack = "magia";
        break;
      case "guerreiro":
        attack = "espada";
        break;
      case "monge":
        attack = "artes marciais";
        break;
      case "ninja":
        attack = "shuriken";
        break;
      default:
        attack = "ataque desconhecido";
    }

    console.log(`O personagem ${this.name}, da classe ${this.type} atacou usando ${attack}`);
  }
}
const guerreiro = new Character("John", 22, "guerreiro");
guerreiro.attack()
const mago = new Character("Sam", 18, "mago");
mago.attack()
const monge = new Character("Liu", 44, "monge");
monge.attack()
const ninja = new Character("Anne", 27, "ninja");
ninja.attack()