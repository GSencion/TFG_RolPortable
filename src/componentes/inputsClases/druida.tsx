// Importación de bibliotecas y modulos de react native
import { StyleSheet, Text, TextInput, View } from "react-native";
// Importacion del objeto clases
import { estilosGlobales } from "@/constants/estilos_globales";
// Funcion principal
export default function InputDruida({ datosDruida, setDatosDruida }: any) {
  return (
    <View style={[estilos.containerRecursosGlobalesSegundo]}>
      {/* Cargas de forma salvaje */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>Cargas de forma salvaje</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoPequenyo,
          ]}
          value={String(datosDruida.cargasFormaSalvaje)}
          onChangeText={(valor) => {
            setDatosDruida({
              ...datosDruida,
              cargasFormaSalvaje: valor,
            });
          }}
        ></TextInput>
      </View>
      {/* Puntos de golpe forma salvaje */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>
          Puntos de golpe forma salvaje
        </Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoPequenyo,
          ]}
          value={String(datosDruida.puntosDeGolpeFormaSalvaje)}
          onChangeText={(valor) => {
            setDatosDruida({
              ...datosDruida,
              puntosDeGolpeFormaSalvaje: valor,
            });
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
          value={datosDruida.bonficadorAtaqueConjuro}
          keyboardType="numeric"
          onChangeText={(valor) => {
            setDatosDruida({
              ...datosDruida,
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
          value={String(datosDruida.cdSalvacionConjuro)}
          keyboardType="numeric"
          onChangeText={(valor) => {
            setDatosDruida({
              ...datosDruida,
              cdSalvacionConjuro: Number(valor),
            });
          }}
        ></TextInput>
      </View>
      {/* Nivel de conjuros */}
      <View>
        <Text style={[estilos.textoTituloInput, estilos.tituloSeccion]}>
          Espacios de conjuro
        </Text>
        <View style={[estilos.containerRecursosConjuros]}>
          <View>
            <Text style={estilos.textoTituloInput}>1</Text>
            <TextInput
              style={[
                estilosGlobales.inputsGeneral,
                estilosGlobales.inputTamanyoPequenyo,
              ]}
              keyboardType="numeric"
              value={datosDruida.espacioConjuroNivelUno}
              onChangeText={(valor) => {
                setDatosDruida({
                  ...datosDruida,
                  espacioConjuroNivelUno: Number(valor),
                });
              }}
            ></TextInput>
          </View>
          <View>
            <Text style={estilos.textoTituloInput}>2</Text>
            <TextInput
              style={[
                estilosGlobales.inputsGeneral,
                estilosGlobales.inputTamanyoPequenyo,
              ]}
              keyboardType="numeric"
              value={datosDruida.espacioConjuroNivelDos}
              onChangeText={(valor) => {
                setDatosDruida({
                  ...datosDruida,
                  espacioConjuroNivelDos: Number(valor),
                });
              }}
            ></TextInput>
          </View>
          <View>
            <Text style={estilos.textoTituloInput}>3</Text>
            <TextInput
              style={[
                estilosGlobales.inputsGeneral,
                estilosGlobales.inputTamanyoPequenyo,
              ]}
              keyboardType="numeric"
              value={datosDruida.espacioConjuroNivelTres}
              onChangeText={(valor) => {
                setDatosDruida({
                  ...datosDruida,
                  espacioConjuroNivelTres: Number(valor),
                });
              }}
            ></TextInput>
          </View>
          <View>
            <Text style={estilos.textoTituloInput}>4</Text>
            <TextInput
              style={[
                estilosGlobales.inputsGeneral,
                estilosGlobales.inputTamanyoPequenyo,
              ]}
              keyboardType="numeric"
              value={datosDruida.espacioConjuroNivelCuatro}
              onChangeText={(valor) => {
                setDatosDruida({
                  ...datosDruida,
                  espacioConjuroNivelCuatro: Number(valor),
                });
              }}
            ></TextInput>
          </View>
          <View>
            <Text style={estilos.textoTituloInput}>5</Text>
            <TextInput
              style={[
                estilosGlobales.inputsGeneral,
                estilosGlobales.inputTamanyoPequenyo,
              ]}
              keyboardType="numeric"
              value={datosDruida.espacioConjuroNivelCinco}
              onChangeText={(valor) => {
                setDatosDruida({
                  ...datosDruida,
                  espacioConjuroNivelCinco: Number(valor),
                });
              }}
            ></TextInput>
          </View>
          <View>
            <Text style={estilos.textoTituloInput}>6</Text>
            <TextInput
              style={[
                estilosGlobales.inputsGeneral,
                estilosGlobales.inputTamanyoPequenyo,
              ]}
              keyboardType="numeric"
              value={datosDruida.espacioConjuroNivelSeis}
              onChangeText={(valor) => {
                setDatosDruida({
                  ...datosDruida,
                  espacioConjuroNivelSeis: Number(valor),
                });
              }}
            ></TextInput>
          </View>
          <View>
            <Text style={estilos.textoTituloInput}>7</Text>
            <TextInput
              style={[
                estilosGlobales.inputsGeneral,
                estilosGlobales.inputTamanyoPequenyo,
              ]}
              keyboardType="numeric"
              value={datosDruida.espacioConjuroNivelSiete}
              onChangeText={(valor) => {
                setDatosDruida({
                  ...datosDruida,
                  espacioConjuroNivelSiete: Number(valor),
                });
              }}
            ></TextInput>
          </View>
          <View>
            <Text style={estilos.textoTituloInput}>8</Text>
            <TextInput
              style={[
                estilosGlobales.inputsGeneral,
                estilosGlobales.inputTamanyoPequenyo,
              ]}
              keyboardType="numeric"
              value={datosDruida.espacioConjuroNivelOcho}
              onChangeText={(valor) => {
                setDatosDruida({
                  ...datosDruida,
                  espacioConjuroNivelOcho: Number(valor),
                });
              }}
            ></TextInput>
          </View>
          <View>
            <Text style={estilos.textoTituloInput}>9</Text>
            <TextInput
              style={[
                estilosGlobales.inputsGeneral,
                estilosGlobales.inputTamanyoPequenyo,
              ]}
              keyboardType="numeric"
              value={datosDruida.espacioConjuroNivelNueve}
              onChangeText={(valor) => {
                setDatosDruida({
                  ...datosDruida,
                  espacioConjuroNivelNueve: Number(valor),
                });
              }}
            ></TextInput>
          </View>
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
