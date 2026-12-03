import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { ProductList } from "@/src/product-list";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.screen}>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>TOPRAĞIN İYİSİ, SOFRANIN NEŞESİ</Text>
        <Text style={styles.title}>Mutfağın küçük sırları.</Text>
        <Text style={styles.description}>Özenle seçilmiş baharatlar ve bitki çaylarıyla tariflerine karakter kat.</Text>
        <Link href="/(tabs)/kategoriler" style={styles.button}>Ürünleri keşfet ↗</Link>
      </View>
      <View style={styles.sectionHeading}>
        <View><Text style={styles.eyebrow}>ELİMİZİN ALTINDA</Text><Text style={styles.sectionTitle}>Çok sevilenler</Text></View>
      </View>
      <ProductList />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f7f4ec" },
  hero: { padding: 24, paddingTop: 38, paddingBottom: 34, backgroundColor: "#ebe7db" },
  eyebrow: { color: "#5f6841", fontSize: 10, letterSpacing: 1.8, fontWeight: "700" },
  title: { marginTop: 14, color: "#24251d", fontSize: 42, lineHeight: 47, fontWeight: "700", letterSpacing: -1 },
  description: { marginTop: 14, color: "#5d5c53", fontSize: 15, lineHeight: 23 },
  button: { alignSelf: "flex-start", marginTop: 21, paddingHorizontal: 19, paddingVertical: 13, borderRadius: 24, overflow: "hidden", backgroundColor: "#24251d", color: "#fff", fontSize: 13, fontWeight: "600" },
  sectionHeading: { paddingHorizontal: 20, paddingTop: 28 },
  sectionTitle: { marginTop: 7, color: "#24251d", fontSize: 25, fontWeight: "700" }
});
