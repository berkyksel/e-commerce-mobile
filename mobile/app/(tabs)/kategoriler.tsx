import { ScrollView, StyleSheet, Text, View } from "react-native";
import { ProductList } from "@/src/product-list";

export default function CategoriesScreen() {
  return (
    <ScrollView style={styles.screen}>
      <View style={styles.heading}>
        <Text style={styles.eyebrow}>DÜKKÂN</Text>
        <Text style={styles.title}>Bitki çayları</Text>
        <Text style={styles.description}>Doğal yöntemlerle kurutulmuş, mis kokulu bitki seçkisi.</Text>
      </View>
      <ProductList category="Bitki Çayları" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f7f4ec" },
  heading: { padding: 22, paddingBottom: 4 },
  eyebrow: { color: "#5f6841", fontSize: 10, letterSpacing: 1.8, fontWeight: "700" },
  title: { marginTop: 8, color: "#24251d", fontSize: 32, fontWeight: "700" },
  description: { marginTop: 8, color: "#66655d", fontSize: 14, lineHeight: 21 }
});
