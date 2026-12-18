// Importación de bibliotecas y modulos de react native
import { StyleSheet, Text, TextInput, View } from "react-native";
// Importacion del objeto estilos globales
import { estilosGlobales } from "@/constants/estilos_globales";
// Funcion principal
export default function InputGuerrero({
  datosGuerrero,
  setDatosGuerrero,
}: any) {
  return (
    <View style={[estilos.containerRecursosGlobalesSegundo]}>
      {/* Acción súbita */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>Acción súbita</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoPequenyo,
          ]}
          keyboardType="numeric"
          value={datosGuerrero.accionSubita}
          onChangeText={(valor) => {
            setDatosGuerrero({ ...datosGuerrero, accionSubita: Number(valor) });
          }}
        ></TextInput>
      </View>
      {/* Indomito */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>Indomito</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoPequenyo,
          ]}
          value={datosGuerrero.indomito}
          keyboardType="numeric"
          onChangeText={(valor) => {
            setDatosGuerrero({
              ...datosGuerrero,
              indomito: Number(valor),
            });
          }}
        ></TextInput>
      </View>
      {/* Segundo aliento */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>Segundo aliento</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoPequenyo,
          ]}
          value={datosGuerrero.segundoAliento}
          keyboardType="numeric"
          onChangeText={(valor) => {
            setDatosGuerrero({
              ...datosGuerrero,
              segundoAliento: Number(valor),
            });
          }}
        ></TextInput>
      </View>
      {/* Armas */}
      <View>
        <Text style={[estilos.textoTituloInput, estilos.tituloSeccion]}>
          Armas
        </Text>
        <View style={estilos.containerRecursosArmas}>
          <TextInput
            style={[
              estilosGlobales.inputsGeneral,
              estilosGlobales.inputTamanyoMediano,
            ]}
            placeholder="Arma"
            value={datosGuerrero.nombreArmaUno}
            onChangeText={(valor) => {
              setDatosGuerrero({
                ...datosGuerrero,
                nombreArmaUno: valor,
              });
            }}
          ></TextInput>
          <TextInput
            style={[
              estilosGlobales.inputsGeneral,
              estilosGlobales.inputTamanyoMediano,
            ]}
            placeholder="T.Daño"
            value={datosGuerrero.tipoDanyoUno}
            onChangeText={(valor) => {
              setDatosGuerrero({
                ...datosGuerrero,
                tipoDanyoUno: valor,
              });
            }}
          ></TextInput>
          <TextInput
            style={[
              estilosGlobales.inputsGeneral,
              estilosGlobales.inputTamanyoMediano,
            ]}
            placeholder="Bon.Ataque"
            value={datosGuerrero.bonificadorDaAtaqueUno}
            onChangeText={(valor) => {
              setDatosGuerrero({
                ...datosGuerrero,
                bonificadorDaAtaqueUno: valor,
              });
            }}
          ></TextInput>
        </View>
        <View style={estilos.containerRecursosArmas}>
          <TextInput
            style={[
              estilosGlobales.inputsGeneral,
              estilosGlobales.inputTamanyoMediano,
            ]}
            placeholder="Arma"
            value={datosGuerrero.nombreArmaDos}
            onChangeText={(valor) => {
              setDatosGuerrero({
                ...datosGuerrero,
                nombreArmaDos: valor,
              });
            }}
          ></TextInput>
          <TextInput
            style={[
              estilosGlobales.inputsGeneral,
              estilosGlobales.inputTamanyoMediano,
            ]}
            placeholder="T.Daño"
            value={datosGuerrero.tipoDanyoDos}
            onChangeText={(valor) => {
              setDatosGuerrero({
                ...datosGuerrero,
                tipoDanyoDos: valor,
              });
            }}
          ></TextInput>
          <TextInput
            style={[
              estilosGlobales.inputsGeneral,
              estilosGlobales.inputTamanyoMediano,
            ]}
            placeholder="Bon.Ataque"
            value={datosGuerrero.bonificadorDaAtaqueDos}
            onChangeText={(valor) => {
              setDatosGuerrero({
                ...datosGuerrero,
                bonificadorDaAtaqueDos: valor,
              });
            }}
          ></TextInput>
        </View>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  containerRecursosGlobalesSegundo: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingBottom: 10,
    width: "100%",
    justifyContent: "center",
  },
  containerRecursosArmas: {
    flexDirection: "row",
  },
  textoTituloInput: {
    textAlign: "center",
    color: "#fff",
    height: 35,
    fontFamily: estilosGlobales.Inicio.cuerposTexto,
    // borderWidth: 1,
    // borderColor: "yellow",
  },
  tituloSeccion: {
    fontSize: estilosGlobales.Inicio.fontSizeH3,
  },
  contendorInputsPadre: {
    width: "30%",
    alignContent: "center",
    alignItems: "center",
    justifyContent: "flex-end",
  },
});
