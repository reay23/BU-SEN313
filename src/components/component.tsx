import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii, shadows, spacing, typography } from '@/constants/theme';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

export function SummaryCard() {
  return (
    <View style={summary.container}>
      <View style={{ flex: 1 }}>
        <Text style={summary.badge}>5.041% aggregated increase</Text>
        <Text style={summary.label}>Total investment</Text>
        <Text style={summary.amount}>$4,251.56</Text>
      </View>
    </View>
  );
}

export function StockCard({
  name,
  change,
  returns,
  color,
}: {
  name: string;
  change: string;
  returns: string;
  color: string;
}) {
  return (
    <View style={stock.container}>
      <View style={[stock.image, { backgroundColor: color }]} />
      <View style={stock.titleRow}>
        <Text style={stock.name}>{name}</Text>
        <Text style={stock.change}>{change}</Text>
      </View>
      <Text style={stock.returns}>{returns}</Text>
    </View>
  );
}

export function TabItem({
  icon,
  label,
  active,
}: {
  icon: IconName;
  label: string;
  active?: boolean;
}) {
  const tint = active ? colors.textPrimary : colors.textMuted;
  return (
    <View style={tab.item}>
      <Ionicons name={icon} size={24} color={tint} />
      <Text style={[tab.label, { color: tint }]}>{label}</Text>
    </View>
  );
}

const summary = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    borderRadius: radii.lg,
    backgroundColor: colors.surfaceAccent,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingVertical: 2,
    paddingHorizontal: spacing.sm,
    borderRadius: radii.pill,
    fontSize: typography.size.caption,
    color: colors.positive,
    backgroundColor: colors.badge,
    marginBottom: spacing.sm,
  },
  label: { fontSize: typography.size.body, color: colors.textSecondary },
  amount: {
    fontSize: typography.size.headline,
    fontWeight: typography.weight.bold,
    color: colors.textPrimary,
  },
});

const stock = StyleSheet.create({
  container: {
    width: 200,
    padding: 10,
    marginRight: spacing.md,
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
    ...shadows.card,
  },
  image: { height: 150, borderRadius: radii.md },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  name: {
    fontSize: typography.size.title,
    fontWeight: typography.weight.semibold,
    color: colors.textPrimary,
  },
  change: { fontSize: typography.size.caption, color: colors.positive },
  returns: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
});

const tab = StyleSheet.create({
  item: { alignItems: 'center', gap: spacing.xs },
  label: { fontSize: typography.size.caption },
});
