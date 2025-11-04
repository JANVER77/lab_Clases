class Empleados {
    constructor(nombre, edad, salarioBase) {
        this.nombre = nombre;
        this.edad = edad;
        this.salarioBase = salarioBase;
    };
    calcularSalario() {
        console.log(this.salarioBase);
    };
}

class Gerente extends Empleados {
    constructor(nombre, edad, salarioBase, bonificacion) {
        super(nombre, edad, salarioBase);
        this.bonificacion = bonificacion;
    };
    calcularSalario(bonificacion) {
        console.log(this.salarioBase + this.bonificacion);
    };
};

class Desarrollador extends Empleados {
    constructor(nombre, edad, salarioBase, lenguaje) {
        super(nombre, edad, salarioBase);
        this.lenguaje = lenguaje;
    };
};


const bogota = new Gerente("Alberto Rojas", 45, 5000000, 1200000);
const java = new Desarrollador("Edward Robledo", 42, 2500000, "Java");

bogota.calcularSalario();
java.calcularSalario();