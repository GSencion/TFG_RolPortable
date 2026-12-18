// Importación de bibliotecas y modulos de react native
import { StyleSheet, Text, TextInput, View } from "react-native";
// Importacion del objeto estilos globales
import { estilosGlobales } from "@/constants/estilos_globales";
// Funcion principal
export default function InputPicaro({ datosPicaro, setDatosPicaro }: any) {
  return (
    <View style={[estilos.containerRecursosGlobalesSegundo]}>
      {/* Dado ataque furtivo */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>Dado ataque furtivo</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoMediano,
          ]}
          value={String(datosPicaro.dadoAtaqueFurtivo)}
          onChangeText={(valor) => {
            setDatosPicaro({
              ...datosPicaro,
              dadoAtaqueFurtivo: valor,
            });
          }}
        ></TextInput>
      </View>
      {/* Golpe de suerte */}
      <View>
        <Text style={estilos.textoTituloInput}>Golpe de suerte</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoPequenyo,
          ]}
          value={datosPicaro.golpeDeSuerte}
          keyboardType="numeric"
          onChangeText={(valor) => {
            setDatosPicaro({
              ...datosPicaro,
              golpeDeSuerte: Number(valor),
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
            value={datosPicaro.nombreArmaUno}
            onChangeText={(valor) => {
              setDatosPicaro({
                ...datosPicaro,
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
            value={datosPicaro.tipoDanyoUno}
            onChangeText={(valor) => {
              setDatosPicaro({
                ...datosPicaro,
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
            value={datosPicaro.bonificadorDaAtaqueUno}
            onChangeText={(valor) => {
              setDatosPicaro({
                ...datosPicaro,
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
            value={datosPicaro.nombreArmaDos}
            onChangeText={(valor) => {
              setDatosPicaro({
                ...datosPicaro,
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
            value={datosPicaro.tipoDanyoDos}
            onChangeText={(valor) => {
              setDatosPicaro({
                ...datosPicaro,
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
            value={datosPicaro.bonificadorDaAtaqueDos}
            onChangeText={(valor) => {
              setDatosPicaro({
                ...datosPicaro,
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
