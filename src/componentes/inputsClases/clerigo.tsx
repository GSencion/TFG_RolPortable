// Importación de bibliotecas y modulos de react native
import { StyleSheet, Text, TextInput, View } from "react-native";
// Importacion del objeto clases
import { estilosGlobales } from "@/constants/estilos_globales";
// Funcion principal
export default function InputClerigo({ datosClerigo, setDatosClerigo }: any) {
  return (
    <View style={[estilos.containerRecursosGlobalesSegundo]}>
      {/* Caracteristicas del dominio */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>
          Caracteristicas del dominio
        </Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoMediano,
          ]}
          value={String(datosClerigo.caracteristicasDelDominio)}
          onChangeText={(valor) => {
            setDatosClerigo({
              ...datosClerigo,
              caracteristicasDelDominio: valor,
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
          value={String(datosClerigo.canalizarDivinidad)}
          onChangeText={(valor) => {
            setDatosClerigo({ ...datosClerigo, canalizarDivinidad: valor });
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
          value={datosClerigo.bonficadorAtaqueConjuro}
          keyboardType="numeric"
          onChangeText={(valor) => {
            setDatosClerigo({
              ...datosClerigo,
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
          value={String(datosClerigo.cdSalvacionConjuro)}
          keyboardType="numeric"
          onChangeText={(valor) => {
            setDatosClerigo({
              ...datosClerigo,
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
              value={datosClerigo.espacioConjuroNivelUno}
              onChangeText={(valor) => {
                setDatosClerigo({
                  ...datosClerigo,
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
              value={datosClerigo.espacioConjuroNivelDos}
              onChangeText={(valor) => {
                setDatosClerigo({
                  ...datosClerigo,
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
              value={datosClerigo.espacioConjuroNivelTres}
              onChangeText={(valor) => {
                setDatosClerigo({
                  ...datosClerigo,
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
              value={datosClerigo.espacioConjuroNivelCuatro}
              onChangeText={(valor) => {
                setDatosClerigo({
                  ...datosClerigo,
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
              value={datosClerigo.espacioConjuroNivelCinco}
              onChangeText={(valor) => {
                setDatosClerigo({
                  ...datosClerigo,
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
              value={datosClerigo.espacioConjuroNivelSeis}
              onChangeText={(valor) => {
                setDatosClerigo({
                  ...datosClerigo,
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
              value={datosClerigo.espacioConjuroNivelSiete}
              onChangeText={(valor) => {
                setDatosClerigo({
                  ...datosClerigo,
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
              value={datosClerigo.espacioConjuroNivelOcho}
              onChangeText={(valor) => {
                setDatosClerigo({
                  ...datosClerigo,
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
              value={datosClerigo.espacioConjuroNivelNueve}
              onChangeText={(valor) => {
                setDatosClerigo({
                  ...datosClerigo,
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
