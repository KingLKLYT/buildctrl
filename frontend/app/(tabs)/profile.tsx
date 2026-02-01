import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, BorderRadius } from '../../src/constants/theme';
import CircuitBackground from '../../src/components/CircuitBackground';
import GlassCard from '../../src/components/GlassCard';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <CircuitBackground />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
        <Text style={styles.subtitle}>Your Account</Text>
      </View>
      
      {/* Placeholder Content */}
      <View style={styles.content}>
        <GlassCard style={styles.card}>
          <View style={styles.avatarContainer}>
            <Ionicons name="person" size={48} color={Colors.accent} />
          </View>
          <Text style={styles.placeholderTitle}>Coming Soon</Text>
          <Text style={styles.placeholderText}>
            Your builds & settings coming v0.2
          </Text>
          
          <View style={styles.featureList}>
            <View style={styles.featureItem}>
              <Ionicons name="create" size={20} color={Colors.primary} />
              <Text style={styles.featureText}>View your created builds</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="stats-chart" size={20} color={Colors.primary} />
              <Text style={styles.featureText}>Track build performance</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="settings" size={20} color={Colors.primary} />
              <Text style={styles.featureText}>Customize preferences</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="cloud-upload" size={20} color={Colors.primary} />
              <Text style={styles.featureText}>Sync across devices</Text>
            </View>
          </View>
        </GlassCard>
        
        {/* Version Info */}
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>BUILDCTRL v0.1 Prototype</Text>
          <Text style={styles.versionSubtext}>NBA 2K Build Generator</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: '800',
    color: Colors.text,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    justifyContent: 'center',
  },
  card: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 215, 0, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
    borderWidth: 2,
    borderColor: Colors.accent,
  },
  placeholderTitle: {
    fontSize: FontSize.xl,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  placeholderText: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  featureList: {
    width: '100%',
    gap: Spacing.md,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
  },
  featureText: {
    fontSize: FontSize.md,
    color: Colors.textMuted,
  },
  versionContainer: {
    alignItems: 'center',
    marginTop: Spacing.xl,
  },
  versionText: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    fontWeight: '600',
  },
  versionSubtext: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    opacity: 0.6,
    marginTop: 2,
  },
});
