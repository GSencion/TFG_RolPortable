import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
// Importación de los componentes para el uso de tipografías varias
import { useFonts } from "expo-font";

export default function RootLayout() {
  const [cargado] = useFonts({
    cuerposTexto: require("../app/fonts/linux_libertine/LinLibertine_R.ttf"),
    encabezados: require("../app/fonts/tt_chocolates/TT Chocolates Trial Regular.otf"),
  });

  if (!cargado) return null;
  return (
    <>
      <StatusBar style="light" />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </>
  );
}
