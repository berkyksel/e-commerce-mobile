import { Link } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const accountFeatures = [
  {
    title: "Siparişlerim",
    description: "Sipariş geçmişi ve kargo takibi üyelik özelliğiyle birlikte sunulacak."
  },
  {
    title: "Adreslerim",
    description: "Teslimat adresini siparişini tamamlarken kolayca ekleyebilirsin."
  }
];

export default function AccountScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.eyebrow}>HESABIM</Text>
      <Text style={styles.title}>Merhaba, hoş geldin.</Text>

      <View style={styles.hero}>
        <Text style={styles.guestLabel}>MİSAFİR ALIŞVERİŞİ</Text>
        <Text style={styles.heroTitle}>Güzel tatlar keşfetmeye hazır mısın?</Text>
        <Text style={styles.description}>
          Şimdilik hesabına giriş yapmadan alışveriş yapabilirsin. Siparişini tamamlarken teslimat bilgilerini girmen yeterli.
        </Text>
        <Link href="/(tabs)/kategoriler" asChild>
          <Pressable style={styles.primaryButton} accessibilityRole="button">
            <Text style={styles.primaryButtonText}>Ürünleri keşfet</Text>
          </Pressable>
        </Link>
        <View style={styles.brandMark}>
          <Text style={styles.brandText}>K<Text style={styles.brandAccent}>&</Text>T</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Hesap bilgileri</Text>
      {accountFeatures.map((feature) => (
        <View key={feature.title} style={styles.featureCard}>
          <View style={styles.featureHeader}>
            <Text style={styles.cardTitle}>{feature.title}</Text>
            <Text style={styles.comingSoon}>YAKINDA</Text>
          </View>
          <Text style={styles.cardDescription}>{feature.description}</Text>
        </View>
      ))}

      <Link href="/(tabs)/sepet" asChild>
        <Pressable style={styles.cartCard} accessibilityRole="button">
          <View style={styles.cartCopy}>
            <Text style={styles.cardTitle}>Sepetim</Text>
            <Text style={styles.cardDescription}>Alışverişine kaldığın yerden devam et.</Text>
          </View>
          <Text style={styles.arrow} accessibilityLabel="Sepete git">›</Text>
        </Pressable>
      </Link>

      <View style={styles.note}>
        <Text style={styles.noteTitle}>Yeni lezzetler seni bekliyor</Text>
        <Text style={styles.cardDescription}>Özenle seçilmiş baharat ve bitki çaylarına göz at.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f7f4ec" },
  content: { padding: 22, paddingBottom: 32 },
  eyebrow: { color: "#5f6841", fontSize: 10, letterSpacing: 1.8, fontWeight: "700" },
  title: { marginTop: 8, color: "#24251d", fontSize: 28, fontWeight: "700" },
  hero: { position: "relative", overflow: "hidden", marginTop: 22, padding: 20, borderRadius: 22, backgroundColor: "#24251d" },
  guestLabel: { alignSelf: "flex-start", overflow: "hidden", paddingHorizontal: 10, paddingVertical: 5, borderWidth: 1, borderColor: "rgba(255,255,255,0.28)", borderRadius: 20, color: "#f7f4ec", fontSize: 10, letterSpacing: 1 },
  heroTitle: { maxWidth: 270, marginTop: 16, color: "#fbfaf6", fontSize: 25, lineHeight: 32, fontWeight: "700" },
  description: { marginTop: 9, color: "rgba(251,250,246,0.72)", fontSize: 13, lineHeight: 20 },
  primaryButton: { alignSelf: "flex-start", marginTop: 18, paddingHorizontal: 17, paddingVertical: 11, borderRadius: 22, backgroundColor: "#fbfaf6" },
  primaryButtonText: { color: "#24251d", fontSize: 13, fontWeight: "600" },
  brandMark: { position: "absolute", top: 16, right: -17, width: 76, height: 76, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "rgba(255,255,255,0.15)", borderRadius: 38 },
  brandText: { color: "#fbfaf6", fontSize: 17, fontWeight: "700" },
  brandAccent: { color: "#c27b5e" },
  sectionTitle: { marginTop: 28, marginBottom: 12, color: "#24251d", fontSize: 20, fontWeight: "700" },
  featureCard: { marginBottom: 10, padding: 16, borderWidth: 1, borderColor: "#e5e0d4", borderRadius: 16, backgroundColor: "rgba(255,255,255,0.65)" },
  featureHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 },
  cardTitle: { color: "#24251d", fontSize: 15, fontWeight: "600" },
  comingSoon: { color: "#5f6841", fontSize: 9, letterSpacing: 0.8, fontWeight: "700" },
  cardDescription: { marginTop: 6, color: "#67665d", fontSize: 12, lineHeight: 18 },
  cartCard: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 10, padding: 16, borderWidth: 1, borderColor: "#e5e0d4", borderRadius: 16, backgroundColor: "rgba(255,255,255,0.65)" },
  cartCopy: { flex: 1 },
  arrow: { marginLeft: 12, color: "#8a5947", fontSize: 27 },
  note: { marginTop: 8, padding: 16, borderRadius: 16, backgroundColor: "rgba(95,104,65,0.1)" },
  noteTitle: { color: "#24251d", fontSize: 14, fontWeight: "600" }
});
