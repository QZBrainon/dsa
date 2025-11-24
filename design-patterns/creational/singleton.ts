/* 

O design pattern Singleton consiste em uma classe que só pode ser instanciada uma única vez

Muito utilizado para criar conexões com banco de dados pra evitar conexões desnecessárias.

A ideia principal de um Singleton é manter seu construtor PRIVADO, desta maneira não é possível chamar new Singleton()

Para utilizá-la, é necessário utilizar um method próprio que retorna a instancia da própria classe através de uma condicional:

Se o method já foi invocado, retorna sempre a mesma instancia da classe, caso contrário, cria a classe (na primeira vez que o method é chamado)

Outra observação importante é o fato da propriedade que possui a instância da classe deve ser STATIC

Isso ocorre porque esta propriedade deve pertencer a CLASSE em si e não um objeto da classe

Propriedades estáticas são mantidas na referência da classe e vão estar presentes em todas as instâncias da mesma

Isso signfica que se uma propriedade estática "counter" existir em uma classe, caso esta classe seja instanciada 2x e
em algum momento uma dessas classes incrementar o "counter", esta propriedade se manterá incrementada ao longo da execução do código.

*/

class Singleton {
  private static instance: Singleton;

  private constructor() {}

  getInstance() {
    if (!Singleton.instance) {
      Singleton.instance = new Singleton();
    }
    return Singleton.instance;
  }
}

class Person {
  static counter: number = 0;

  name: string;

  constructor(name: string) {
    this.name = name;
    Person.counter += 1;
  }
}

const p = new Person("person1");
const p2 = new Person("person2");
const p3 = new Person("person3");

console.log(Person.counter);
