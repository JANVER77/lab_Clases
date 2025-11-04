class Vehiculo{
    constructor(marca, modelo, año){
        this.marca = marca;
        this.modelo = modelo;
        this.año = año;
    };
    obtenerDetalles(){
        console.log(`${this.constructor.name} marca ${this.marca}, modelo ${this.modelo}, del año ${this.año}`);
    };

};

class Coche extends Vehiculo{
    constructor(marca, modelo, año, numPuertas){
        super(marca, modelo, año);
        this.numPuertas = numPuertas;
    };
};

class Moto extends Vehiculo{
    constructor(marca, modelo, año, cilindrada){
        super(marca, modelo,año);
        this.cilindrada = cilindrada;
    };
};

const cochecito = new Coche("Mazda", "CX-90", 2025, 4);
const motito = new Moto("Pulsar", "RX-180", 2022, 180);

cochecito.obtenerDetalles();
motito.obtenerDetalles();

