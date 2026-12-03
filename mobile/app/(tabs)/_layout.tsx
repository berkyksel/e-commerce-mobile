import { Tabs } from "expo-router";

const olive = "#5f6841";

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      headerStyle: { backgroundColor: "#f7f4ec" },
      headerTitleStyle: { color: "#24251d", fontWeight: "600" },
      tabBarActiveTintColor: olive,
      tabBarInactiveTintColor: "#88877d",
      tabBarStyle: { backgroundColor: "#fbfaf6", borderTopColor: "#e8e4d8" }
    }}>
      <Tabs.Screen name="index" options={{ title: "Kök & Tane", tabBarLabel: "Keşfet", headerShown: false }} />
      <Tabs.Screen name="kategoriler" options={{ title: "Kategoriler", tabBarLabel: "Kategoriler" }} />
      <Tabs.Screen name="sepet" options={{ title: "Sepet", tabBarLabel: "Sepet" }} />
      <Tabs.Screen name="hesap" options={{ title: "Hesabım", tabBarLabel: "Hesabım" }} />
    </Tabs>
  );
}
