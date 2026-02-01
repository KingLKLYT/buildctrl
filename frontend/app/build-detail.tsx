import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useBuildStore } from '../src/store/buildStore';
import { Colors, Spacing, FontSize, BorderRadius } from '../src/constants/theme';
import CircuitBackground from '../src/components/CircuitBackground';
import GlassCard from '../src/components/GlassCard';
import AttributeBar from '../src/components/AttributeBar';

const TABS = ['Attributes', 'Badges', 'Takeovers', 'Cap Breakers', 'Stress Test'] as const;

interface AttributeCategory {
  name: string;
  attributes: { label: string; key: string }[];
}

const ATTRIBUTE_CATEGORIES: AttributeCategory[] = [
  {
    name: 'Finishing',
    attributes: [
      { label: 'Close Shot', key: 'closeShot' },
      { label: 'Driving Layup', key: 'drivingLayup' },
      { label: 'Driving Dunk', key: 'drivingDunk' },
      { label: 'Standing Dunk', key: 'standingDunk' },
      { label: 'Post Control', key: 'postControl' },
    ],
  },
  {
    name: 'Shooting',
    attributes: [
      { label: 'Mid-Range', key: 'midRange' },
      { label: 'Three-Pointer', key: 'threePointer' },
      { label: 'Free Throw', key: 'freeThrow' },
    ],
  },
  {
    name: 'Playmaking',
    attributes: [
      { label: 'Pass Accuracy', key: 'passAccuracy' },
      { label: 'Ball Handle', key: 'ballHandle' },
      { label: 'Speed With Ball', key: 'speedWithBall' },
    ],
  },
  {
    name: 'Defense',
    attributes: [
      { label: 'Interior Defense', key: 'interiorDefense' },
      { label: 'Perimeter Defense', key: 'perimeterDefense' },
      { label: 'Steal', key: 'steal' },
      { label: 'Block', key: 'block' },
      { label: 'Offensive Rebound', key: 'offensiveRebound' },
      { label: 'Defensive Rebound', key: 'defensiveRebound' },
    ],
  },
  {
    name: 'Physical',
    attributes: [
      { label: 'Speed', key: 'speed' },
      { label: 'Acceleration', key: 'acceleration' },
      { label: 'Strength', key: 'strength' },
      { label: 'Vertical', key: 'vertical' },
      { label: 'Stamina', key: 'stamina' },
    ],
  },
];

export default function BuildDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const { builds, savedBuildIds, toggleSaveBuild } = useBuildStore();
  
  const [activeTab, setActiveTab] = useState<typeof TABS[number]>('Attributes');
  
  const build = useMemo(() => 
    builds.find(b => b.id === params.buildId),
    [builds, params.buildId]
  );
  
  if (!build) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <CircuitBackground />
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Build not found</Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.errorLink}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }
  
  const isSaved = savedBuildIds.includes(build.id);
  
  const getAccuracyInfo = () => {
    switch (build.accuracy) {
      case 'Reproducible':
        return { icon: 'checkmark-circle', color: Colors.success, text: 'Reproducible' };
      case 'CAP Only':
        return { icon: 'warning', color: Colors.warning, text: 'CAP Only' };
      case 'What-If':
        return { icon: 'flask', color: Colors.accent, text: 'What-If' };
    }
  };
  
  const accuracyInfo = getAccuracyInfo();
  
  const renderRiskBars = (level: number) => {
    return (
      <View style={styles.riskBars}>
        {[1, 2, 3, 4, 5].map((i) => (
          <View
            key={i}
            style={[
              styles.riskBar,
              { backgroundColor: i <= level ? Colors.primary : 'rgba(255,255,255,0.1)' },
            ]}
          />
        ))}
      </View>
    );
  };
  
  const renderTabContent = () => {
    if (activeTab === 'Attributes') {
      return (
        <View style={styles.attributesContainer}>
          {ATTRIBUTE_CATEGORIES.map((category) => (
            <GlassCard key={category.name} style={styles.categoryCard}>
              <Text style={styles.categoryTitle}>{category.name}</Text>
              {category.attributes.map((attr) => (
                <AttributeBar
                  key={attr.key}
                  label={attr.label}
                  value={(build.attributes as any)[attr.key]}
                />
              ))}
            </GlassCard>
          ))}
        </View>
      );
    }
    
    return (
      <GlassCard style={styles.placeholderCard}>
        <Ionicons name="construct" size={32} color={Colors.textMuted} />
        <Text style={styles.placeholderText}>
          {activeTab} coming in v0.2
        </Text>
      </GlassCard>
    );
  };
  
  return (
    <View style={styles.container}>
      <CircuitBackground />
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={Colors.text} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => toggleSaveBuild(build.id)} style={styles.backButton}>
            <Ionicons 
              name={isSaved ? 'bookmark' : 'bookmark-outline'} 
              size={24} 
              color={isSaved ? Colors.accent : Colors.text} 
            />
          </TouchableOpacity>
        </View>
        
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.buildName}>{build.name}</Text>
              <Text style={styles.position}>{build.position} • {build.mode}</Text>
            </View>
            <View style={styles.overallBadge}>
              <LinearGradient
                colors={[Colors.primary, Colors.primaryDark]}
                style={styles.overallGradient}
              >
                <Text style={styles.overallNumber}>{build.overall}</Text>
                <Text style={styles.overallLabel}>OVR</Text>
              </LinearGradient>
            </View>
          </View>
          
          {/* Accuracy Badge */}
          <View style={[styles.accuracyBadge, { backgroundColor: `${accuracyInfo.color}20` }]}>
            <Ionicons name={accuracyInfo.icon as any} size={18} color={accuracyInfo.color} />
            <Text style={[styles.accuracyText, { color: accuracyInfo.color }]}>
              {accuracyInfo.text}
            </Text>
          </View>
        </View>
        
        {/* DNA Card */}
        <GlassCard style={styles.dnaCard}>
          <View style={styles.dnaHeader}>
            <Ionicons name="analytics" size={20} color={Colors.accent} />
            <Text style={styles.dnaTitle}>Build DNA</Text>
          </View>
          
          <View style={styles.dnaGrid}>
            <View style={styles.dnaItem}>
              <Text style={styles.dnaLabel}>Role Core</Text>
              <Text style={styles.dnaValue}>{build.dna.roleCore}</Text>
            </View>
            <View style={styles.dnaItem}>
              <Text style={styles.dnaLabel}>Usage Load</Text>
              <Text style={styles.dnaValue}>{build.dna.usageLoad}</Text>
            </View>
            <View style={styles.dnaItem}>
              <Text style={styles.dnaLabel}>Risk Profile</Text>
              {renderRiskBars(build.dna.riskProfile)}
            </View>
            <View style={styles.dnaItem}>
              <Text style={styles.dnaLabel}>Skill Ceiling</Text>
              <Text style={styles.dnaValue}>{build.dna.skillCeiling}</Text>
            </View>
            <View style={styles.dnaItem}>
              <Text style={styles.dnaLabel}>Meta Longevity</Text>
              <Text style={styles.dnaValue}>{build.dna.metaLongevity}</Text>
            </View>
            <View style={styles.dnaItem}>
              <Text style={styles.dnaLabel}>Team Dependency</Text>
              <Text style={styles.dnaValue}>{build.dna.teamDependency}</Text>
            </View>
          </View>
          
          <Text style={styles.insight}>"{build.dna.insight}"</Text>
        </GlassCard>
        
        {/* Tabs */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.tabsScroll}
          contentContainerStyle={styles.tabsContainer}
        >
          {TABS.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tab,
                activeTab === tab && styles.tabActive,
              ]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[
                styles.tabText,
                activeTab === tab && styles.tabTextActive,
              ]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        
        {/* Tab Content */}
        {renderTabContent()}
        
        <View style={{ height: insets.bottom + 20 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: FontSize.lg,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  errorLink: {
    fontSize: FontSize.md,
    color: Colors.primary,
    fontWeight: '600',
  },
  heroSection: {
    marginBottom: Spacing.lg,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  buildName: {
    fontSize: FontSize.xxl,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: 4,
  },
  position: {
    fontSize: FontSize.md,
    color: Colors.accent,
    fontWeight: '600',
  },
  overallBadge: {
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  overallGradient: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  overallNumber: {
    fontSize: FontSize.hero,
    fontWeight: '900',
    color: Colors.text,
  },
  overallLabel: {
    fontSize: FontSize.xs,
    color: Colors.text,
    opacity: 0.8,
  },
  accuracyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: Spacing.xs,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  accuracyText: {
    fontSize: FontSize.sm,
    fontWeight: '600',
  },
  dnaCard: {
    marginBottom: Spacing.lg,
  },
  dnaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  dnaTitle: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: Colors.text,
  },
  dnaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  dnaItem: {
    width: '48%',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: Spacing.sm,
    borderRadius: BorderRadius.md,
  },
  dnaLabel: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    marginBottom: 4,
  },
  dnaValue: {
    fontSize: FontSize.sm,
    color: Colors.text,
    fontWeight: '600',
  },
  riskBars: {
    flexDirection: 'row',
    gap: 3,
    marginTop: 4,
  },
  riskBar: {
    width: 16,
    height: 8,
    borderRadius: 2,
  },
  insight: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    fontStyle: 'italic',
    lineHeight: 20,
  },
  tabsScroll: {
    marginBottom: Spacing.md,
  },
  tabsContainer: {
    gap: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  tab: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  tabActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  tabText: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  tabTextActive: {
    color: Colors.text,
  },
  attributesContainer: {
    gap: Spacing.md,
  },
  categoryCard: {
    marginBottom: 0,
  },
  categoryTitle: {
    fontSize: FontSize.md,
    fontWeight: '700',
    color: Colors.accent,
    marginBottom: Spacing.md,
  },
  placeholderCard: {
    alignItems: 'center',
    paddingVertical: Spacing.xxl,
  },
  placeholderText: {
    fontSize: FontSize.md,
    color: Colors.textMuted,
    marginTop: Spacing.md,
  },
});
