// Importación de bibliotecas y modulos de react native
import { StyleSheet, Text, TextInput, View } from "react-native";
// Importacion del objeto estilos globales
import { estilosGlobales } from "@/constants/estilos_globales";
// Funcion principal
export default function InputBarbaro({ datosBarbaro, setDatosBarbaro }: any) {
  return (
    <View style={[estilos.containerRecursosGlobalesSegundo]}>
      {/* Cargas de furia */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>Cargas de furia</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoPequenyo,
          ]}
          keyboardType="numeric"
          value={datosBarbaro.cargasDeFuria}
          onChangeText={(valor) => {
            setDatosBarbaro({ ...datosBarbaro, cargasDeFuria: Number(valor) });
          }}
        ></TextInput>
      </View>
      {/* Ataque temerario */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>Ataque temerario</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoPequenyo,
          ]}
          value={datosBarbaro.ataqueTemerario}
          keyboardType="numeric"
          onChangeText={(valor) => {
            setDatosBarbaro({
              ...datosBarbaro,
              ataqueTemerario: Number(valor),
            });
          }}
        ></TextInput>
      </View>
      {/* Dado extra de furia */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>Dado extra de furia</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoPequenyo,
          ]}
          value={datosBarbaro.dadoDeFuria}
          keyboardType="numeric"
          onChangeText={(valor) => {
            setDatosBarbaro({
              ...datosBarbaro,
              dadoDeFuria: Number(valor),
            });
          }}
        ></TextInput>
      </View>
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
            value={datosBarbaro.nombreArmaUno}
            onChangeText={(valor) => {
              setDatosBarbaro({
                ...datosBarbaro,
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
            value={datosBarbaro.tipoDanyoUno}
            onChangeText={(valor) => {
              setDatosBarbaro({
                ...datosBarbaro,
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
            value={datosBarbaro.bonificadorDaAtaqueUno}
            onChangeText={(valor) => {
              setDatosBarbaro({
                ...datosBarbaro,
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
            value={datosBarbaro.nombreArmaDos}
            onChangeText={(valor) => {
              setDatosBarbaro({
                ...datosBarbaro,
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
            value={datosBarbaro.tipoDanyoDos}
            onChangeText={(valor) => {
              setDatosBarbaro({
                ...datosBarbaro,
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
            value={datosBarbaro.bonificadorDaAtaqueDos}
            onChangeText={(valor) => {
              setDatosBarbaro({
                ...datosBarbaro,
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
