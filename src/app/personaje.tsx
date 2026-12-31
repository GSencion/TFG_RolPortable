//Importación de los modulos y de los componentes
// Modulos de React Native
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";
// Importación de la biblioteca de iconos
import Ionicons from "@expo/vector-icons/Ionicons";
// Importación de SafeAreaView para asegurar que los botonoes del smartphone no se desplieguen por encima del contenido
import { SafeAreaView } from "react-native-safe-area-context";
// Modulos de expo
import { Image } from "expo-image";
//Importamos el componente de clases
import { clases } from "@/componentes/clases";
//Importamos el componente de los estilos globales
import { router, useLocalSearchParams } from "expo-router";
//Importamos el useState desde react
import { useEffect, useState } from "react";

// Importamos los componentes que almacenan los inputs de cada clase arquetipo
import InputBarbaro from "@/componentes/inputsClases/barbaro";
import InputBardo from "@/componentes/inputsClases/bardo";
import InputBrujo from "@/componentes/inputsClases/brujo";
import InputClerigo from "@/componentes/inputsClases/clerigo";
import InputDruida from "@/componentes/inputsClases/druida";
import InputExplorador from "@/componentes/inputsClases/explorador";
import InputGuerrero from "@/componentes/inputsClases/guerrero";
import InputHechicero from "@/componentes/inputsClases/hechicero";
import InputMago from "@/componentes/inputsClases/mago";
import InputMonje from "@/componentes/inputsClases/monje";
import InputPaladin from "@/componentes/inputsClases/paladin";
import InputPicaro from "@/componentes/inputsClases/picaro";

// Importación de los estilos globales
import { estilosGlobales } from "@/constants/estilos_globales";

// Importamos el componente de audio de expo-audio
import { useAudioPlayer } from "expo-audio";

// Importamos los componentes para el almacenamiento
import {
  actualizarPersonaje,
  cargarPersonaje,
  eliminarPersonaje,
  guardarPersonaje,
} from "../almacenamiento/almacenaje";

export default function Personaje() {
  // Variable con la que se medirá el la horientación de la pantalla y los respctivos cambios a realizar
  const { width, height } = useWindowDimensions();
  // Variable que evaluará si la pantalla esta en horizontal o vertical
  const horizontal = width > height;

  // Declaramos la variable que tiene el identificador  que recogerá el objeto enviado y desde la cual se obtendrán los datos necesarios par alos inputs así como para su almacenamiento
  const { clase, nombre } = useLocalSearchParams();

  // Variable en la que se evalua el identificador enviado desde index.tsx y se obtiene la clase arquetipo desde el objeto clases al encontrar una coincidencia con el metodo ".find()"
  const plantilla = clases.find((item) => item.id === clase);

  // Variable donde se almacenará la imagen/escudo de la clase arquetipo
  const claseEscudo = plantilla?.escudo;

  // Variable que almacenará el audio
  const estadoSonido = useAudioPlayer(
    require("@/assets/audio/efecto_sonido_estados.mp3"),
  );

  // Variable de control
  const [nombreOriginal, setNombreOriginal] = useState<string | null>(
    typeof nombre === "string" ? nombre : null,
  );

  // Array donde se almacenarán los booleanos de los estados alterados
  const [estadosAlterados, setEstadosAlterados] = useState({
    asustado: false,
    cegado: false,
    derribado: false,
    dormido: false,
    envenenado: false,
    hechizado: false,
    silenciado: false,
  });

  // Objeto donde se almacenarán los valores de los inputs introducidos por el usuario
  const [datosPersonaje, setDatosPersonaje] = useState<any>({
    nombre: "",
    nivel: 0,
    puntosGolpeMaximos: 0,
    puntosGolpeActuales: 0,
    puntosGolpeTemporales: 0,
    tipoDado: "",
    claseArmadura: 0,
    iniciativa: "",
    velocidad: 0,
    salvacionMuerteFallida: 0,
    salvacionMuerteSuperada: 0,
  });

  // Objeto donde se almacenarán los valores de los inputs de recuros especificos de cada clase
  const [datosEspecificos, setDatosEspecificos] = useState({
    barbaro: {
      cargasDeFuria: 0,
      ataqueTemerario: 0,
      dadoDeFuria: 0,
      nombreArmaUno: "",
      tipoDanyoUno: "",
      bonificadorDaAtaqueUno: "",
      nombreArmaDos: "",
      tipoDanyoDos: "",
      bonificadorDaAtaqueDos: "",
    },
    bardo: {
      inspiracionBardica: 0,
      espacioConjuroNivelUno: 0,
      espacioConjuroNivelDos: 0,
      espacioConjuroNivelTres: 0,
      espacioConjuroNivelCuatro: 0,
      espacioConjuroNivelCinco: 0,
      espacioConjuroNivelSeis: 0,
      espacioConjuroNivelSiete: 0,
      espacioConjuroNivelOcho: 0,
      espacioConjuroNivelNueve: 0,
      canalizadorArcano: "",
      bonificadorAtaqueConjuro: "0",
      cdSalvacionConjuro: 0,
    },
    brujo: {
      espaciosDeConjuro: 0,
      nivelDeConjuro: 0,
      arcanumMistico: "",
      maestroSobrenatural: "",
      bonificadorAtaqueConjuro: "0",
      cdSalvacionConjuro: 0,
    },
    clerigo: {
      canalizarDivinidad: 0,
      caracteristicasDelDominio: "",
      espacioConjuroNivelUno: 0,
      espacioConjuroNivelDos: 0,
      espacioConjuroNivelTres: 0,
      espacioConjuroNivelCuatro: 0,
      espacioConjuroNivelCinco: 0,
      espacioConjuroNivelSeis: 0,
      espacioConjuroNivelSiete: 0,
      espacioConjuroNivelOcho: 0,
      espacioConjuroNivelNueve: 0,
      bonificadorAtaqueConjuro: "0",
      cdSalvacionConjuro: 0,
    },
    druida: {
      cargasFormaSalvaje: 0,
      puntosDeGolpeFormaSalvaje: 0,
      espacioConjuroNivelUno: 0,
      espacioConjuroNivelDos: 0,
      espacioConjuroNivelTres: 0,
      espacioConjuroNivelCuatro: 0,
      espacioConjuroNivelCinco: 0,
      espacioConjuroNivelSeis: 0,
      espacioConjuroNivelSiete: 0,
      espacioConjuroNivelOcho: 0,
      espacioConjuroNivelNueve: 0,
      bonificadorAtaqueConjuro: "0",
      cdSalvacionConjuro: 0,
    },
    explorador: {
      enemigoPredilecto: "",
      espacioConjuroNivelUno: 0,
      espacioConjuroNivelDos: 0,
      espacioConjuroNivelTres: 0,
      espacioConjuroNivelCuatro: 0,
      espacioConjuroNivelCinco: 0,
      bonificadorAtaqueConjuro: "0",
      cdSalvacionConjuro: 0,
    },
    guerrero: {
      segundoAliento: 0,
      accionSubita: 0,
      indomito: 0,
      nombreArmaUno: "",
      tipoDanyoUno: "",
      bonificadorDaAtaqueUno: "",
      nombreArmaDos: "",
      tipoDanyoDos: "",
      bonificadorDaAtaqueDos: "",
    },
    hechicero: {
      puntosDeHechiceria: "",
      tipoDeHechiceria: "",
      espacioConjuroNivelUno: 0,
      espacioConjuroNivelDos: 0,
      espacioConjuroNivelTres: 0,
      espacioConjuroNivelCuatro: 0,
      espacioConjuroNivelCinco: 0,
      espacioConjuroNivelSeis: 0,
      espacioConjuroNivelSiete: 0,
      espacioConjuroNivelOcho: 0,
      espacioConjuroNivelNueve: 0,
      bonificadorAtaqueConjuro: "0",
      cdSalvacionConjuro: 0,
    },
    mago: {
      recuperacionArcana: "",
      maestriaSobreConjuros: "",
      conjurosCaracteristicos: "",
      espacioConjuroNivelUno: 0,
      espacioConjuroNivelDos: 0,
      espacioConjuroNivelTres: 0,
      espacioConjuroNivelCuatro: 0,
      espacioConjuroNivelCinco: 0,
      espacioConjuroNivelSeis: 0,
      espacioConjuroNivelSiete: 0,
      espacioConjuroNivelOcho: 0,
      espacioConjuroNivelNueve: 0,
      bonificadorAtaqueConjuro: "0",
      cdSalvacionConjuro: 0,
    },
    monje: {
      puntosDeKi: 0,
      cdSalvacionKi: 0,
      caidaLenta: "",
      dadoArtesMarciales: "",
      nombreArmaUno: "",
      tipoDanyoUno: "",
      bonificadorDaAtaqueUno: "",
      nombreArmaDos: "",
      tipoDanyoDos: "",
      bonificadorDaAtaqueDos: "",
    },
    paladin: {
      imponerLasManos: 0,
      canalizarDivinidad: 0,
      espacioConjuroNivelUno: 0,
      espacioConjuroNivelDos: 0,
      espacioConjuroNivelTres: 0,
      espacioConjuroNivelCuatro: 0,
      espacioConjuroNivelCinco: 0,
      bonificadorAtaqueConjuro: "0",
      cdSalvacionConjuro: 0,
    },
    picaro: {
      dadoAtaqueFurtivo: "",
      golpeDeSuerte: 0,
      nombreArmaUno: "",
      tipoDanyoUno: "",
      bonificadorDaAtaqueUno: "",
      nombreArmaDos: "",
      tipoDanyoDos: "",
      bonificadorDaAtaqueDos: "",
    },
  });

  // Variable que almacenará el color representativo
  let colorClase = "";
  // Condicional para evaluar la clase escogida y asignar el color correspondiente a la variable
  switch (clase) {
    case "Bárbaro":
      colorClase = estilosGlobales.Barbaro.color;
      break;
    case "Bardo":
      colorClase = estilosGlobales.Bardo.color;
      break;
    case "Brujo":
      colorClase = estilosGlobales.Brujo.color;
      break;
    case "Clérigo":
      colorClase = estilosGlobales.Clerigo.color;
      break;
    case "Druida":
      colorClase = estilosGlobales.Druida.color;
      break;
    case "Explorador":
      colorClase = estilosGlobales.Explorador.color;
      break;
    case "Guerrero":
      colorClase = estilosGlobales.Guerrero.color;
      break;
    case "Hechicero":
      colorClase = estilosGlobales.Hechicero.color;
      break;
    case "Mago":
      colorClase = estilosGlobales.Mago.color;
      break;
    case "Monje":
      colorClase = estilosGlobales.Monje.color;
      break;
    case "Paladín":
      colorClase = estilosGlobales.Paladin.color;
      break;
    case "Pícaro":
      colorClase = estilosGlobales.Picaro.color;
      break;
  }
  // Funciones asincronas que almacenarán o cargarán los datos
  // Cargar personaje
  useEffect(() => {
    async function recuperarDatos() {
      if (nombre) {
        const personajeGuardado = await cargarPersonaje(nombre as string);
        if (personajeGuardado) {
          setDatosPersonaje(personajeGuardado);
          setDatosEspecificos(personajeGuardado.datosEspecificos);
          setEstadosAlterados(personajeGuardado.estadosAlterados);
        }
      }
    }
    recuperarDatos();
  }, [nombre]);
  // Guardar/actualizar
  async function guardarDatos() {
    // Condicional que evalua si el nombre esta vacio
    if (datosPersonaje.nombre.trim() === "") {
      alert("Introduce un nombre para el personaje para poder guardarlo");
      // console.log("Introduce un nombre para el personaje");
      return;
    }

    // Agrupamos todos los datos del personaje
    const estadoPersonaje = {
      ...datosPersonaje,
      clase: clase,
      escudo: plantilla?.escudo,
      datosEspecificos,
      estadosAlterados,
    };

    // Si no existe un nombre original, es un personaje nuevo
    if (nombreOriginal === null) {
      const resultado = await guardarPersonaje(estadoPersonaje);

      if (resultado === "guardado") {
        setNombreOriginal(estadoPersonaje.nombre);
        alert("Éxito, personaje guardado correctamente");
      } else if (resultado === "duplicado") {
        alert("Aviso, ese nombre ya está en uso");
      } else {
        alert("Error, no se ha podido guardar el personaje");
      }
    } else {
      // Si existe un nombre original, actualizamos el personaje
      const resultado = await actualizarPersonaje(
        nombreOriginal,
        estadoPersonaje,
      );
      if (resultado) {
        alert("Personaje guardado correctamente");
        // console.log("Personaje guardado correctamente");
      } else {
        alert("Se ha producido un error al guardar");
        // console.log("Se ha producido un error al guardar");
      }
    }

    // await comprobarAlmacenamiento();
  }

  // Borrar personaje
  async function borrarDatos() {
    const resultado = await eliminarPersonaje(datosPersonaje.nombre);

    if (resultado) {
      alert("Personaje borrado correctamente");
      router.back();
      // console.log("Personaje eliminado");
    }
  }
  return (
    // Contenedor principal/Body
    <SafeAreaView
      style={[
        estilosPlantilla.containerBody,
        { flexDirection: horizontal ? "row" : "column" },
      ]}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* Scroll vertical */}
        <ScrollView
          style={{ flex: 1, borderWidth: 3, borderColor: colorClase }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Contenedor primario que desplegará los recursos globales que comparten todas las clases */}
          <View style={estilosPlantilla.containerRecursosGlobales}>
            {/* Contendor donde se desplegará la imgen de la clase, el nombre y el nivel */}
            <View style={estilosPlantilla.containerRecursosGlobalesPrimero}>
              <View>
                <Text style={estilosPlantilla.nombreClase}>{clase}</Text>
                <Image
                  source={claseEscudo}
                  style={estilosPlantilla.escudoArquetipo}
                />
              </View>

              {/* Nombre y nivel del personaje */}
              <View>
                <Text style={estilosPlantilla.textoTituloInput}>
                  Nombre y nivel del personaje
                </Text>
                <View
                  style={estilosPlantilla.containerRecursosGlobalesPrimeroHijo}
                >
                  {/* Nombre del personaje */}
                  <TextInput
                    style={[
                      estilosGlobales.inputsGeneral,
                      estilosGlobales.inputTamanyoMediano,
                    ]}
                    value={datosPersonaje.nombre}
                    onChangeText={(entrada) =>
                      setDatosPersonaje({ ...datosPersonaje, nombre: entrada })
                    }
                  ></TextInput>
                  {/* Nivel del personaje */}
                  <TextInput
                    style={[
                      estilosGlobales.inputsGeneral,
                      estilosGlobales.inputTamanyoPequenyo,
                    ]}
                    keyboardType="numeric"
                    value={datosPersonaje.nivel}
                    // placeholder="Nivel de personaje"
                    onChangeText={(entrada) =>
                      setDatosPersonaje({
                        ...datosPersonaje,
                        nivel: Number(entrada),
                      })
                    }
                  ></TextInput>
                </View>
                {/* Botones para la gestion del almacenamiento del personaje */}
                <View style={estilosPlantilla.containerBotones}>
                  {/* Guardar personaje */}
                  <Pressable
                    style={[
                      estilosPlantilla.botones,
                      estilosPlantilla.botonGuardar,
                    ]}
                    onPress={guardarDatos}
                  >
                    <Text style={estilosPlantilla.botonesTexto}>
                      {nombreOriginal === null
                        ? "Guardar personaje"
                        : "Actualizar personaje"}
                    </Text>
                    <Ionicons
                      style={estilosPlantilla.botonesIconos}
                      name={"save-outline"}
                      // style={estilos.iconoCerrarModal}
                    ></Ionicons>
                  </Pressable>
                  {/* Borrar personaje */}
                  <Pressable
                    style={[
                      estilosPlantilla.botones,
                      estilosPlantilla.botonBorrar,
                    ]}
                    onPress={borrarDatos}
                  >
                    <Text style={estilosPlantilla.botonesTexto}>
                      Borrar personaje
                    </Text>
                    <Ionicons
                      style={estilosPlantilla.botonesIconos}
                      name={"trash-outline"}
                      // style={estilos.iconoCerrarModal}
                    ></Ionicons>
                  </Pressable>
                </View>
              </View>
            </View>
            {/* Contenedor principal de los recuros globales */}
            <View style={estilosPlantilla.containerRecursosGlobalesSegundo}>
              {/* Entrada del tipo de dado de vida*/}
              <View style={estilosPlantilla.contendorInputsPadre}>
                <Text style={estilosPlantilla.textoTituloInput}>
                  Tipo de dado
                </Text>
                <TextInput
                  style={[
                    estilosGlobales.inputsGeneral,
                    estilosGlobales.inputTamanyoPequenyo,
                  ]}
                  value={datosPersonaje.tipoDado}
                  onChangeText={(entrada) =>
                    setDatosPersonaje({ ...datosPersonaje, tipoDado: entrada })
                  }
                ></TextInput>
              </View>
              {/* Puntos de golpe máximos */}
              <View style={estilosPlantilla.contendorInputsPadre}>
                <Text style={estilosPlantilla.textoTituloInput}>
                  Puntos de golpe máximos
                </Text>
                <TextInput
                  style={[
                    estilosGlobales.inputsGeneral,
                    estilosGlobales.inputTamanyoPequenyo,
                  ]}
                  keyboardType="numeric"
                  value={datosPersonaje.puntosGolpeMaximos}
                  onChangeText={(entrada) =>
                    setDatosPersonaje({
                      ...datosPersonaje,
                      puntosGolpeMaximos: Number(entrada),
                    })
                  }
                ></TextInput>
              </View>
              {/* Puntos de golpe actuales */}
              <View style={estilosPlantilla.contendorInputsPadre}>
                <Text style={estilosPlantilla.textoTituloInput}>
                  Puntos de golpe actuales
                </Text>
                <TextInput
                  style={[
                    estilosGlobales.inputsGeneral,
                    estilosGlobales.inputTamanyoPequenyo,
                  ]}
                  keyboardType="numeric"
                  value={datosPersonaje.puntosGolpeActuales}
                  onChangeText={(entrada) =>
                    setDatosPersonaje({
                      ...datosPersonaje,
                      puntosGolpeActuales: Number(entrada),
                    })
                  }
                ></TextInput>
              </View>
              {/* Puntos de golpe temporales */}
              <View style={estilosPlantilla.contendorInputsPadre}>
                <Text style={estilosPlantilla.textoTituloInput}>
                  Puntos de golpe temporales
                </Text>
                <TextInput
                  style={[
                    estilosGlobales.inputsGeneral,
                    estilosGlobales.inputTamanyoPequenyo,
                  ]}
                  keyboardType="numeric"
                  value={datosPersonaje.puntosGolpeTemporales}
                  onChangeText={(entrada) =>
                    setDatosPersonaje({
                      ...datosPersonaje,
                      puntosGolpeTemporales: Number(entrada),
                    })
                  }
                ></TextInput>
              </View>
              {/* Clase de armadura */}
              <View style={estilosPlantilla.contendorInputsPadre}>
                <Text style={estilosPlantilla.textoTituloInput}>
                  Clase de armadura
                </Text>
                <TextInput
                  style={[
                    estilosGlobales.inputsGeneral,
                    estilosGlobales.inputTamanyoPequenyo,
                  ]}
                  keyboardType="numeric"
                  value={datosPersonaje.claseArmadura}
                  onChangeText={(entrada) =>
                    setDatosPersonaje({
                      ...datosPersonaje,
                      claseArmadura: Number(entrada),
                    })
                  }
                ></TextInput>
              </View>
              {/* Iniciativa */}
              <View style={estilosPlantilla.contendorInputsPadre}>
                <Text style={estilosPlantilla.textoTituloInput}>
                  Iniciativa
                </Text>
                <TextInput
                  style={[
                    estilosGlobales.inputsGeneral,
                    estilosGlobales.inputTamanyoPequenyo,
                  ]}
                  // keyboardType="numeric"
                  value={datosPersonaje.iniciativa}
                  onChangeText={(entrada) =>
                    setDatosPersonaje({
                      ...datosPersonaje,
                      iniciativa: entrada,
                    })
                  }
                ></TextInput>
              </View>
              {/* Velocidad de movimiento */}
              <View style={estilosPlantilla.contendorInputsPadre}>
                <Text style={estilosPlantilla.textoTituloInput}>
                  Velocidad de movimiento
                </Text>
                <TextInput
                  style={[
                    estilosGlobales.inputsGeneral,
                    estilosGlobales.inputTamanyoPequenyo,
                  ]}
                  keyboardType="numeric"
                  value={datosPersonaje.velocidad}
                  onChangeText={(entrada) =>
                    setDatosPersonaje({
                      ...datosPersonaje,
                      velocidad: Number(entrada),
                    })
                  }
                ></TextInput>
              </View>
              {/* Cd de salvación de muerte superada */}
              <View style={estilosPlantilla.contendorInputsPadre}>
                <Text style={estilosPlantilla.textoTituloInput}>
                  Salvación de muerte superada
                </Text>
                <TextInput
                  style={[
                    estilosGlobales.inputsGeneral,
                    estilosGlobales.inputTamanyoPequenyo,
                  ]}
                  keyboardType="numeric"
                  value={datosPersonaje.salvacionMuerteSuperada}
                  onChangeText={(entrada) =>
                    setDatosPersonaje({
                      ...datosPersonaje,
                      salvacionMuerteSuperada: Number(entrada),
                    })
                  }
                ></TextInput>
              </View>
              {/* Cd de salvación de muerte fallido */}
              <View style={estilosPlantilla.contendorInputsPadre}>
                <Text style={estilosPlantilla.textoTituloInput}>
                  Salvación de muerte fallida
                </Text>
                <TextInput
                  style={[
                    estilosGlobales.inputsGeneral,
                    estilosGlobales.inputTamanyoPequenyo,
                  ]}
                  keyboardType="numeric"
                  value={datosPersonaje.salvacionMuerteFallida}
                  onChangeText={(entrada) =>
                    setDatosPersonaje({
                      ...datosPersonaje,
                      salvacionMuerteFallida: Number(entrada),
                    })
                  }
                ></TextInput>
              </View>
            </View>
          </View>
          {/* Contenedor secundario que desplegará los recursos especificos de cada clase */}
          <View style={estilosPlantilla.containerRecursosEspecificos}>
            {/* Evaluación de la clase escogida para el deespliege de los inputs */}
            {/* Bárbaro */}
            {clase === "Bárbaro" && (
              <InputBarbaro
                datosBarbaro={datosEspecificos.barbaro}
                setDatosBarbaro={(
                  nuevosDatos: typeof datosEspecificos.barbaro,
                ) => {
                  setDatosEspecificos({
                    ...datosEspecificos,
                    barbaro: nuevosDatos,
                  });
                }}
              />
            )}
            {/* Bardo */}
            {clase === "Bardo" && (
              <InputBardo
                datosBardo={datosEspecificos.bardo}
                setDatosBardo={(nuevosDatos: typeof datosEspecificos.bardo) => {
                  setDatosEspecificos({
                    ...datosEspecificos,
                    bardo: nuevosDatos,
                  });
                }}
              />
            )}
            {/* Brujo */}
            {clase === "Brujo" && (
              <InputBrujo
                datosBrujo={datosEspecificos.brujo}
                setDatosBrujo={(nuevosDatos: typeof datosEspecificos.brujo) => {
                  setDatosEspecificos({
                    ...datosEspecificos,
                    brujo: nuevosDatos,
                  });
                }}
              />
            )}
            {/* Clérigo */}
            {clase === "Clérigo" && (
              <InputClerigo
                datosClerigo={datosEspecificos.clerigo}
                setDatosClerigo={(
                  nuevosDatos: typeof datosEspecificos.clerigo,
                ) => {
                  setDatosEspecificos({
                    ...datosEspecificos,
                    clerigo: nuevosDatos,
                  });
                }}
              />
            )}
            {/* Druida */}
            {clase === "Druida" && (
              <InputDruida
                datosDruida={datosEspecificos.druida}
                setDatosDruida={(
                  nuevosDatos: typeof datosEspecificos.druida,
                ) => {
                  setDatosEspecificos({
                    ...datosEspecificos,
                    druida: nuevosDatos,
                  });
                }}
              />
            )}
            {/* Explorador */}
            {clase === "Explorador" && (
              <InputExplorador
                datosExplorador={datosEspecificos.explorador}
                setDatosExplorador={(
                  nuevosDatos: typeof datosEspecificos.explorador,
                ) => {
                  setDatosEspecificos({
                    ...datosEspecificos,
                    explorador: nuevosDatos,
                  });
                }}
              />
            )}
            {/* Guerrero */}
            {clase === "Guerrero" && (
              <InputGuerrero
                datosGuerrero={datosEspecificos.guerrero}
                setDatosGuerrero={(
                  nuevosDatos: typeof datosEspecificos.guerrero,
                ) => {
                  setDatosEspecificos({
                    ...datosEspecificos,
                    guerrero: nuevosDatos,
                  });
                }}
              />
            )}
            {/* Hechicero */}
            {clase === "Hechicero" && (
              <InputHechicero
                datosHechicero={datosEspecificos.hechicero}
                setDatosHechicero={(
                  nuevosDatos: typeof datosEspecificos.hechicero,
                ) => {
                  setDatosEspecificos({
                    ...datosEspecificos,
                    hechicero: nuevosDatos,
                  });
                }}
              />
            )}
            {/* Mago */}
            {clase === "Mago" && (
              <InputMago
                datosMago={datosEspecificos.mago}
                setDatosMago={(nuevosDatos: typeof datosEspecificos.mago) => {
                  setDatosEspecificos({
                    ...datosEspecificos,
                    mago: nuevosDatos,
                  });
                }}
              />
            )}
            {/* Monje */}
            {clase === "Monje" && (
              <InputMonje
                datosMonje={datosEspecificos.monje}
                setDatosMonje={(nuevosDatos: typeof datosEspecificos.monje) => {
                  setDatosEspecificos({
                    ...datosEspecificos,
                    monje: nuevosDatos,
                  });
                }}
              />
            )}
            {/* Paladin */}
            {clase === "Paladín" && (
              <InputPaladin
                datosPaladin={datosEspecificos.paladin}
                setDatosPaladin={(
                  nuevosDatos: typeof datosEspecificos.paladin,
                ) => {
                  setDatosEspecificos({
                    ...datosEspecificos,
                    paladin: nuevosDatos,
                  });
                }}
              />
            )}
            {/* Pícaro */}
            {clase === "Pícaro" && (
              <InputPicaro
                datosPicaro={datosEspecificos.picaro}
                setDatosPicaro={(
                  nuevosDatos: typeof datosEspecificos.picaro,
                ) => {
                  setDatosEspecificos({
                    ...datosEspecificos,
                    picaro: nuevosDatos,
                  });
                }}
              />
            )}
          </View>
          {/* Conentedor terciario donde se desplegará los inputs añadidos por el jugador que suplan las necesidades del multiclase */}

          {/* Contenedor que alamcenará los estados alterados que puede sufrir el personaje */}
          <View>
            <Text
              style={[
                estilosPlantilla.textoTituloInput,
                estilosPlantilla.tituloSeccion,
              ]}
            >
              Estados alterados
            </Text>
            <View style={estilosPlantilla.contenedorEstadosAlterados}>
              {Object.entries(estadosAlterados).map(([estado, activo]) => (
                <Pressable
                  key={estado}
                  style={[
                    estilosPlantilla.botonesEstados,
                    { backgroundColor: activo ? "#FF4D4A" : "#25292e" },
                  ]}
                  onPress={() => {
                    setEstadosAlterados({
                      ...estadosAlterados,
                      [estado]: !activo,
                    });
                    estadoSonido.seekTo(0);
                    estadoSonido.play();
                  }}
                >
                  <Text
                    style={[
                      estilosPlantilla.textoCuerpoInput,
                      { color: activo ? "#000000" : "#FFF" },
                    ]}
                  >
                    {estado.charAt(0).toUpperCase() + estado.slice(1)}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const estilosPlantilla = StyleSheet.create({
  containerBody: {
    flex: 1,
    backgroundColor: "#25292e",
    paddingHorizontal: 5,
    // borderWidth: 1,
    // borderBlockColor: "red",
    margin: "auto",
    // justifyContent: "center",
    // alignItems: "center",
  },
  containerRecursosGlobales: {
    // borderWidth: 1,
    // borderColor: "red",
    flex: 1,
    width: "100%",
  },
  containerRecursosGlobalesPrimero: {
    flexDirection: "row",
    paddingBottom: 10,
    width: "100%",
    // borderWidth: 1,
    // borderColor: "red",
  },
  containerRecursosGlobalesSegundo: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingBottom: 10,
    justifyContent: "center",
  },
  // containerNombreNivel: {
  //   width: "45%",
  // },
  containerRecursosGlobalesPrimeroHijo: {
    flexDirection: "row",
    // borderWidth: 1,
    // borderBlockColor: "pink",
  },
  containerRecursosEspecificos: {
    flexDirection: "row",
    flexWrap: "wrap",
    width: "100%",
  },
  escudoArquetipo: {
    width: 150,
    height: 150,
    marginHorizontal: 10,
    backgroundColor: "#FFFFFF",
  },
  contendorInputsPadre: {
    width: "30%",
    alignContent: "center",
    alignItems: "center",
    justifyContent: "flex-end",
  },
  containerBotones: {
    flexDirection: "column",
    alignItems: "center",
  },
  botones: {
    flexDirection: "row",
    flexWrap: "nowrap",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    padding: 5,
    margin: 5,
    height: 50,
    borderWidth: 1,
    width: 150,
  },
  botonGuardar: {
    backgroundColor: "#FFFD33D",
    borderColor: "#4AB3FF",
  },
  botonBorrar: {
    borderColor: "#FF4D4A",
  },
  botonesTexto: {
    color: estilosGlobales.Inicio.texto,
  },
  botonesIconos: {
    color: estilosGlobales.Inicio.texto,
  },
  nombreClase: {
    textAlign: "center",
    color: "#fff",
    height: 35,
    fontFamily: estilosGlobales.Inicio.encabezados,
    fontSize: estilosGlobales.Inicio.fontSizeH2,
  },
  tituloSeccion: {
    fontSize: estilosGlobales.Inicio.fontSizeH3,
  },
  textoTituloInput: {
    textAlign: "center",
    color: "#fff",
    height: 35,
    fontFamily: estilosGlobales.Inicio.encabezados,
    fontSize: estilosGlobales.Inicio.fontSizeSubtexto,
    // borderWidth: 1,
    // borderColor: "yellow",
  },
  textoCuerpoInput: {
    fontFamily: estilosGlobales.Inicio.cuerposTexto,
    textAlign: "center",
    fontSize: estilosGlobales.Inicio.fontSizeSubtexto,
    justifyContent: "center",
  },
  contenedorEstadosAlterados: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 5,
    paddingBottom: 100,
    justifyContent: "center",
  },
  botonesEstados: {
    width: "30%",
    alignItems: "center",
    justifyContent: "center",
    height: "20%",
    borderWidth: 1,
    borderColor: "#FFF",
  },
});
