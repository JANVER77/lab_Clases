class Producto {
    constructor(nombre, precio, marca) {
        this.nombre = nombre;
        this.precio = precio;
        this.marca = marca;
    };
    descripcion() {
        console.log(`${this.constructor.name} ${this.nombre} de marca ${this.marca}, su costo es ${this.precio}`);
    };
};

class Telefono extends Producto {
    constructor(nombre, precio, marca, almacenamiento, ram) {
        super(nombre, precio, marca);
        this.almacenamiento = almacenamiento;
        this.ram = ram;
    };
};

class Laptop extends Producto {
    constructor(nombre, precio, marca, procesador, pulgadas) {
        super(nombre, precio, marca);
        this.procesador = procesador;
        this.pulgadas = pulgadas;
    };
};

const movil = new Telefono("Redmi 15", 2000000, "Redmi", 512, 12);
const portatil = new Laptop("Zenbook", 4500000, "Asus", "Core I9 13900H", 14);

movil.descripcion();
portatil.descripcion();

