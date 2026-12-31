import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export interface LogoCloudGridProps {
  title?: string;
  subtitle?: string;
  dark?: boolean;
}

const LOGOS = [
  'ARC',
  'descript',
  'MERCURY',
  'ramp',
  'Retool',
  'Brex',
  'perplexity',
  'OpenAI',
  'Claude',
  'attio',
  'Linear',
  'okta',
];

export function LogoCloudGrid({
  title = 'Trusted by these companies',
  subtitle = "Used by the world's leading teams & startups",
  dark = false,
}: LogoCloudGridProps) {
  return (
    <View style={[styles.section, dark ? styles.bgDark : styles.bgLight]}>
      <View style={styles.header}>
        <Text style={[styles.title, dark ? styles.textDark : styles.textLight]}>{title}</Text>
        <Text style={[styles.subtitle, dark ? styles.mutedDark : styles.mutedLight]}>{subtitle}</Text>
      </View>

      <View style={styles.grid}>
        {LOGOS.map((name) => (
          <View key={name} style={styles.cell}>
            <Text style={[styles.logoText, dark ? styles.textDark : styles.textLight]}>{name}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { paddingVertical: 40, paddingHorizontal: 16, gap: 24 },
  bgLight: { backgroundColor: '#f8fafc' },
  bgDark: { backgroundColor: '#0f131c' },
  header: { alignItems: 'center', gap: 4 },
  title: { fontSize: 22, fontWeight: '700', textAlign: 'center' },
  subtitle: { fontSize: 13, textAlign: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: { width: '50%', paddingVertical: 14, alignItems: 'center', justifyContent: 'center' },
  logoText: { fontSize: 16, fontWeight: '600', opacity: 0.8 },
  textLight: { color: '#111827' },
  textDark: { color: '#f7f8fb' },
  mutedLight: { color: '#6b7280' },
  mutedDark: { color: '#9ca3af' },
});

export default LogoCloudGrid;
