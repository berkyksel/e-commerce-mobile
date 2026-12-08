import { Tabs } from "expo-router";
import { View, type ColorValue } from "react-native";

const olive = "#5f6841";

type TabIconName = "explore" | "categories" | "cart" | "account";

function TabIcon({ name, color }: { name: TabIconName; color: ColorValue }) {
  if (name === "categories") {
    return (
      <View style={{ width: 18, height: 18, flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", alignContent: "space-between" }}>
        {[0, 1, 2, 3].map((item) => (
          <View key={item} style={{ width: 7, height: 7, borderWidth: 1.5, borderColor: color, borderRadius: 2 }} />
        ))}
      </View>
    );
  }

  if (name === "cart") {
    return (
      <View style={{ width: 19, height: 18, alignItems: "center" }}>
        <View style={{ width: 15, height: 11, marginTop: 4, borderWidth: 1.5, borderColor: color, borderTopWidth: 0, borderBottomLeftRadius: 4, borderBottomRightRadius: 4 }} />
        <View style={{ position: "absolute", top: 1, width: 18, height: 6, borderTopWidth: 1.5, borderColor: color, transform: [{ rotate: "8deg" }] }} />
        <View style={{ position: "absolute", bottom: 0, left: 4, width: 3, height: 3, borderRadius: 2, backgroundColor: color }} />
        <View style={{ position: "absolute", bottom: 0, right: 4, width: 3, height: 3, borderRadius: 2, backgroundColor: color }} />
      </View>
    );
  }

  if (name === "account") {
    return (
      <View style={{ width: 18, height: 18, alignItems: "center", justifyContent: "space-between" }}>
        <View style={{ width: 7, height: 7, borderWidth: 1.5, borderColor: color, borderRadius: 4 }} />
        <View style={{ width: 14, height: 7, borderWidth: 1.5, borderColor: color, borderBottomWidth: 0, borderTopLeftRadius: 8, borderTopRightRadius: 8 }} />
      </View>
    );
  }

  return (
    <View style={{ width: 19, height: 19 }}>
      <View style={{ position: "absolute", top: 1, left: 1, width: 13, height: 13, borderWidth: 1.5, borderColor: color, borderRadius: 8 }} />
      <View style={{ position: "absolute", right: 0, bottom: 1, width: 7, height: 1.5, backgroundColor: color, transform: [{ rotate: "45deg" }] }} />
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      headerStyle: { backgroundColor: "#f7f4ec" },
      headerTitleStyle: { color: "#24251d", fontWeight: "600" },
      tabBarActiveTintColor: olive,
      tabBarInactiveTintColor: "#88877d",
      tabBarStyle: { backgroundColor: "#fbfaf6", borderTopColor: "#e8e4d8", borderTopWidth: 1 },
      tabBarLabelStyle: { fontSize: 10 }
    }}>
      <Tabs.Screen name="index" options={{ title: "Kök & Tane", tabBarLabel: "Keşfet", tabBarIcon: ({ color }) => <TabIcon name="explore" color={color} />, headerShown: false }} />
      <Tabs.Screen name="kategoriler" options={{ title: "Kategoriler", tabBarLabel: "Kategoriler", tabBarIcon: ({ color }) => <TabIcon name="categories" color={color} /> }} />
      <Tabs.Screen name="sepet" options={{ title: "Sepet", tabBarLabel: "Sepet", tabBarIcon: ({ color }) => <TabIcon name="cart" color={color} /> }} />
      <Tabs.Screen name="hesap" options={{ title: "Hesabım", tabBarLabel: "Hesabım", tabBarIcon: ({ color }) => <TabIcon name="account" color={color} /> }} />
    </Tabs>
  );
}
