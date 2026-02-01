import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useBuildStore, Build } from '../../src/store/buildStore';
import { Colors, Spacing, FontSize } from '../../src/constants/theme';
import CircuitBackground from '../../src/components/CircuitBackground';
import BuildCard from '../../src/components/BuildCard';
import GlassCard from '../../src/components/GlassCard';

export default function CollectionsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { getSavedBuilds, savedBuildIds, toggleSaveBuild } = useBuildStore();
  
  const savedBuilds = getSavedBuilds();
  
  const handleBuildPress = (build: Build) => {
    router.push({ pathname: '/build-detail', params: { buildId: build.id } });
  };
  
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <CircuitBackground />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Collections</Text>
        <Text style={styles.subtitle}>
          {savedBuilds.length} saved build{savedBuilds.length !== 1 ? 's' : ''}
        </Text>
      </View>
      
      {/* Saved Builds */}
      <ScrollView
        style={styles.feed}
        contentContainerStyle={styles.feedContent}
        showsVerticalScrollIndicator={false}
      >
        {savedBuilds.map((build) => (
          <BuildCard
            key={build.id}
            build={build}
            onPress={() => handleBuildPress(build)}
            onSave={() => toggleSaveBuild(build.id)}
            isSaved={savedBuildIds.includes(build.id)}
          />
        ))}
        
        {savedBuilds.length === 0 && (
          <GlassCard style={styles.emptyCard}>
            <View style={styles.iconContainer}>
              <Ionicons name="bookmark-outline" size={48} color={Colors.accent} />
            </View>
            <Text style={styles.emptyTitle}>No Saved Builds</Text>
            <Text style={styles.emptyText}>
              Tap the bookmark icon on any build to save it to your collection.
            </Text>
          </GlassCard>
        )}
        
        <View style={{ height: 40 }} />
      </ScrollView>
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
  feed: {
    flex: 1,
  },
  feedContent: {
    paddingHorizontal: Spacing.md,
  },
  emptyCard: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    marginTop: Spacing.xxl,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 215, 0, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  emptyTitle: {
    fontSize: FontSize.xl,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  emptyText: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: Spacing.lg,
  },
});
