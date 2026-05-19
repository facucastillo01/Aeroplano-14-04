export {};
"use strict";

// =====================================
// Clase Motor
// Relación de composición
// =====================================
class Motor {

    private cantidadMotores:number;

    constructor(cantidadMotores:number) {
        this.cantidadMotores = cantidadMotores;
    }

    public mostrarDatos():string {
        return `Motores instalados: ${this.cantidadMotores}`;
    }
}

// =====================================
// Clase Helices
// Relación de agregación
// =====================================
class Helices {

    private cantidadHelices:number;

    constructor(cantidadHelices:number) {
        this.cantidadHelices = cantidadHelices;
    }

    public mostrarDatos():string {
        return `Hélices: ${this.cantidadHelices}`;
    }
}

// =====================================
// Clase TrenAterrizaje
// =====================================
class TrenAterrizaje {

    private ruedas:number;
    private amortiguadores:number;
    private retractil:boolean;

    constructor(
        ruedas:number,
        amortiguadores:number,
        retractil:boolean
    ){
        this.ruedas = ruedas;
        this.amortiguadores = amortiguadores;
        this.retractil = retractil;
    }

    public mostrarDatos():string {

        let tipo:string;

        if(this.retractil){
            tipo = "Retráctil";
        }
        else{
            tipo = "Fijo";
        }

        return `Tren de aterrizaje:
        Tipo: ${tipo},
        Ruedas: ${this.ruedas},
        Amortiguadores: ${this.amortiguadores}`;
    }
}

// =====================================
// Clase Alas
// =====================================
class Alas {

    private alasPrincipales:number;
    private alasTraseras:number;

    constructor(
        alasPrincipales:number,
        alasTraseras:number
    ){
        this.alasPrincipales = alasPrincipales;
        this.alasTraseras = alasTraseras;
    }

    public mostrarDatos():string {

        return `Alas principales: ${this.alasPrincipales}
        | Alas traseras: ${this.alasTraseras}`;
    }
}

// =====================================
// Clase Cabina
// =====================================
class Cabina {

    private cabinaPiloto:boolean;
    private cabinaTripulacion:boolean;
    private sistemaEmergencia:boolean;

    private tanquesCombustible:number;
    private puertasSalida:number;

    constructor(
        cabinaPiloto:boolean,
        cabinaTripulacion:boolean,
        sistemaEmergencia:boolean,
        tanquesCombustible:number,
        puertasSalida:number
    ){
        this.cabinaPiloto = cabinaPiloto;
        this.cabinaTripulacion = cabinaTripulacion;
        this.sistemaEmergencia = sistemaEmergencia;
        this.tanquesCombustible = tanquesCombustible;
        this.puertasSalida = puertasSalida;
    }

    public mostrarDatos():string {

        let informacion:string = "Cabina equipada con: ";

        if(this.cabinaPiloto){
            informacion += "Cabina de piloto, ";
        }

        if(this.cabinaTripulacion){
            informacion += "Cabina de tripulación, ";
        }

        if(this.sistemaEmergencia){
            informacion += "Sistema de emergencia, ";
        }

        informacion += `${this.tanquesCombustible} tanques de combustible, `;
        informacion += `${this.puertasSalida} puertas de salida.`;

        return informacion;
    }
}

// =====================================
// Clase Avion
// =====================================
class Avion {

    // Agregación
    private helices:Helices;
    private trenAterrizaje:TrenAterrizaje;
    private alas:Alas;
    private cabina:Cabina;

    // Composición
    private motor:Motor;

    constructor(
        helices:Helices,
        trenAterrizaje:TrenAterrizaje,
        alas:Alas,
        cabina:Cabina
    ){

        this.helices = helices;
        this.trenAterrizaje = trenAterrizaje;
        this.alas = alas;
        this.cabina = cabina;

        // composición
        this.motor = new Motor(2);
    }

    public mostrarInformacion():string {

        let texto:string = "\n===== INFORMACIÓN DEL AVIÓN =====\n";

        texto += this.motor.mostrarDatos() + "\n";
        texto += this.helices.mostrarDatos() + "\n";
        texto += this.alas.mostrarDatos() + "\n";
        texto += this.trenAterrizaje.mostrarDatos() + "\n";
        texto += this.cabina.mostrarDatos();

        return texto;
    }
}

// =====================================
// Creación de objetos
// =====================================

let helices = new Helices(4);

let trenAterrizaje = new TrenAterrizaje(
    6,
    4,
    true
);

let alas = new Alas(
    2,
    1
);

let cabina = new Cabina(
    true,
    true,
    true,
    5,
    8
);

// =====================================
// Creación del avión
// =====================================

let avion = new Avion(
    helices,
    trenAterrizaje,
    alas,
    cabina
);

// =====================================
// Mostrar información
// =====================================

console.log(avion.mostrarInformacion());