import { StyleSheet, Text, View } from "react-native";

export default function AccountScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.eyebrow}>HESABIM</Text>
      <Text style={styles.title}>Merhaba, hoş geldin.</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Üyelik özelliği yakında</Text>
        <Text style={styles.description}>Bu sürümde kullanıcı girişi ve sipariş geçmişi henüz etkin değil. Ürünleri görüntüleyip sepetine ekleyebilirsin.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 22, backgroundColor: "#f7f4ec" },
  eyebrow: { color: "#5f6841", fontSize: 10, letterSpacing: 1.8, fontWeight: "700" },
  title: { marginTop: 8, color: "#24251d", fontSize: 28, fontWeight: "700" },
  card: { marginTop: 22, padding: 18, borderRadius: 16, backgroundColor: "#fff" },
  cardTitle: { color: "#24251d", fontSize: 16, fontWeight: "700" },
  description: { marginTop: 8, color: "#67665d", fontSize: 14, lineHeight: 21 }
});
