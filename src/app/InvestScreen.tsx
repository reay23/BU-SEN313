// InvestScreen.tsx
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

function SummaryCard() {
  return (
    <View style={card.summary}>
      <View style={{ flex: 1 }}>
        <Text style={card.badge}>5.041% aggregated increase</Text>
        <Text style={card.label}>Total investment</Text>
        <Text style={card.amount}>$4,251.56</Text>
      </View>
      <View style={card.illustration} />
    </View>
  );
}

function StockCard({ name, change, returns, color }: { name: string; change: string; returns: string; color: string }) {
  return (
    <View style={card.stock}>
      <View style={[card.stockImage, { backgroundColor: color }]} />
      <View style={card.stockTitleRow}>
        <Text style={card.stockName}>{name}</Text>
        <Text style={card.stockChange}>{change}</Text>
      </View>
      <Text style={card.stockReturns}>{returns}</Text>
    </View>
  );
}

function TabItem({ icon, label, active }: { icon: IconName; label: string; active?: boolean }) {
  return (
    <View style={tab.item}>
      <Ionicons name={icon} size={24} color={active ? '#FFFFFF' : '#9A9A9A'} />
      <Text style={[tab.label, { color: active ? '#FFFFFF' : '#9A9A9A' }]}>{label}</Text>
    </View>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.seeAll}>
        <Text style={styles.seeAllText}>See all</Text>
        <Ionicons name="chevron-forward" size={14} color="#E6E6E6" />
      </View>
    </View>
  );
}

export default function InvestScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      {/* HEADER */}
      <View style={styles.header}>
        <Ionicons name="alert-circle-outline" size={26} color="#E6E6E6" />
      </View>

      {/* SCROLLABLE BODY */}
      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}
      >
        <SummaryCard />
        <View style={styles.map} />

        <SectionHeader title="Available Stocks" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <StockCard name="Millmando" change="0.523" returns="15.8% returns in 3 months" color="#C9833B" />
          <StockCard name="Millmando" change="0.267" returns="7.5% returns in 9 months" color="#2F5D8C" />
          <StockCard name="Millmando" change="0.110" returns="7.1% returns in 6 months" color="#3C7A5A" />
        </ScrollView>

        <SectionHeader title="Active investments" />
        <View style={styles.activeRow}>
          <View style={styles.activeTile} />
          <View style={styles.activeTile} />
        </View>
      </ScrollView>

      {/* FIXED FOOTER */}
      <View style={styles.footer}>
        <TabItem icon="grid-outline" label="Home" />
        <TabItem icon="flash-outline" label="Energy" />
        <TabItem icon="leaf" label="Invest" active />
        <TabItem icon="newspaper-outline" label="Feed" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, flexDirection: 'column', backgroundColor: '#0F1311' },
  header: { height: 48, flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', paddingHorizontal: 20 },
  body: { flex: 1 },
  bodyContent: { paddingHorizontal: 16, paddingBottom: 24, gap: 16 },
  map: { height: 200, borderRadius: 20, backgroundColor: '#161C19' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { fontSize: 18, color: '#FFFFFF' },
  seeAll: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingVertical: 8, paddingHorizontal: 14, borderRadius: 999, backgroundColor: '#161C19' },
  seeAllText: { color: '#E6E6E6', fontSize: 14 },
  activeRow: { flexDirection: 'row', gap: 12 },
  activeTile: { flex: 1, height: 120, borderRadius: 20, backgroundColor: '#161C19' },
  footer: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingVertical: 10, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '#2A322E', backgroundColor: '#0F1311' },
});

const card = StyleSheet.create({
  summary: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderRadius: 20, backgroundColor: '#243A30' },
  badge: { alignSelf: 'flex-start', paddingVertical: 2, paddingHorizontal: 8, borderRadius: 999, fontSize: 12, color: '#7FC79A', backgroundColor: '#2D4A3B', marginBottom: 8 },
  label: { fontSize: 14, color: '#E6E6E6' },
  amount: { fontSize: 24, fontWeight: '700', color: '#FFFFFF' },
  illustration: { width: 90, height: 70, borderRadius: 14, backgroundColor: '#3C7A5A' },
  stock: { width: 200, padding: 10, marginRight: 12, borderRadius: 20, backgroundColor: '#161C19' },
  stockImage: { height: 150, borderRadius: 14 },
  stockTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  stockName: { fontSize: 18, fontWeight: '600', color: '#FFFFFF' },
  stockChange: { fontSize: 12, color: '#7FC79A' },
  stockReturns: { fontSize: 13, color: '#CFCFCF', marginTop: 4 },
});

const tab = StyleSheet.create({
  item: { alignItems: 'center', gap: 4 },
  label: { fontSize: 12 },
});