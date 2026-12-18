// Importación de bibliotecas y modulos de react native
import { StyleSheet, Text, TextInput, View } from "react-native";
// Importacion del objeto clases
import { estilosGlobales } from "@/constants/estilos_globales";
// Funcion principal
export default function InputPaladin({ datosPaladin, setDatosPaladin }: any) {
  return (
    <View style={[estilos.containerRecursosGlobalesSegundo]}>
      {/* Imponer las manos */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>Imponer las manos</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoPequenyo,
          ]}
          value={datosPaladin.imponerLasManos}
          onChangeText={(valor) => {
            setDatosPaladin({
              ...datosPaladin,
              imponerLasManos: Number(valor),
            });
          }}
        ></TextInput>
      </View>
      {/* Canalizar la divinidad */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>Canalizar la divinidad</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoPequenyo,
          ]}
          value={datosPaladin.canalizarDivinidad}
          onChangeText={(valor) => {
            setDatosPaladin({
              ...datosPaladin,
              canalizarDivinidad: Number(valor),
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
          value={datosPaladin.bonficadorAtaqueConjuro}
          keyboardType="numeric"
          onChangeText={(valor) => {
            setDatosPaladin({
              ...datosPaladin,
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
          value={String(datosPaladin.cdSalvacionConjuro)}
          keyboardType="numeric"
          onChangeText={(valor) => {
            setDatosPaladin({
              ...datosPaladin,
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
            <Text style={[estilos.textoTituloInput]}>1</Text>
            <TextInput
              style={[
                estilosGlobales.inputsGeneral,
                estilosGlobales.inputTamanyoPequenyo,
              ]}
              keyboardType="numeric"
              value={datosPaladin.espacioConjuroNivelUno}
              onChangeText={(valor) => {
                setDatosPaladin({
                  ...datosPaladin,
                  espacioConjuroNivelUno: Number(valor),
                });
              }}
            ></TextInput>
          </View>
          <View>
            <Text style={[estilos.textoTituloInput]}>2</Text>
            <TextInput
              style={[
                estilosGlobales.inputsGeneral,
                estilosGlobales.inputTamanyoPequenyo,
              ]}
              keyboardType="numeric"
              value={datosPaladin.espacioConjuroNivelDos}
              onChangeText={(valor) => {
                setDatosPaladin({
                  ...datosPaladin,
                  espacioConjuroNivelDos: Number(valor),
                });
              }}
            ></TextInput>
          </View>
          <View>
            <Text style={[estilos.textoTituloInput]}>3</Text>
            <TextInput
              style={[
                estilosGlobales.inputsGeneral,
                estilosGlobales.inputTamanyoPequenyo,
              ]}
              keyboardType="numeric"
              value={datosPaladin.espacioConjuroNivelTres}
              onChangeText={(valor) => {
                setDatosPaladin({
                  ...datosPaladin,
                  espacioConjuroNivelTres: Number(valor),
                });
              }}
            ></TextInput>
          </View>
          <View>
            <Text style={[estilos.textoTituloInput]}>4</Text>
            <TextInput
              style={[
                estilosGlobales.inputsGeneral,
                estilosGlobales.inputTamanyoPequenyo,
              ]}
              keyboardType="numeric"
              value={datosPaladin.espacioConjuroNivelCuatro}
              onChangeText={(valor) => {
                setDatosPaladin({
                  ...datosPaladin,
                  espacioConjuroNivelCuatro: Number(valor),
                });
              }}
            ></TextInput>
          </View>
          <View>
            <Text style={[estilos.textoTituloInput]}>5</Text>
            <TextInput
              style={[
                estilosGlobales.inputsGeneral,
                estilosGlobales.inputTamanyoPequenyo,
              ]}
              keyboardType="numeric"
              value={datosPaladin.espacioConjuroNivelCinco}
              onChangeText={(valor) => {
                setDatosPaladin({
                  ...datosPaladin,
                  espacioConjuroNivelCinco: Number(valor),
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
