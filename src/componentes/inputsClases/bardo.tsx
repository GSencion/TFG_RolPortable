// Importación de bibliotecas y modulos de react native
import { StyleSheet, Text, TextInput, View } from "react-native";
// Importacion del objeto clases
import { estilosGlobales } from "@/constants/estilos_globales";
// Funcion principal
export default function InputBardo({ datosBardo, setDatosBardo }: any) {
  return (
    <View style={[estilos.containerRecursosGlobalesSegundo]}>
      {/* Inspiración bárdica */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>Inspiración bárdica</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoPequenyo,
          ]}
          keyboardType="numeric"
          value={String(datosBardo.inspiracionBardica)}
          onChangeText={(valor) => {
            setDatosBardo({ ...datosBardo, inspiracionBardica: Number(valor) });
          }}
        ></TextInput>
      </View>
      {/* Canalizador arcano */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={[estilos.textoTituloInput]}>Canalizador Arcano</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoPequenyo,
          ]}
          value={datosBardo.canalizadorArcano}
          onChangeText={(valor) => {
            setDatosBardo({ ...datosBardo, canalizadorArcano: valor });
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
          keyboardType="numeric"
          value={datosBardo.bonificadorAtaqueConjuro}
          onChangeText={(valor) => {
            setDatosBardo({
              ...datosBardo,
              bonificadorAtaqueConjuro: Number(valor),
            });
          }}
        ></TextInput>
      </View>
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={[estilos.textoTituloInput]}>
          CD de salvación de conjuro
        </Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoPequenyo,
          ]}
          keyboardType="numeric"
          value={datosBardo.cdSalvacionConjuro}
          onChangeText={(valor) => {
            setDatosBardo({ ...datosBardo, cdSalvacionConjuro: Number(valor) });
          }}
        ></TextInput>
      </View>
      {/* Espacios de conjuro */}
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
              value={datosBardo.espacioConjuroNivelUno}
              onChangeText={(valor) => {
                setDatosBardo({
                  ...datosBardo,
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
              value={datosBardo.espacioConjuroNivelDos}
              onChangeText={(valor) => {
                setDatosBardo({
                  ...datosBardo,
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
              value={datosBardo.espacioConjuroNivelTres}
              onChangeText={(valor) => {
                setDatosBardo({
                  ...datosBardo,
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
              value={datosBardo.espacioConjuroNivelCuatro}
              onChangeText={(valor) => {
                setDatosBardo({
                  ...datosBardo,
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
              value={datosBardo.espacioConjuroNivelCinco}
              onChangeText={(valor) => {
                setDatosBardo({
                  ...datosBardo,
                  espacioConjuroNivelCinco: Number(valor),
                });
              }}
            ></TextInput>
          </View>
          <View>
            <Text style={[estilos.textoTituloInput]}>6</Text>
            <TextInput
              style={[
                estilosGlobales.inputsGeneral,
                estilosGlobales.inputTamanyoPequenyo,
              ]}
              keyboardType="numeric"
              value={datosBardo.espacioConjuroNivelSeis}
              onChangeText={(valor) => {
                setDatosBardo({
                  ...datosBardo,
                  espacioConjuroNivelSeis: Number(valor),
                });
              }}
            ></TextInput>
          </View>
          <View>
            <Text style={[estilos.textoTituloInput]}>7</Text>
            <TextInput
              style={[
                estilosGlobales.inputsGeneral,
                estilosGlobales.inputTamanyoPequenyo,
              ]}
              keyboardType="numeric"
              value={datosBardo.espacioConjuroNivelSiete}
              onChangeText={(valor) => {
                setDatosBardo({
                  ...datosBardo,
                  espacioConjuroNivelSiete: Number(valor),
                });
              }}
            ></TextInput>
          </View>
          <View>
            <Text style={[estilos.textoTituloInput]}>8</Text>
            <TextInput
              style={[
                estilosGlobales.inputsGeneral,
                estilosGlobales.inputTamanyoPequenyo,
              ]}
              keyboardType="numeric"
              value={datosBardo.espacioConjuroNivelOcho}
              onChangeText={(valor) => {
                setDatosBardo({
                  ...datosBardo,
                  espacioConjuroNivelOcho: Number(valor),
                });
              }}
            ></TextInput>
          </View>
          <View>
            <Text style={[estilos.textoTituloInput]}>9</Text>
            <TextInput
              style={[
                estilosGlobales.inputsGeneral,
                estilosGlobales.inputTamanyoPequenyo,
              ]}
              keyboardType="numeric"
              value={datosBardo.espacioConjuroNivelNueve}
              onChangeText={(valor) => {
                setDatosBardo({
                  ...datosBardo,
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
