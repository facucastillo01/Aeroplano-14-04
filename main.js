"use strict";
// =====================================
// Clase Motor
// Relación de composición
// =====================================
class Motor {
    cantidadMotores;
    constructor(cantidadMotores) {
        this.cantidadMotores = cantidadMotores;
    }
    mostrarDatos() {
        return `Motores instalados: ${this.cantidadMotores}`;
    }
}
// =====================================
// Clase Helices
// Relación de agregación
// =====================================
class Helices {
    cantidadHelices;
    constructor(cantidadHelices) {
        this.cantidadHelices = cantidadHelices;
    }
    mostrarDatos() {
        return `Hélices: ${this.cantidadHelices}`;
    }
}
// =====================================
// Clase TrenAterrizaje
// =====================================
class TrenAterrizaje {
    ruedas;
    amortiguadores;
    retractil;
    constructor(ruedas, amortiguadores, retractil) {
        this.ruedas = ruedas;
        this.amortiguadores = amortiguadores;
        this.retractil = retractil;
    }
    mostrarDatos() {
        let tipo;
        if (this.retractil) {
            tipo = "Retráctil";
        }
        else {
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
    alasPrincipales;
    alasTraseras;
    constructor(alasPrincipales, alasTraseras) {
        this.alasPrincipales = alasPrincipales;
        this.alasTraseras = alasTraseras;
    }
    mostrarDatos() {
        return `Alas principales: ${this.alasPrincipales}
        | Alas traseras: ${this.alasTraseras}`;
    }
}
// =====================================
// Clase Cabina
// =====================================
class Cabina {
    cabinaPiloto;
    cabinaTripulacion;
    sistemaEmergencia;
    tanquesCombustible;
    puertasSalida;
    constructor(cabinaPiloto, cabinaTripulacion, sistemaEmergencia, tanquesCombustible, puertasSalida) {
        this.cabinaPiloto = cabinaPiloto;
        this.cabinaTripulacion = cabinaTripulacion;
        this.sistemaEmergencia = sistemaEmergencia;
        this.tanquesCombustible = tanquesCombustible;
        this.puertasSalida = puertasSalida;
    }
    mostrarDatos() {
        let informacion = "Cabina equipada con: ";
        if (this.cabinaPiloto) {
            informacion += "Cabina de piloto, ";
        }
        if (this.cabinaTripulacion) {
            informacion += "Cabina de tripulación, ";
        }
        if (this.sistemaEmergencia) {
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
    helices;
    trenAterrizaje;
    alas;
    cabina;
    // Composición
    motor;
    constructor(helices, trenAterrizaje, alas, cabina) {
        this.helices = helices;
        this.trenAterrizaje = trenAterrizaje;
        this.alas = alas;
        this.cabina = cabina;
        // composición
        this.motor = new Motor(2);
    }
    mostrarInformacion() {
        let texto = "\n===== INFORMACIÓN DEL AVIÓN =====\n";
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
let trenAterrizaje = new TrenAterrizaje(6, 4, true);
let alas = new Alas(2, 1);
let cabina = new Cabina(true, true, true, 5, 8);
// =====================================
// Creación del avión
// =====================================
let avion = new Avion(helices, trenAterrizaje, alas, cabina);
// =====================================
// Mostrar información
// =====================================
console.log(avion.mostrarInformacion());
