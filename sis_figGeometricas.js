class Figura{
    constructor(color){
        this.color = color;
    };
    area(){
        return 0;
    };
};

class Rectangulo extends Figura{
    constructor(color, base, altura){
        super(color);
        this.base = base;
        this.altura = altura;
    };
    area(){
        return this.base * this.altura;
    };
};


class Circulo extends Figura{
    constructor(color, radio){
        super(color);
        this.radio = radio;
    };
    area(){
        return Math.PI * Math.pow(this.radio, 2);
    };
};


const figR = new Rectangulo("Azul", 5, 3);
const figC = new Circulo("Rojo", 11);


console.log(figR.area());
console.log(figC.area());