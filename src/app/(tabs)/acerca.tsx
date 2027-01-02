import { estilosGlobales } from "@/constants/estilos_globales";
import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
export default function AboutScreen() {
  return (
    <View style={estilos.container}>
      <ScrollView style={{ flex: 1, width: "100%" }}>
        <Text style={estilos.encabezados}>A cerca de la aplicación</Text>
        <View style={estilos.seccionUno}>
          <Text style={estilos.texto}>
            RolPortable es una aplicación resultante del proyecto de fin de
            carrera del Grado en Multimedia por la Universitat Oberta de
            Catalunya.
          </Text>
          <Text style={estilos.texto}>
            Esta aplicación fue realizada para complementar las campañas de
            Dragones y Mazmorras 5 edición, digitalizando los llamados sets de
            marcadores, o como se les conoce en ingles DnD class token set.
          </Text>
        </View>
        <View>
          <Text style={estilos.encabezados}>Licencias y autorias</Text>
          <Text style={estilos.texto}>
            La licencia a la cual se acoge el código fuente de la aplicación es{" "}
            <Link
              href="https://www.gnu.org/licenses/licenses.html"
              style={estilos.enlaceDecoracion}
            >
              Licencia Pública General de GNU 3
            </Link>{" "}
          </Text>
          <Text style={estilos.texto}>
            Las imagenes de las clases arquetipo, así como el logotipo, fueron
            realizadas por Gilbert Sencion Perez, y estas estan bajo licencia
            creative commons{" "}
            <Link
              href="https://creativecommons.org/licenses/by-nc/4.0/"
              style={estilos.enlaceDecoracion}
            >
              CC-BY-NC 4.0
            </Link>{" "}
          </Text>
          <View>
            <Text style={estilos.subEncabezados}>Tipografías</Text>
            <Text style={estilos.texto}>
              Encabezados por{" "}
              <Link
                href="https://www.dafont.com/es/tt-chocolates.font"
                style={estilos.enlaceDecoracion}
              >
                Chocolates
              </Link>{" "}
              de Ivan Gladkikh.
            </Text>
            <Text style={estilos.texto}>
              Cuerpos de texto por{" "}
              <Link
                href="https://www.dafont.com/es/linux-libertine.font"
                style={estilos.enlaceDecoracion}
              >
                Linux Libertine
              </Link>{" "}
              de Philipp H. Poll.
            </Text>
          </View>
          <View>
            <Text style={estilos.subEncabezados}>Efectos de sonido</Text>
            <Text style={estilos.texto}>
              Sonido de activación de los estados alterados{" "}
              <Link
                href="https://pixabay.com/sound-effects/film-special-effects-warning-notification-199277/"
                style={estilos.enlaceDecoracion}
              >
                Warning notification digital alert sound effect
              </Link>{" "}
              de Universfield.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    // flexDirection: "column",
    backgroundColor: "#25292e",
    justifyContent: "center",
    alignItems: "center",
    margin: "auto",
    padding: 10,
    // paddingVertical: 50,
  },
  seccionUno: {
    // paddingVertical: 50,
  },
  seccionDos: {},
  texto: {
    color: estilosGlobales.Inicio.texto,
    fontSize: estilosGlobales.Inicio.fontSizeTexto,
    fontFamily: estilosGlobales.Inicio.cuerposTexto,
    paddingVertical: 10,
    // borderWidth: 1,
    // borderColor: "white",
  },
  encabezados: {
    color: estilosGlobales.Inicio.texto,
    fontSize: estilosGlobales.Inicio.fontSizeH2,
    fontFamily: estilosGlobales.Inicio.encabezados,
    paddingVertical: 5,
  },
  subEncabezados: {
    color: estilosGlobales.Inicio.texto,
    fontSize: estilosGlobales.Inicio.fontSizeH3,
    fontFamily: estilosGlobales.Inicio.encabezados,
    paddingVertical: 5,
  },
  enlaceDecoracion: {
    textDecorationLine: "underline",
    color: estilosGlobales.Inicio.resaltado,
  },
});
