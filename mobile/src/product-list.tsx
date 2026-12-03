import { useEffect, useState } from "react";
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Link } from "expo-router";
import { getProducts } from "@baharat/api-client";
import { formatPrice, type Product } from "@baharat/shared";
import { useCart } from "@/src/cart";

export function ProductList({ category }: { category?: string }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getProducts(process.env.EXPO_PUBLIC_API_URL)
      .then((result) => {
        if (active) setProducts(category ? result.filter((product) => product.category === category) : result);
      })
      .catch((reason: unknown) => {
        if (active) setError(reason instanceof Error ? reason.message : "Ürünler yüklenemedi.");
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [category]);

  if (loading) return <ActivityIndicator style={styles.center} color="#5f6841" />;
  if (error) return <Text accessibilityRole="alert" style={styles.error}>{error}{"\n"}API sunucusunu kontrol edin.</Text>;
  if (products.length === 0) return <Text style={styles.empty}>Henüz ürün bulunmuyor.</Text>;

  return (
    <ScrollView contentContainerStyle={styles.grid}>
      {products.map((product) => <ProductTile key={product.id} product={product} />)}
    </ScrollView>
  );
}

function ProductTile({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <View style={styles.card}>
      <Link href={{ pathname: "/urun/[slug]", params: { slug: product.slug } }} asChild>
        <Pressable>
          <Image source={{ uri: product.imageUrl }} style={styles.image} />
          <Text style={styles.category}>{product.category} · {product.weight}</Text>
          <Text style={styles.name}>{product.name}</Text>
        </Pressable>
      </Link>
      <View style={styles.row}>
        <Text style={styles.price}>{formatPrice(product.price)}</Text>
        <Pressable accessibilityLabel={`${product.name} ürününü sepete ekle`} disabled={product.stock < 1} onPress={() => add(product)} style={styles.add}>
          <Text style={styles.addText}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { marginTop: 50 },
  grid: { padding: 18, paddingBottom: 36, flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", gap: 14 },
  card: { width: "47%", marginBottom: 8 },
  image: { width: "100%", aspectRatio: 0.9, borderRadius: 16, backgroundColor: "#e8e4d8" },
  category: { marginTop: 10, color: "#5f6841", fontSize: 10, textTransform: "uppercase", letterSpacing: 0.8 },
  name: { marginTop: 5, color: "#24251d", fontSize: 15, fontWeight: "600" },
  row: { marginTop: 10, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  price: { color: "#24251d", fontSize: 14, fontWeight: "700" },
  add: { width: 34, height: 34, borderRadius: 17, backgroundColor: "#24251d", alignItems: "center", justifyContent: "center" },
  addText: { color: "#fff", fontSize: 22, lineHeight: 24 },
  error: { margin: 20, padding: 18, color: "#8d3829", backgroundColor: "#fff", borderRadius: 14, lineHeight: 22 },
  empty: { padding: 24, textAlign: "center", color: "#666" }
});
