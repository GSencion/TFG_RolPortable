// Importación de bibliotecas y modulos de react native
import { StyleSheet, Text, TextInput, View } from "react-native";
// Importacion del objeto clases
import { estilosGlobales } from "@/constants/estilos_globales";
// Funcion principal
export default function InputHechicero({
  datosHechicero,
  setDatosHechicero,
}: any) {
  return (
    <View style={[estilos.containerRecursosGlobalesSegundo]}>
      {/* Tipo de hechicería */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>Tipo de hechicería</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoMediano,
          ]}
          value={String(datosHechicero.tipoDeHechiceria)}
          onChangeText={(valor) => {
            setDatosHechicero({
              ...datosHechicero,
              tipoDeHechiceria: valor,
            });
          }}
        ></TextInput>
      </View>
      {/* Puntos de hechicería */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>Puntos de hechicería</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoPequenyo,
          ]}
          value={String(datosHechicero.puntosDeHechiceria)}
          onChangeText={(valor) => {
            setDatosHechicero({ ...datosHechicero, puntosDeHechiceria: valor });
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
          value={datosHechicero.bonficadorAtaqueConjuro}
          keyboardType="numeric"
          onChangeText={(valor) => {
            setDatosHechicero({
              ...datosHechicero,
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
          value={String(datosHechicero.cdSalvacionConjuro)}
          keyboardType="numeric"
          onChangeText={(valor) => {
            setDatosHechicero({
              ...datosHechicero,
              cdSalvacionConjuro: Number(valor),
            });
          }}
        ></TextInput>
      </View>
      {/* Espacio de conjuros */}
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
              value={datosHechicero.espacioConjuroNivelUno}
              onChangeText={(valor) => {
                setDatosHechicero({
                  ...datosHechicero,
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
              value={datosHechicero.espacioConjuroNivelDos}
              onChangeText={(valor) => {
                setDatosHechicero({
                  ...datosHechicero,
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
              value={datosHechicero.espacioConjuroNivelTres}
              onChangeText={(valor) => {
                setDatosHechicero({
                  ...datosHechicero,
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
              value={datosHechicero.espacioConjuroNivelCuatro}
              onChangeText={(valor) => {
                setDatosHechicero({
                  ...datosHechicero,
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
              value={datosHechicero.espacioConjuroNivelCinco}
              onChangeText={(valor) => {
                setDatosHechicero({
                  ...datosHechicero,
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
              value={datosHechicero.espacioConjuroNivelSeis}
              onChangeText={(valor) => {
                setDatosHechicero({
                  ...datosHechicero,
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
              value={datosHechicero.espacioConjuroNivelSiete}
              onChangeText={(valor) => {
                setDatosHechicero({
                  ...datosHechicero,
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
              value={datosHechicero.espacioConjuroNivelOcho}
              onChangeText={(valor) => {
                setDatosHechicero({
                  ...datosHechicero,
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
              value={datosHechicero.espacioConjuroNivelNueve}
              onChangeText={(valor) => {
                setDatosHechicero({
                  ...datosHechicero,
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
