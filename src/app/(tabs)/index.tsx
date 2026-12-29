//Importación de los modulos y de los componentes
import { estilosGlobales } from "@/constants/estilos_globales";
import Ionicons from "@expo/vector-icons/Ionicons";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

//Importación de router
import { useRouter } from "expo-router";

//Importación de los componentes propios
import { clases } from "@/componentes/clases";

//Importación del componente para la imagen
import { Image } from "expo-image";

// Importamos el useState y useEffect
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

// Importamos la función que renderizará en index.tsx el listado de personajes existentes
import { cargarListaPersonajes } from "../../almacenamiento/almacenaje";

//Constante donde se almacenaraá dicha imagen
const imagenLogo = require("@/assets/images/Logotipo.png");

//Contenedor principal
export default function Index() {
  //Declaración de estados de react, variables cuyo valor se propagará cada vez que se actualice o cambie
  // Booleanos
  const [modalVisible, setModalVisible] = useState(false);
  const [ocultarBotones, setOcultarBotones] = useState(true);
  // Variables de texto
  const [clasePersonajeNuevo, setClasePersonajeNuevo] = useState("");
  // Variable donde se almacenará la clase escogida y se enviara como prop al componente hijo personaje.tsx
  // Variables que alamcenan las imagenes
  // const [claseImagenPersonajeNuevo, setclaseImagenPersonajeNuevo] = useState(
  //   require(""),
  // );
  // Generamos una variable que almacenará el listado de personajes
  const [personajesGuardados, setPersonajesGuardados] = useState<any[]>([]);

  // Función donde se consulta el amacenamiento
  // useFocusEffect(() => {
  //   async function recuperarPersonajes() {
  //     const personajes = await cargarListaPersonajes();
  //     setPersonajesGuardados(personajes);
  //   }
  //   recuperarPersonajes();
  // }, []);

  useFocusEffect(
    useCallback(() => {
      async function recuperarPersonajes() {
        const personajes = await cargarListaPersonajes();
        setPersonajesGuardados(personajes);
      }
      recuperarPersonajes();
    }, []),
  );

  //Constante donde se almacena el resultado de la clase seleccionaada
  const [claseSeleccionada, setClaseElegida] = useState<any>(null);

  // //Función que recoge y evalua el botón presionado y, a su vez, devuelve la id de este
  function gestionPersonajes(idClase: string) {
    //Condicional para evaluar el boton presionado
    switch (idClase) {
      case "lista":
        alert("Creando nuevo personaje");
        break;

      default:
        const eleccion = clases.find((arquetipo) => arquetipo.id === idClase);
        //Condicional para evaluar el estado del objeto y poder acceder al id
        if (eleccion) {
          setClaseElegida(eleccion);
          console.log(eleccion.id);
        }

        break;
    }
  }
  // Inicialización del router
  const router = useRouter();

  return (
    //Contendor del body
    <View style={estilos.body}>
      {/* Componente para el scroll vertical */}
      <ScrollView style={{ flex: 1, width: "100%" }}>
        {/* Primera sección del contendor principal */}
        <View style={estilos.contendorPrincipal}>
          {/* Contendor del título  */}
          <View style={estilos.contenedorPrincipalHijo}>
            <Text style={estilos.fuenteH1}>RolPortable</Text>
            <Text style={estilos.subTexto}>
              Interfaz de combate para dragones y mazmorras
            </Text>
          </View>
          {/* <Link href={"/acerca"} style={estilos.button}>
          A cerca de la aplicación
        </Link> */}
          {/* Contenedor del logotipo */}
          <View>
            <Image source={imagenLogo} style={estilos.image} />
          </View>
        </View>
        {/* Segunda sección del contenedor principal */}
        <View style={estilos.contendorSecundario}>
          {/* Contendor del subtítulo e introducción */}
          <Text style={estilos.fuenteH2}>Bienvenido a RolPortable</Text>
          <Text style={estilos.texto}>
            Esta es una aplicación enfocada a servir de interfaz para los
            encuentros de Dragones y Mazmorras {"\n"}
          </Text>
          <Text style={estilos.texto}>
            ¿Quieres crea un personaje o continuar con uno previo?
          </Text>
        </View>
        {/* Tercer contendor donde se desplegarán */}
        <View style={estilos.contenedorTerciario}>
          {/* Contenedor de los botones que actuarán como tarjetas y desplegarán los personajes almacenados */}
          <View style={estilos.tarjetas}>
            {/* Botón de nuevo personaje que al ser presionado llama a dos funciones, la primera cambia el estado de la variable modalVisible haciendo que el modal se despliegue con los botones correspondientes a cada clase arquetipo, en el caso de la segunda variable esta cambia a true una variable booleana que guarda los botones e indica la clase escogida */}
            <Pressable
              style={estilos.nuevoPersonaje}
              onPress={() => {
                setModalVisible(!modalVisible);
                setOcultarBotones(true);
              }}
            >
              {/* Icono de "+" */}
              <Ionicons
                name={"add-outline"}
                style={estilos.iconoCerrarModal}
              ></Ionicons>
              <Text style={estilos.botones}>Nuevo personaje</Text>
            </Pressable>
          </View>
          {personajesGuardados.map((personaje, index) => (
            <View style={estilos.tarjetas} key={index}>
              <View style={estilos.contenedorImagenesTarjeta}>
                <Image
                  source={personaje.escudo}
                  style={estilos.tarjetasImagen}
                />
              </View>
              <Pressable
                style={estilos.textoTarjetas}
                onPress={() => {
                  router.push({
                    pathname: "../personaje",
                    params: {
                      nombre: personaje.nombre,
                      clase: personaje.clase,
                    },
                  });
                }}
              >
                <Text style={estilos.botones}>{personaje.nombre}</Text>
              </Pressable>
            </View>
          ))}
          {/* Contenedor que almacen la imagen de la clase arquetipo de cada tarjeta
          <View style={estilos.tarjetas}>
            <View style={estilos.contenedorImagenesTarjeta}>
              <Image source={imagenLogo} style={estilos.tarjetasImagen} />
            </View>
            <Pressable
              onPress={() => gestionPersonajes("lista")}
              style={estilos.textoTarjetas}
            >
              <Text style={estilos.botones}>Personaje 1</Text>
            </Pressable>
          </View> */}
        </View>
      </ScrollView>
      {/* Ventana modal la cual funciona de manera similar al hacer clic en el icono de "x" para cerrar, llama a las mismas funciones que a la hora de abrir y cambia el estado de ambas */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
          setOcultarBotones(true);
        }}
      >
        {/* Contenedor modal para la selección de clase*/}
        {/* <ScrollView> */}
        <View style={estilos.modal}>
          {/* Contenedor flex */}
          <View style={estilos.contenidoModal}>
            <View style={estilos.contenedorEncabezadoModal}>
              <Text style={estilos.fuenteH2}>
                Elige la clase de tu personaje
              </Text>
              <Pressable
                onPress={() => {
                  setModalVisible(!modalVisible);
                  // setOcultarBotones(true);
                }}
              >
                <Ionicons
                  name={"close-outline"}
                  style={estilos.iconoCerrarModal}
                ></Ionicons>
              </Pressable>
            </View>
            {/* Contenedor donde se despliegan los botones a través de un bucle que itera el objeto clases del componente del mismo nombre */}
            <View style={estilos.contenedorClases}>
              {/* Operador ternario que evalua si desplegar los botones o el resultado de la elección de clase */}
              {ocultarBotones ? (
                // Bucle que evalua el objeto clases del componente del mismo nombre y lo imprime en pantalla
                clases.map((clase) => (
                  <Pressable
                    key={clase.id}
                    style={estilos.botonesClase}
                    id={clase.id}
                    onPress={() => {
                      setOcultarBotones(false);
                      setClasePersonajeNuevo(clase.id);
                    }}
                  >
                    <Text style={estilos.textoBotonesClase}>{clase.id}</Text>
                  </Pressable>
                ))
              ) : (
                <View>
                  <Text style={estilos.fuenteH3}>
                    Has elegido la clase {clasePersonajeNuevo}
                  </Text>
                  <Pressable
                    onPress={() => {
                      // confirmacionClase(clasePersonajeNuevo);
                      setModalVisible(!modalVisible);
                      setOcultarBotones(true);
                      // router.push("../personaje");
                      router.push({
                        pathname: "../personaje",
                        params: {
                          clase: clasePersonajeNuevo,
                        },
                      });
                    }}
                    style={estilos.contenedorContinuar}
                  >
                    <Text style={estilos.continuarTexto}>Continuar</Text>
                    <Ionicons
                      name="arrow-forward-outline"
                      style={estilos.continuarFlecha}
                    ></Ionicons>
                  </Pressable>
                </View>
              )}
            </View>
          </View>
        </View>
        {/* </ScrollView> */}
      </Modal>
    </View>
  );
}

//Estilos del componente
const estilos = StyleSheet.create({
  //Contendor principal
  body: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: estilosGlobales.Inicio.fondo,
  },
  contendorPrincipal: {
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row-reverse",
    gap: 40,
    paddingHorizontal: 30,
  },
  contenedorPrincipalHijo: {
    width: "55%",
  },
  contendorSecundario: {
    //flex: 1,
    alignItems: "center",
    //justifyContent: "center",
    // flexDirection: "row-reverse",
    gap: 5,
    paddingHorizontal: 30,
    paddingTop: 50,
    paddingBottom: 10,
  },
  contenedorTerciario: {
    //flex: 1,
    alignItems: "center",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-evenly",
    rowGap: 20,
    paddingVertical: 20,
  },
  tarjetas: {
    //backgroundColor: "red",
    // borderWidth: 1,
    // borderColor: "pink",
    width: "45%",
    height: "auto",
    flexDirection: "row",
    flexWrap: "wrap",
  },
  contenedorImagenesTarjeta: {
    alignItems: "center",
    justifyContent: "center",
    //width: "auto",
    paddingLeft: 5,
  },
  tarjetasImagen: {
    width: 50,
    height: 50,
  },
  nuevoPersonaje: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 4,
    //paddingHorizontal: 10,
  },
  textoTarjetas: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    //paddingHorizontal: 10,
  },
  //Textos
  fuenteH1: {
    fontSize: estilosGlobales.Inicio.fontSizeH1,
    color: estilosGlobales.Inicio.encabezadoColor,
    fontFamily: estilosGlobales.Inicio.encabezados,
  },
  fuenteH2: {
    fontSize: estilosGlobales.Inicio.fontSizeH2,
    color: estilosGlobales.Inicio.texto,
    fontFamily: estilosGlobales.Inicio.encabezados,
  },
  fuenteH3: {
    fontSize: estilosGlobales.Inicio.fontSizeH3,
    color: estilosGlobales.Inicio.texto,
    fontFamily: estilosGlobales.Inicio.encabezados,
  },
  texto: {
    fontSize: estilosGlobales.Inicio.fontSizeTexto,
    color: estilosGlobales.Inicio.texto,
    fontFamily: estilosGlobales.Inicio.cuerposTexto,
  },
  subTexto: {
    fontSize: estilosGlobales.Inicio.fontSizeSubtexto,
    color: estilosGlobales.Inicio.texto,
    fontFamily: estilosGlobales.Inicio.cuerposTexto,
  },
  //Botones de navegación
  botones: {
    fontSize: 16,
    //textDecorationLine: "underline",
    justifyContent: "center",
    color: estilosGlobales.Inicio.texto,
  },
  //Estilos de las imagenes
  imageContainer: {
    flex: 1,
  },
  image: {
    width: 100,
    height: 100,
    // marginLeft: "10%",
    // borderRadius: 18,
  },
  //------------------------------------------------------------------------------------------- Estilos para el modal de creación de personaje -------------------------------------------------------------------------------------------
  modal: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(133, 133, 133, 0.5)",
  },
  contenedorEncabezadoModal: {
    flexDirection: "row",
    flexWrap: "nowrap",
    gap: 2,
  },
  iconoCerrarModal: {
    color: estilosGlobales.Inicio.texto,
    fontSize: 34,
  },
  contenidoModal: {
    width: "100%",
    maxWidth: 400,
    maxHeight: "80%",
    backgroundColor: "#000000",
    borderRadius: 20,
    padding: 25,
    alignItems: "stretch",
    elevation: 5,
    // borderWidth: 1,
    // borderColor: "yellow",
  },
  contenedorClases: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    // alignItems: "center",
    justifyContent: "space-around",
    gap: 10,
    paddingTop: 15,
    paddingBottom: 10,
    // borderWidth: 1,
    // borderColor: "blue",
  },
  // Estilos para los botones de seleccion de clase
  botonesClase: {
    borderWidth: 1,
    borderColor: "red",
    fontSize: 18,
    color: estilosGlobales.Inicio.texto,
    width: "48%",
    height: "auto",
  },
  textoBotonesClase: {
    // borderWidth: 1,
    // borderColor: "green",
    fontSize: 18,
    color: estilosGlobales.Inicio.texto,
    width: "100%",
    textAlign: "center",
  },
  contenedorContinuar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  continuarTexto: {
    paddingVertical: 10,
    fontSize: 18,
    color: estilosGlobales.Inicio.texto,
    textDecorationLine: "underline",
  },
  continuarFlecha: {
    fontSize: 20,
    color: estilosGlobales.Inicio.texto,
    // paddingHorizontal: 5,
  },
});
