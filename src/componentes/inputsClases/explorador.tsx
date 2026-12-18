// Importación de bibliotecas y modulos de react native
import { StyleSheet, Text, TextInput, View } from "react-native";
// Importacion del objeto clases
import { estilosGlobales } from "@/constants/estilos_globales";
// Funcion principal
export default function InputExplorador({
  datosExplorador,
  setDatosExplorador,
}: any) {
  return (
    <View style={[estilos.containerRecursosGlobalesSegundo]}>
      {/* Enemigo predilecto */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>Enemigo predilecto</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoMediano,
          ]}
          value={String(datosExplorador.enemigoPredilecto)}
          onChangeText={(valor) => {
            setDatosExplorador({
              ...datosExplorador,
              enemigoPredilecto: valor,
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
          value={datosExplorador.bonficadorAtaqueConjuro}
          keyboardType="numeric"
          onChangeText={(valor) => {
            setDatosExplorador({
              ...datosExplorador,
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
          value={datosExplorador.cdSalvacionConjuro}
          keyboardType="numeric"
          onChangeText={(valor) => {
            setDatosExplorador({
              ...datosExplorador,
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
              value={datosExplorador.espacioConjuroNivelUno}
              onChangeText={(valor) => {
                setDatosExplorador({
                  ...datosExplorador,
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
              value={datosExplorador.espacioConjuroNivelDos}
              onChangeText={(valor) => {
                setDatosExplorador({
                  ...datosExplorador,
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
              value={datosExplorador.espacioConjuroNivelTres}
              onChangeText={(valor) => {
                setDatosExplorador({
                  ...datosExplorador,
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
              value={datosExplorador.espacioConjuroNivelCuatro}
              onChangeText={(valor) => {
                setDatosExplorador({
                  ...datosExplorador,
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
              value={datosExplorador.espacioConjuroNivelCinco}
              onChangeText={(valor) => {
                setDatosExplorador({
                  ...datosExplorador,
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
