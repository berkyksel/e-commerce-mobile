import { useEffect, useState } from "react";
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Stack, useLocalSearchParams } from "expo-router";
import { getProduct } from "@baharat/api-client";
import { formatPrice, type Product } from "@baharat/shared";
import { useCart } from "@/src/cart";

export default function ProductScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState("");
  const { add } = useCart();

  useEffect(() => {
    let active = true;
    getProduct(slug, process.env.EXPO_PUBLIC_API_URL)
      .then((result) => { if (active) setProduct(result); })
      .catch((reason: unknown) => { if (active) setError(reason instanceof Error ? reason.message : "Ürün yüklenemedi."); });
    return () => { active = false; };
  }, [slug]);

  if (error) return <View style={styles.center}><Text style={styles.error}>{error}</Text></View>;
  if (!product) return <View style={styles.center}><ActivityIndicator color="#5f6841" /></View>;

  return (
    <>
      <Stack.Screen options={{ title: product.name, headerShown: true, headerBackTitle: "Geri" }} />
      <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
        <Image source={{ uri: product.imageUrl }} style={styles.image} />
        <Text style={styles.category}>{product.category} · {product.weight}</Text>
        <Text style={styles.title}>{product.name}</Text>
        <Text style={styles.description}>{product.description}</Text>
        <Text style={styles.price}>{formatPrice(product.price)}</Text>
        <Pressable disabled={product.stock < 1} onPress={() => add(product)} style={styles.button}>
          <Text style={styles.buttonText}>{product.stock > 0 ? "Sepete ekle" : "Stokta yok"}</Text>
        </Pressable>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f7f4ec" },
  content: { padding: 20, paddingBottom: 40 },
  image: { width: "100%", aspectRatio: 1, borderRadius: 22, backgroundColor: "#e8e4d8" },
  category: { marginTop: 20, color: "#5f6841", fontSize: 11, letterSpacing: 1, textTransform: "uppercase" },
  title: { marginTop: 8, color: "#24251d", fontSize: 32, fontWeight: "700" },
  description: { marginTop: 12, color: "#66655d", fontSize: 15, lineHeight: 23 },
  price: { marginTop: 18, color: "#24251d", fontSize: 22, fontWeight: "700" },
  button: { marginTop: 20, padding: 16, borderRadius: 28, alignItems: "center", backgroundColor: "#24251d" },
  buttonText: { color: "#fff", fontWeight: "600" },
  center: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24 },
  error: { color: "#8d3829", textAlign: "center" }
});
