import { estilosGlobales } from "@/constants/estilos_globales";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: estilosGlobales.Inicio.resaltado,
        tabBarInactiveTintColor: estilosGlobales.Inicio.texto,
        headerStyle: {
          backgroundColor: estilosGlobales.Inicio.fondo,
        },
        headerShadowVisible: false,
        headerTintColor: estilosGlobales.Inicio.texto,
        tabBarStyle: {
          backgroundColor: estilosGlobales.Inicio.fondo,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Inicio",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "home-sharp" : "home-outline"}
              color={color}
              size={24}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="acerca"
        options={{
          title: "A cerca de la aplicación",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={
                focused ? "information-circle" : "information-circle-outline"
              }
              color={color}
              size={24}
            />
          ),
        }}
      />
    </Tabs>
  );
}
