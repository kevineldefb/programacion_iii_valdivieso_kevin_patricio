class Robot {
    obtenerEnergia(): any {
        throw new Error("Method not implemented.");
    }
    consumirEnergia(arg0: number) {
        throw new Error("Method not implemented.");
    }
    recargarEnergia(arg0: number) {
        throw new Error("Method not implemented.");
    }
    nombre: string;
    energia: number;
    constructor(nombre: string, energia: number) {
        this.nombre = nombre;
        this.energia = energia;
    }

    atacar(consumo: number, reserva: number): void {
        if (consumo > this.energia) {
            throw new Error(`El consumo no puede ser mayor que la energía disponible.`);
        }
        this.energia -= consumo + reserva;
        console.log(`${this.nombre} ha atacado. Energía restante: ${this.energia} kWh`);
    }
}

const mazinger = new Robot("Mazinger Z", 7000);
const afrodita = new Robot("Afrodita A", 5000);
const gratMazinger = new Robot("Great Mazinger", 6000);

console.log('Nombre del robot:', mazinger.nombre);
console.log('Energía del robot:', mazinger.energia);

mazinger.atacar(3000, 1000);

class BestiaMecanica{
    nombre: string;
    energia: number;
    temperatura: number;
    piloto?: string | null;
    ob: any;
    constructor(
        nombre: string,
        energia: number= 40, 
        temperatura: number= 48,
        piloto?: string
    ) {
        this.nombre = nombre;
        this.energia = energia;
        this.temperatura = temperatura;
        this.piloto = piloto ?? null;
    }
    puedeAtacar(): void {
        if(this.energia>80 && this.temperatura<50){
            console.log("Preparado para atacar");
        }
    }   
    obtenerPiloto(): string{
        return this.piloto ?? "Sin piloto asignado";
    } 
}

const bestia1 = new BestiaMecanica("K-78", 100, 50, "Koyi");
bestia1.puedeAtacar();
console.log(bestia1.obtenerPiloto());
const bestia2 = new BestiaMecanica("K-79");
bestia2.puedeAtacar();
console.log(bestia2.obtenerPiloto());