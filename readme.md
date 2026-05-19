Relaciones jerárquicas

En este ejemplo, la clase principal es Aeroplano, y está formada por distintas partes como la hélice, la turbina, el tren de aterrizaje, la cubierta y las alas.

Desde el punto de vista conceptual:

Alas, cubierta y tren de aterrizaje representan una relación de composición, porque son elementos esenciales del avión y dependen directamente de él.
Hélice y turbina representan una relación de agregación, ya que podrían existir de manera independiente y utilizarse en otros objetos.

Sin embargo, observando el código original, todas las relaciones terminan funcionando como agregación, porque los objetos son creados fuera de la clase Aeroplano y luego enviados mediante el constructor.

constructor(
    pHelice: Helice,
    pTrenAterrizaje: TrenDeAterrizaje,
    pAlas: Alas,
    pCubierta: Cubierta)
{
    this.helice = pHelice;
    this.trenAterrizaje = pTrenAterrizaje;
    this.alas = pAlas;
    this.cubierta = pCubierta;
}

En este caso, el avión simplemente recibe las partes ya construidas y las utiliza, pero no es responsable de crearlas.

Para implementar una verdadera relación de composición, una de las piezas debería ser creada dentro de la propia clase Aeroplano. Por ejemplo, la turbina podría generarse internamente:

class Aeroplano
{
    private helice: Helice;
    private trenAterrizaje: TrenDeAterrizaje;
    private alas: Alas;
    private cubierta: Cubierta;
    private turbina: Turbina;

    constructor(
        pHelice: Helice,
        pTrenAterrizaje: TrenDeAterrizaje,
        pAlas: Alas,
        pCubierta: Cubierta)
    {
        this.helice = pHelice;
        this.trenAterrizaje = pTrenAterrizaje;
        this.alas = pAlas;
        this.cubierta = pCubierta;

        // La turbina se crea dentro del avión
        this.turbina = new Turbina(4);
    }

    public ToString()
    {
        let mensaje = "El aeroplano está compuesto por: ";

        mensaje += this.helice.ToString();
        mensaje += this.alas.ToString();
        mensaje += this.trenAterrizaje.ToString();
        mensaje += this.cubierta.ToString();
        mensaje += this.turbina.ToString();

        return mensaje;
    }
}
Diferencias en ejecución entre Composición y Agregación
Ciclo de vida de los objetos

En una relación de composición, los componentes dependen totalmente del objeto principal.
Por ejemplo, si el aeroplano se elimina, también desaparece la turbina, porque fue creada dentro de él y forma parte de su estructura interna.

En cambio, en una relación de agregación, los objetos tienen vida propia.
Las alas, la hélice o el tren de aterrizaje pueden seguir existiendo aunque el avión deje de existir, ya que fueron creados externamente y luego asociados al objeto principal.

Uso de memoria

La composición suele ser más segura en cuanto al manejo de memoria, porque al destruir el objeto contenedor también se eliminan automáticamente sus componentes internos.

Por otro lado, en la agregación hay que tener más cuidado con la administración de objetos, ya que los elementos asociados continúan existiendo incluso después de eliminar el objeto padre. Si no se controlan correctamente, podrían quedar ocupando memoria innecesariamente.

Acceso y visibilidad

En composición, las partes internas generalmente quedan ocultas y son manejadas exclusivamente por el objeto principal.

En agregación, los componentes pueden compartirse o utilizarse desde distintas partes del sistema, por lo que tienen mayor visibilidad y menor dependencia respecto al objeto contenedor.