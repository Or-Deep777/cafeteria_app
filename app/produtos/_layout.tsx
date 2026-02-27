import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function ProdutosLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveBackgroundColor: "#8b4513",
      }}
    >
      <Tabs.Screen
        name="bebidas"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cafe" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="doces"
        options={{
          title: "doces",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="ice-cream" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}