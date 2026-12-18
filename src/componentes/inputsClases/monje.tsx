// Importación de bibliotecas y modulos de react native
import { StyleSheet, Text, TextInput, View } from "react-native";
// Importacion del objeto clases
import { estilosGlobales } from "@/constants/estilos_globales";
// Funcion principal
export default function InputMonje({ datosMonje, setDatosMonje }: any) {
  return (
    <View style={[estilos.containerRecursosGlobalesSegundo]}>
      {/* Puntos de ki */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>Puntos de ki</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoPequenyo,
          ]}
          keyboardType="numeric"
          value={datosMonje.puntosDeKi}
          onChangeText={(valor) => {
            setDatosMonje({ ...datosMonje, puntosDeKi: Number(valor) });
          }}
        ></TextInput>
      </View>
      {/* Dado artes marciales */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>Dado de artes marciales</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoMediano,
          ]}
          value={String(datosMonje.dadoArtesMarciales)}
          onChangeText={(valor) => {
            setDatosMonje({ ...datosMonje, dadoArtesMarciales: valor });
          }}
        ></TextInput>
      </View>
      {/* Caida lenta */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>Caida lenta</Text>
        <TextInput
          keyboardType="numeric"
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoPequenyo,
          ]}
          value={datosMonje.caidaLenta}
          onChangeText={(valor) => {
            setDatosMonje({ ...datosMonje, caidaLenta: valor });
          }}
        ></TextInput>
      </View>
      {/* Cd de salvación de ki */}
      <View style={[estilos.contendorInputsPadre]}>
        <Text style={estilos.textoTituloInput}>Cd de salvación de ki</Text>
        <TextInput
          style={[
            estilosGlobales.inputsGeneral,
            estilosGlobales.inputTamanyoPequenyo,
          ]}
          value={String(datosMonje.cdSalvacionKi)}
          keyboardType="numeric"
          onChangeText={(valor) => {
            setDatosMonje({
              ...datosMonje,
              cdSalvacionKi: Number(valor),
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
            value={datosMonje.nombreArmaUno}
            onChangeText={(valor) => {
              setDatosMonje({
                ...datosMonje,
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
            value={datosMonje.tipoDanyoUno}
            onChangeText={(valor) => {
              setDatosMonje({
                ...datosMonje,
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
            value={datosMonje.bonificadorDaAtaqueUno}
            onChangeText={(valor) => {
              setDatosMonje({
                ...datosMonje,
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
            value={datosMonje.nombreArmaDos}
            onChangeText={(valor) => {
              setDatosMonje({
                ...datosMonje,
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
            value={datosMonje.tipoDanyoDos}
            onChangeText={(valor) => {
              setDatosMonje({
                ...datosMonje,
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
            value={datosMonje.bonificadorDaAtaqueDos}
            onChangeText={(valor) => {
              setDatosMonje({
                ...datosMonje,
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
