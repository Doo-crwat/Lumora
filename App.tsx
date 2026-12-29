import React, { useState } from "react";
import { SafeAreaView, StatusBar, StyleSheet, Text, View, Pressable, ScrollView } from "react-native";

const C = {
  bg: "#090A0D",
  panel: "#13151A",
  panel2: "#1A1D23",
  gold: "#D8BD83",
  text: "#F4F0E8",
  muted: "#92939A",
  line: "#292B31"
};

const tabs = ["Home", "Movies", "Shows", "Search", "My Box"];

function App() {
  const [tab, setTab] = useState("Home");
  const [query, setQuery] = useState("");

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />
      <View style={styles.header}>
        <View>
          <Text style={styles.wordmark}>LUMORA</Text>
          <Text style={styles.kicker}>EVERY STORY HAS A WORLD</Text>
        </View>
        <View style={styles.avatar}><Text style={styles.avatarText}>L</Text></View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {tab === "Search" ? (
          <View style={styles.searchPanel}>
            <Text style={styles.eyebrow}>DISCOVER</Text>
            <Text style={styles.heading}>Find your next world.</Text>
            <Text style={styles.body}>Search your connected sources from one place. Provider results will appear together here.</Text>
            <View style={styles.searchBox}><Text style={styles.searchHint}>⌕   Search movies, series, anime...</Text></View>
            <Text style={styles.smallNote}>Search interface foundation. Source connections are the next build step.</Text>
          </View>
        ) : (
          <>
            <View style={styles.hero}>
              <View style={styles.heroGlow} />
              <Text style={styles.heroTag}>YOUR UNIVERSE, CONNECTED</Text>
              <Text style={styles.heroTitle}>Stories worth{"\n"}staying in for.</Text>
              <Text style={styles.heroCopy}>One library. Your sources. A world of things to watch.</Text>
              <Pressable style={styles.primaryButton} onPress={() => setTab("Search")}>
                <Text style={styles.primaryButtonText}>EXPLORE SOURCES  ›</Text>
              </Pressable>
              <Text style={styles.heroIndex}>01  /  LUMORA ORIGINAL EXPERIENCE</Text>
            </View>

            <Section title="YOUR SOURCES" subtitle="A single home for every connection">
              <View style={styles.sourceCard}>
                <View style={styles.sourceIcon}><Text style={styles.sourceIconText}>✦</Text></View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>Source Hub</Text>
                  <Text style={styles.cardSub}>Add-ons · Websites · Personal servers</Text>
                </View>
                <Text style={styles.chevron}>›</Text>
              </View>
            </Section>

            <Section title="PICK UP WHERE YOU LEFT OFF" subtitle="Your next chapter is waiting">
              <View style={styles.emptyCard}>
                <Text style={styles.emptyGlyph}>◌</Text>
                <Text style={styles.cardTitle}>Your watchlist starts here</Text>
                <Text style={styles.cardSub}>Connect a source and your discoveries will find a home.</Text>
              </View>
            </Section>

            <Section title="BUILT FOR YOUR COLLECTION" subtitle="Movies, series, anime and live channels">
              <View style={styles.pillRow}>
                {["MOVIES", "SERIES", "ANIME", "LIVE TV"].map((item) => <View key={item} style={styles.pill}><Text style={styles.pillText}>{item}</Text></View>)}
              </View>
            </Section>
          </>
        )}
      </ScrollView>

      <View style={styles.nav}>
        {tabs.map((item) => (
          <Pressable key={item} onPress={() => setTab(item)} style={styles.navItem}>
            <Text style={[styles.navLabel, tab === item && styles.navActive]}>{item}</Text>
            {tab === item && <View style={styles.navDot} />}
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

function Section({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.eyebrow}>{title}</Text>
      <Text style={styles.sectionSub}>{subtitle}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  header: { paddingHorizontal: 22, paddingTop: 12, paddingBottom: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  wordmark: { color: C.gold, fontSize: 22, letterSpacing: 5, fontWeight: "700" },
  kicker: { color: C.muted, fontSize: 8, letterSpacing: 2.2, marginTop: 4 },
  avatar: { width: 36, height: 36, borderRadius: 18, borderWidth: 1, borderColor: C.gold, alignItems: "center", justifyContent: "center" },
  avatarText: { color: C.gold, fontWeight: "600" },
  content: { paddingHorizontal: 22, paddingBottom: 34 },
  hero: { minHeight: 330, borderRadius: 22, padding: 24, justifyContent: "flex-end", overflow: "hidden", backgroundColor: "#202127", borderWidth: 1, borderColor: "#343039" },
  heroGlow: { position: "absolute", width: 280, height: 280, borderRadius: 140, backgroundColor: "#51432D", opacity: 0.32, top: -110, right: -90 },
  heroTag: { color: C.gold, fontSize: 9, letterSpacing: 2.2, marginBottom: 14 },
  heroTitle: { color: C.text, fontSize: 37, lineHeight: 42, fontWeight: "600", letterSpacing: -1 },
  heroCopy: { color: "#C2BEC0", fontSize: 13, lineHeight: 20, marginTop: 12, maxWidth: 260 },
  primaryButton: { backgroundColor: C.gold, borderRadius: 7, paddingVertical: 13, paddingHorizontal: 17, alignSelf: "flex-start", marginTop: 22 },
  primaryButtonText: { color: "#171511", fontSize: 10, letterSpacing: 1.2, fontWeight: "800" },
  heroIndex: { color: "#99949A", fontSize: 8, letterSpacing: 1.4, marginTop: 22 },
  section: { marginTop: 30 },
  eyebrow: { color: C.gold, fontSize: 9, letterSpacing: 1.8, fontWeight: "700" },
  sectionSub: { color: C.muted, fontSize: 12, marginTop: 5, marginBottom: 13 },
  sourceCard: { flexDirection: "row", alignItems: "center", backgroundColor: C.panel, borderRadius: 14, padding: 15, borderWidth: 1, borderColor: C.line },
  sourceIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: "#302A20", alignItems: "center", justifyContent: "center", marginRight: 13 },
  sourceIconText: { color: C.gold, fontSize: 20 },
  cardTitle: { color: C.text, fontSize: 14, fontWeight: "600" },
  cardSub: { color: C.muted, fontSize: 11, marginTop: 5 },
  chevron: { color: C.gold, fontSize: 25 },
  emptyCard: { alignItems: "center", backgroundColor: C.panel, borderRadius: 14, padding: 24, borderWidth: 1, borderColor: C.line },
  emptyGlyph: { color: C.gold, fontSize: 28, marginBottom: 10 },
  pillRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  pill: { borderColor: "#454039", borderWidth: 1, borderRadius: 30, paddingVertical: 9, paddingHorizontal: 13 },
  pillText: { color: "#C9C1B2", fontSize: 9, letterSpacing: 1.1 },
  searchPanel: { paddingTop: 30 },
  heading: { color: C.text, fontSize: 30, fontWeight: "600", marginTop: 12 },
  body: { color: C.muted, fontSize: 13, lineHeight: 21, marginTop: 10 },
  searchBox: { marginTop: 24, padding: 17, borderRadius: 12, backgroundColor: C.panel2, borderWidth: 1, borderColor: C.line },
  searchHint: { color: "#8E9098", fontSize: 13 },
  smallNote: { color: C.muted, fontSize: 11, lineHeight: 17, marginTop: 14 },
  nav: { flexDirection: "row", backgroundColor: "#0E1014", borderTopWidth: 1, borderTopColor: C.line, paddingTop: 13, paddingBottom: 12, justifyContent: "space-around" },
  navItem: { alignItems: "center", minWidth: 54 },
  navLabel: { color: "#747780", fontSize: 9, letterSpacing: 0.3 },
  navActive: { color: C.gold, fontWeight: "700" },
  navDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: C.gold, marginTop: 6 }
});

export default App;
