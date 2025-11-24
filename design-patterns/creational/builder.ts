/*
O design pattern Builder é utilizado para instanciar objetos que possuem muitas propriedades opcionais 
através de methods (similar à Setters), que também dão a possibilidade de fazer verificações ao adicionar uma nova propriedade.
*/

class Product {
  constructor(
    public name: string,
    public category: string,
    public price: number,
    public isAvailable?: boolean
  ) {}
}

interface ProductBuilder {
  setName(name: string): ProductBuilder;
  setCategory(category: string): ProductBuilder;
  setPrice(price: number): ProductBuilder;
  setIsAvailable(isAvailable: boolean): ProductBuilder;
  build(): Product;
}

class ConcreteProductBuilder implements ProductBuilder {
  private name: string;
  private category: string;
  private price: number;
  private isAvailable?: boolean = false;

  setName(name: string): ProductBuilder {
    if (!name) throw new Error("Name is required");
    this.name = name;
    return this;
  }

  setCategory(category: string): ProductBuilder {
    if (!category) throw new Error("Category is required");
    this.category = category;
    return this;
  }

  setPrice(price: number): ProductBuilder {
    if (!price) throw new Error("Price is required");
    this.price = price;
    return this;
  }

  setIsAvailable(isAvailable: boolean): ProductBuilder {
    this.isAvailable = isAvailable;
    return this;
  }

  build() {
    return new Product(this.name, this.category, this.price, this.isAvailable);
  }
}
