//Importamos la biblioteca de AsyncStorage
import AsyncStorage from "@react-native-async-storage/async-storage";

// Creamos la clave identificadora
function crearClave(nombre: string) {
  return `RolPortable:${nombre.trim().toLowerCase()}`;
}

// Clave para cargar los personajes creados
const prefijo = "RolPortable:";

// Función asincrona que almacena los datos del personaje
export async function guardarPersonaje(personaje: any) {
  try {
    // Creación de la variable que almacenarán el nombre que se usará para la clave
    const almacenaje = crearClave(personaje.nombre);

    // console.log("Nombre recibido:", personaje.nombre);
    // console.log("Clave generada:", almacenaje);

    const personajeExistente = await AsyncStorage.getItem(almacenaje);

    // Condicional que evalua si el nombre del personaje existe previamente, y en caso de que sea así saltará un alert indicando que no se puede guardar
    if (personajeExistente !== null) {
      return "duplicado";
    }
    // Almacenamos el objeto en formato JSON
    await AsyncStorage.setItem(almacenaje, JSON.stringify(personaje));

    return "guardado";
  } catch (error) {
    console.error("Error durante el guardado:", error);
    return "error";
  }
}
// Función asincrona que actualiza los personajes guardados
export async function actualizarPersonaje(nombre: string, nuevosDatos: object) {
  try {
    const almacenaje = crearClave(nombre);

    // Recuperamos los datos actuales
    const datosGuardados = await AsyncStorage.getItem(almacenaje);

    if (datosGuardados === null) {
      alert("No hay datos que borrar");
      // console.log("El personaje no existe");
      return false;
    }

    // Convertimos los datos almacenados en un objeto
    const personajeActual = JSON.parse(datosGuardados);

    // Combinamos los datos antiguos con los nuevos
    const personajeActualizado = {
      ...personajeActual,
      ...nuevosDatos,
    };

    // Guardamos el objeto actualizado
    await AsyncStorage.setItem(
      almacenaje,
      JSON.stringify(personajeActualizado),
    );
    return true;
  } catch (error) {
    console.error("Error al actualizar el personaje:", error);
    return false;
  }
}

// Función asincrona que recupera los datos del personaje
export async function cargarPersonaje(nombre: string) {
  try {
    const almacenaje = crearClave(nombre);

    const datosGuardados = await AsyncStorage.getItem(almacenaje);

    if (datosGuardados === null) {
      return null;
    }

    return JSON.parse(datosGuardados);
  } catch (error) {
    console.error("Error durante el proceso de recuperación", error);
    return null;
  }
}

// Función para mostrar los personajes guardados en el index
export async function cargarListaPersonajes() {
  try {
    // Se recupera el almacenamiento
    const claves = await AsyncStorage.getAllKeys();
    // Filtramos la que nos interesa, en este caso RolPortable
    // const clavesPersonajes = claves.filter((clave) => {
    //   clave.startsWith(prefijo);
    // });
    const clavesPersonajes = claves.filter((clave) =>
      clave.startsWith(prefijo),
    );
    // Almacenamos los datos filtrados
    const resultados = await AsyncStorage.multiGet(clavesPersonajes);

    // Convertimos en string los datos JSON obtenidos
    const personajes = resultados.map(([clave, valor]) => {
      if (valor !== null) {
        return JSON.parse(valor);
      }
      return null;
    });
    return personajes.filter((personaje) => personaje !== null);
  } catch (error) {
    console.error("Error al recuperar los personajes:", error);
    return [];
  }
}

// Función para eliminar los personajes
export async function eliminarPersonaje(nombre: string) {
  try {
    // Obtenemos y almacenamos el nombre del personaje
    const almacenaje = crearClave(nombre);

    // Comprobamos si existe el personaje
    const personajeExistente = await AsyncStorage.getItem(almacenaje);

    if (personajeExistente === null) {
      alert("No hay datos que borrar");
      // console.log("El personaje no existe");
      return false;
    }

    // Borrado del personaje
    await AsyncStorage.removeItem(almacenaje);

    console.log("Personaje eliminado correctamente");
    return true;
  } catch (error) {
    console.error("Error al eliminar el personaje:", error);
    return false;
  }
}

// export async function comprobarAlmacenamiento() {
//   const claves = await AsyncStorage.getAllKeys();

//   const personajes = claves.filter((clave) => clave.startsWith("RolPortable:"));

//   console.log("Personajes almacenados:", personajes);
// }
