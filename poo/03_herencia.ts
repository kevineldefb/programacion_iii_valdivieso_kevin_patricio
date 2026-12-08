class RobotGuerrero{
    constructor(
        public nombre: string,
        protected energia: number
    ) {

    }
    obtenerEnergia(): number{
        return this.energia
    }
    recargar(cantidad: number=2000): void{
        if(!Number(isFinite(cantidad) || cantidad<=0)){
            throw new Error ("Recarga inválida");
        }
        this.energia+=cantidad;
    }
    consumir(cantidad: number): void{
        if(!Number(isFinite(cantidad) || cantidad<=0)){
            throw new Error("Consumo inválido");
        }
    }
}

class MazingerZ extends RobotGuerrero {
    constructor(energia: number){
        super("MazingerZ", energia);
    }
    fuegoDePecho(): number{
        const consumo=3200;
        this.consumir(consumo);
        return 8000;
    }
    rayoFotonico(): number{
        this.consumir(1000)
        return 4500;
    }
}

class AfroditaA extends RobotGuerrero{
    constructor(energia: number){
        super("Afrodita A", energia);
    }
    lanzarMisiles(): number{
        this.consumir(1500);
        return 8500
    }
}

const mazinger=new MazingerZ(15000);
const afrodita=new AfroditaA(8000);
console.log(mazinger.fuegoDePecho());
console.log(afrodita.lanzarMisiles());