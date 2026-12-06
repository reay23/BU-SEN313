// ShadowCard.tsx
import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';

type Props = { title: string; body: string };

export function ShadowCard({ title, body }: Props) {
  return (
    // Outer view carries the shadow, inner view clips the content
    <View style={styles.shadowWrapper}>
      <View style={styles.card}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.body}>{body}</Text>
        <Text style={styles.platform}>
          Running on: {Platform.OS === 'ios' ? 'iOS (shadow props)' : 'Android (elevation)'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shadowWrapper: {
    marginHorizontal: 20,
    borderRadius: 16,
    backgroundColor: '#FFFFFF', // required for Android elevation to render
    ...Platform.select({
      ios: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
        shadowColor: '#000000', // tints the elevation shadow on Android 9+
      },
      default: {},
    }),
  },
  card: { padding: 16, borderRadius: 16, overflow: 'hidden', gap: 6 },
  title: { fontSize: 18, fontWeight: '700' },
  body: { fontSize: 14, color: '#555' },
  platform: { fontSize: 12, color: '#888', marginTop: 8 },
});

// Usage: put it on a light-grey screen so the shadow is visible
// <View style={{ flex: 1, justifyContent: 'center', backgroundColor: '#F2F2F2' }}>
//   <ShadowCard title="Millmando" body="15.8% returns in 3 months" />
// </View>