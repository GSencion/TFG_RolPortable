// Importación de bibliotecas y modulos de react native
import { StyleSheet, Text, TextInput, View } from "react-native";
// Importacion del objeto clases
import { estilosGlobales } from "@/constants/estilos_globales";
// Funcion principal
export default function InputMago({ datosMago, setDatosMago }: any) {
  return (
    <View style={[estilos.containerRecursosGlobalesSegundo]}>
      {/* Recuperación arcana */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>Recuperación arcana</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoMediano,
          ]}
          value={String(datosMago.recuperacionArcana)}
          onChangeText={(valor) => {
            setDatosMago({
              ...datosMago,
              recuperacionArcana: valor,
            });
          }}
        ></TextInput>
      </View>
      {/* Maestria sobre conjuros */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>Maestria sobre conjuros</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoMediano,
          ]}
          value={String(datosMago.maestriaSobreConjuros)}
          onChangeText={(valor) => {
            setDatosMago({ ...datosMago, maestriaSobreConjuros: valor });
          }}
        ></TextInput>
      </View>
      {/* Conjuro caracteristicos */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>Conjuro caracteristicos</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoMediano,
          ]}
          value={String(datosMago.conjurosCaracteristicos)}
          onChangeText={(valor) => {
            setDatosMago({ ...datosMago, conjurosCaracteristicos: valor });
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
          value={datosMago.bonficadorAtaqueConjuro}
          keyboardType="numeric"
          onChangeText={(valor) => {
            setDatosMago({
              ...datosMago,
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
          value={String(datosMago.cdSalvacionConjuro)}
          keyboardType="numeric"
          onChangeText={(valor) => {
            setDatosMago({
              ...datosMago,
              cdSalvacionConjuro: Number(valor),
            });
          }}
        ></TextInput>
      </View>
      {/* Espacios de conjuros */}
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
              value={datosMago.espacioConjuroNivelUno}
              onChangeText={(valor) => {
                setDatosMago({
                  ...datosMago,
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
              value={datosMago.espacioConjuroNivelDos}
              onChangeText={(valor) => {
                setDatosMago({
                  ...datosMago,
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
              value={datosMago.espacioConjuroNivelTres}
              onChangeText={(valor) => {
                setDatosMago({
                  ...datosMago,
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
              value={datosMago.espacioConjuroNivelCuatro}
              onChangeText={(valor) => {
                setDatosMago({
                  ...datosMago,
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
              value={datosMago.espacioConjuroNivelCinco}
              onChangeText={(valor) => {
                setDatosMago({
                  ...datosMago,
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
              value={datosMago.espacioConjuroNivelSeis}
              onChangeText={(valor) => {
                setDatosMago({
                  ...datosMago,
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
              value={datosMago.espacioConjuroNivelSiete}
              onChangeText={(valor) => {
                setDatosMago({
                  ...datosMago,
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
              value={datosMago.espacioConjuroNivelOcho}
              onChangeText={(valor) => {
                setDatosMago({
                  ...datosMago,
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
              value={datosMago.espacioConjuroNivelNueve}
              onChangeText={(valor) => {
                setDatosMago({
                  ...datosMago,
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
