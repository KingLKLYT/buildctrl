import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useBuildStore, generateBuild, Build } from '../../src/store/buildStore';
import { Colors, Spacing, FontSize } from '../../src/constants/theme';
import CircuitBackground from '../../src/components/CircuitBackground';
import BuildCard from '../../src/components/BuildCard';
import FloatingActionButton from '../../src/components/FloatingActionButton';

export default function ExploreScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { builds, savedBuildIds, toggleSaveBuild, addBuild, hasHydrated } = useBuildStore();
  const [refreshing, setRefreshing] = useState(false);
  
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // Simulate adding a new random build
    const prompts = [
      'Sharpshooting Facilitator',
      'Paint Beast',
      'Slashing Playmaker',
      'Stretch Big',
      'Lock Down Defender',
    ];
    const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];
    const modes: ('MyCAREER' | 'CAP')[] = ['MyCAREER', 'CAP'];
    const useCases: ('Rec' | 'Pro-Am' | 'NBA' | 'Custom')[] = ['Rec', 'Pro-Am', 'NBA', 'Custom'];
    
    const newBuild = generateBuild(
      randomPrompt,
      modes[Math.floor(Math.random() * modes.length)],
      useCases[Math.floor(Math.random() * useCases.length)]
    );
    addBuild(newBuild);
    
    setTimeout(() => setRefreshing(false), 500);
  }, []);
  
  const handleBuildPress = (build: Build) => {
    router.push({ pathname: '/build-detail', params: { buildId: build.id } });
  };
  
  const handleFABPress = () => {
    router.push('/build-studio');
  };
  
  const handleRadialOption = (option: string) => {
    let prefillPrompt = '';
    switch (option) {
      case 'text':
        prefillPrompt = '';
        break;
      case 'voice':
        prefillPrompt = '[Voice Input] ';
        break;
      case 'scan':
        prefillPrompt = '[Scanned Build] ';
        break;
      case 'remix':
        prefillPrompt = '[Remix] ';
        break;
    }
    router.push({ pathname: '/build-studio', params: { prefill: prefillPrompt } });
  };
  
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <CircuitBackground />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>BUILDCTRL</Text>
        <Text style={styles.subtitle}>Explore Builds</Text>
      </View>
      
      {/* Feed */}
      <ScrollView
        style={styles.feed}
        contentContainerStyle={styles.feedContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={Colors.primary}
            colors={[Colors.primary]}
          />
        }
      >
        {builds.map((build) => (
          <BuildCard
            key={build.id}
            build={build}
            onPress={() => handleBuildPress(build)}
            onSave={() => toggleSaveBuild(build.id)}
            isSaved={savedBuildIds.includes(build.id)}
          />
        ))}
        
        {builds.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No builds yet.</Text>
            <Text style={styles.emptySubtext}>Tap the + button to create your first build!</Text>
          </View>
        )}
        
        {/* Bottom padding for FAB */}
        <View style={{ height: 100 }} />
      </ScrollView>
      
      {/* FAB */}
      <FloatingActionButton
        onPress={handleFABPress}
        onLongPressOption={handleRadialOption}
      />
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
    letterSpacing: 2,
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
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing.xxl,
  },
  emptyText: {
    fontSize: FontSize.lg,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  emptySubtext: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
  },
});
