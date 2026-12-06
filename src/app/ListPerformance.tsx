//List rendering is how a framework turns a collection of data into on-screen rows.
//  A ScrollView renders all of its children at once. 
// A FlatList is virtualized: it only mounts the rows near the visible window and recycles the rest (Meta Platforms, Inc., n.d.-a, n.d.-b).
//Explanation. With 1,000 rows, ScrollView creates 1,000 native views on the first render, which costs mount time and memory and can block the JS thread.
//FlatList renders roughly one screen plus a buffer (windowSize controls the buffer), so mount time and memory stay almost flat as the list grows.

// ListPerformance.tsx
import React, { memo, useEffect, useRef, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

type Item = { id: string; title: string; subtitle: string };
type Mode = 'scrollview' | 'flatlist';

const ROW_HEIGHT = 72;

const DATA: Item[] = Array.from({ length: 1000 }, (_, i) => ({
  id: String(i),
  title: `Item ${i + 1}`,
  subtitle: `Row ${i + 1} of 1000`,
}));

const Row = memo(function Row({ item }: { item: Item }) {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.subtitle}>{item.subtitle}</Text>
    </View>
  );
});

export default function ListPerformance() {
  const [mode, setMode] = useState<Mode>('flatlist');
  const startRef = useRef(0);

  const switchMode = (next: Mode) => {
    startRef.current = performance.now();
    setMode(next);
  };

  useEffect(() => {
    requestAnimationFrame(() => {
      console.log(`${mode}: first frame after ${(performance.now() - startRef.current).toFixed(0)} ms`);
    });
  }, [mode]);

  return (
    <View style={styles.screen}>
      <View style={styles.toggle}>
        {(['scrollview', 'flatlist'] as Mode[]).map((m) => (
          <Pressable
            key={m}
            onPress={() => switchMode(m)}
            style={[styles.btn, mode === m && styles.btnActive]}
          >
            <Text style={styles.btnText}>{m}</Text>
          </Pressable>
        ))}
      </View>

      {mode === 'scrollview' ? (
        <ScrollView>
          {DATA.map((item) => (
            <Row key={item.id} item={item} />
          ))}
        </ScrollView>
      ) : (
        <FlatList
          data={DATA}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <Row item={item} />}
          getItemLayout={(_, index) => ({ length: ROW_HEIGHT, offset: ROW_HEIGHT * index, index })}
          initialNumToRender={12}
          maxToRenderPerBatch={10}
          windowSize={7}
          removeClippedSubviews
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingTop: 60, backgroundColor: '#fff' },
  toggle: { flexDirection: 'row', gap: 8, padding: 12 },
  btn: { flex: 1, padding: 12, borderRadius: 10, backgroundColor: '#E5E5E5', alignItems: 'center' },
  btnActive: { backgroundColor: '#7FC79A' },
  btnText: { fontWeight: '600' },
  row: { height: ROW_HEIGHT, justifyContent: 'center', paddingHorizontal: 16, borderBottomWidth: StyleSheet.hairlineWidth },
  title: { fontSize: 16, fontWeight: '600' },
  subtitle: { fontSize: 13, color: '#666' },
});