import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Link } from "expo-router";
import { formatPrice } from "@baharat/shared";
import { useCart } from "@/src/cart";

export default function CartScreen() {
  const { items, total, setQuantity, remove } = useCart();

  if (items.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.title}>Sepetin şimdilik boş.</Text>
        <Link href="/(tabs)/kategoriler" style={styles.link}>Ürünleri keşfet</Link>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      {items.map(({ product, quantity }) => (
        <View key={product.id} style={styles.item}>
          <Image source={{ uri: product.imageUrl }} style={styles.image} />
          <View style={styles.info}>
            <Text style={styles.name}>{product.name}</Text>
            <Text style={styles.price}>{formatPrice(product.price)}</Text>
            <View style={styles.controls}>
              <Pressable onPress={() => setQuantity(product.id, quantity - 1)} style={styles.control}><Text>−</Text></Pressable>
              <Text>{quantity}</Text>
              <Pressable disabled={quantity >= product.stock} onPress={() => setQuantity(product.id, quantity + 1)} style={styles.control}><Text>+</Text></Pressable>
              <Pressable onPress={() => remove(product.id)}><Text style={styles.remove}>Kaldır</Text></Pressable>
            </View>
          </View>
        </View>
      ))}
      <View style={styles.totalRow}><Text style={styles.totalLabel}>Ürünler toplamı</Text><Text style={styles.total}>{formatPrice(total)}</Text></View>
      <Text style={styles.note}>Ödeme alma ve teslimat adımları API sağlayıcısı yapılandırıldıktan sonra etkinleştirilecektir.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20 },
  empty: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24 },
  title: { color: "#24251d", fontSize: 23, fontWeight: "700" },
  link: { marginTop: 15, color: "#5f6841", textDecorationLine: "underline" },
  item: { flexDirection: "row", paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: "#e5e0d4" },
  image: { width: 82, height: 88, borderRadius: 12, backgroundColor: "#e8e4d8" },
  info: { flex: 1, paddingLeft: 14, justifyContent: "center" },
  name: { color: "#24251d", fontWeight: "600", fontSize: 15 },
  price: { marginTop: 6, color: "#5f6841", fontSize: 14, fontWeight: "600" },
  controls: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 10 },
  control: { width: 28, height: 28, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "#d9d4c8", borderRadius: 14 },
  remove: { color: "#8a5947", fontSize: 12 },
  totalRow: { marginTop: 24, flexDirection: "row", justifyContent: "space-between" },
  totalLabel: { color: "#24251d", fontSize: 15, fontWeight: "600" },
  total: { color: "#24251d", fontSize: 16, fontWeight: "700" },
  note: { marginTop: 16, color: "#77756b", fontSize: 12, lineHeight: 18 }
});
