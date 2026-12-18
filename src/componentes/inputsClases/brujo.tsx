// Importación de bibliotecas y modulos de react native
import { StyleSheet, Text, TextInput, View } from "react-native";
// Importacion del objeto clases
import { estilosGlobales } from "@/constants/estilos_globales";
// Funcion principal
export default function InputBrujo({ datosBrujo, setDatosBrujo }: any) {
  return (
    <View style={[estilos.containerRecursosGlobalesSegundo]}>
      {/* Arcanum místico */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>Arcanum místico</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoMediano,
          ]}
          value={String(datosBrujo.arcanumMistico)}
          onChangeText={(valor) => {
            setDatosBrujo({ ...datosBrujo, arcanumMistico: valor });
          }}
        ></TextInput>
      </View>
      {/* Maestro sobrenarutal */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>Maestro sobrenatural</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoMediano,
          ]}
          value={String(datosBrujo.maestroSobrenatural)}
          onChangeText={(valor) => {
            setDatosBrujo({ ...datosBrujo, maestroSobrenatural: valor });
          }}
        ></TextInput>
      </View>
      {/* Bonificador de ataque de conjuro */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>
          Bonificador de ataque de conjuro
        </Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoPequenyo,
          ]}
          value={datosBrujo.bonificadorAtaqueConjuro}
          keyboardType="numeric"
          onChangeText={(valor) => {
            setDatosBrujo({
              ...datosBrujo,
              bonificadorAtaqueConjuro: Number(valor),
            });
          }}
        ></TextInput>
      </View>
      {/* Cd de salvación de conjuro */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>Cd de salvación de conjuro</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoPequenyo,
          ]}
          value={String(datosBrujo.cdSalvacionConjuro)}
          keyboardType="numeric"
          onChangeText={(valor) => {
            setDatosBrujo({
              ...datosBrujo,
              cdSalvacionConjuro: Number(valor),
            });
          }}
        ></TextInput>
      </View>
      {/* Nivel de conjuros */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>Nivel de conjuros</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoPequenyo,
          ]}
          value={String(datosBrujo.nivelDeConjuro)}
          keyboardType="numeric"
          onChangeText={(valor) => {
            setDatosBrujo({
              ...datosBrujo,
              nivelDeConjuro: Number(valor),
            });
          }}
        ></TextInput>
      </View>
      {/* Espacios de conjuro */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>Espacios de conjuro</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoPequenyo,
          ]}
          value={String(datosBrujo.espaciosDeConjuro)}
          keyboardType="numeric"
          onChangeText={(valor) => {
            setDatosBrujo({
              ...datosBrujo,
              espaciosDeConjuro: Number(valor),
            });
          }}
        ></TextInput>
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
  containerRecursosConjuros: {
    flexDirection: "row",
    flexWrap: "wrap",
    // borderWidth: 1,
    // borderColor: "red",
    justifyContent: "center",
    width: "100%",
  },
  textoTituloInput: {
    textAlign: "center",
    color: "#fff",
    height: 35,
    fontFamily: estilosGlobales.Inicio.cuerposTexto,
    // borderWidth: 1,
    // borderColor: "yellow",
  },
  contendorInputsPadre: {
    width: "30%",
    alignContent: "center",
    alignItems: "center",
    justifyContent: "flex-end",
  },
});
