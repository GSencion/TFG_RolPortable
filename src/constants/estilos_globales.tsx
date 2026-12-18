//Objeto que alamcena la gama cromatica principal y las secundarias de cada clase arquetipo
export const estilosGlobales = {
  //Pantalla principal
  Inicio: {
    fondo: "#25292e",
    encabezadoColor: "#4AB3FF",
    texto: "#FFFFFF",
    resaltado: "#ffd33d",
    fontSizeH1: 32,
    fontSizeH2: 24,
    fontSizeH3: 20,
    fontSizeTexto: 18,
    fontSizeSubtexto: 14,
    cuerposTexto: "cuerposTexto",
    encabezados: "encabezados",
  },
  // Estilos generales de los inputs
  inputsGeneral: {
    height: 40,
    margin: 12,
    padding: 10,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    // borderColor: estilosGlobales.Inicio.texto,
  },
  inputTamanyoPequenyo: {
    width: 50,
  },
  inputTamanyoMediano: {
    width: 100,
  },
  inputTamanyoGrande: {},
  text: {
    color: "#fff",
  },
  // textoTituloInput: {
  //   textAlign: "center",
  //   color: "#fff",
  //   height: 35,
  //   // borderWidth: 1,
  //   // borderColor: "yellow",
  // },
  //Estilos para las clases arquetipo
  Artificiero: {},
  Barbaro: {},
  Bardo: {},
  Brujo: {},
  Clerigo: {},
  Druida: {},
  Explorador: {},
  Guerrero: {},
  Hechicero: {},
  Mago: {},
  Monje: {},
  Paladin: {},
  Picaro: {},
};
