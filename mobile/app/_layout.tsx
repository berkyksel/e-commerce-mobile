import { Stack } from "expo-router";
import { StatusBar } from "react-native";
import { CartProvider } from "@/src/cart";

export default function RootLayout() {
  return (
    <CartProvider>
      <StatusBar barStyle="dark-content" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "#f7f4ec" } }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="urun/[slug]" options={{ presentation: "card" }} />
      </Stack>
    </CartProvider>
  );
}
