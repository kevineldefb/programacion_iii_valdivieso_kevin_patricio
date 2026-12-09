abstract class FuenteEnergia{
    constructor(
        public nombre: string,
        protected capacidad: number,
        protected eficiencia: number
    ) {

    }
    abstract generarEnergia(horas: number): number;
    abstract calcularCosto(horas: number): number;

    mostrarInformacion(): void{
        console.log(`Fuente : ${this.nombre}`)
        console.log(`Capacidad : ${this.capacidad}`)
        console.log(`Eficiencia : ${this.eficiencia}`)
    }
}

class ReactorFotonico extends FuenteEnergia{
    override generarEnergia(horas: number): number{
        return horas*500;
    }
    override calcularCosto(horas: number): number{
        return horas*1000;
    }
}

class GeneradorSolar extends FuenteEnergia{
    override generarEnergia(horas: number): number {
        return horas*200
    }
    override calcularCosto(horas: number): number {
        return horas*500;
    }
}

const reactor = new ReactorFotonico("Reactor Fotonico", 12000, 90);
const solar = new GeneradorSolar("Generador Solar", 5000, 75);
reactor.generarEnergia(50);
reactor.calcularCosto(55);
reactor.mostrarInformacion();
solar.generarEnergia(50);
solar.calcularCosto(55);
solar.mostrarInformacion();