import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Build } from '../store/buildStore';
import { Colors, Spacing, BorderRadius, FontSize } from '../constants/theme';

interface BuildCardProps {
  build: Build;
  onPress: () => void;
  onSave: () => void;
  isSaved: boolean;
}

export default function BuildCard({ build, onPress, onSave, isSaved }: BuildCardProps) {
  const getAccuracyBadge = () => {
    switch (build.accuracy) {
      case 'Reproducible':
        return { icon: 'checkmark-circle', color: Colors.success, text: 'Reproducible' };
      case 'CAP Only':
        return { icon: 'warning', color: Colors.warning, text: 'CAP Only' };
      case 'What-If':
        return { icon: 'flask', color: Colors.accent, text: 'What-If' };
    }
  };
  
  const badge = getAccuracyBadge();
  
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <View style={styles.card}>
        <LinearGradient
          colors={['rgba(230, 57, 70, 0.1)', 'transparent']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradient}
        />
        
        <View style={styles.header}>
          <View style={styles.nameContainer}>
            <Text style={styles.buildName}>{build.name}</Text>
            <Text style={styles.position}>{build.position}</Text>
          </View>
          <View style={styles.overallContainer}>
            <Text style={styles.overallNumber}>{build.overall}</Text>
            <Text style={styles.overallLabel}>OVR</Text>
          </View>
        </View>
        
        <View style={styles.tagsRow}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>{build.mode}</Text>
          </View>
          <View style={[styles.tag, styles.useCaseTag]}>
            <Text style={styles.tagText}>{build.useCase}</Text>
          </View>
          <View style={[styles.accuracyBadge, { backgroundColor: `${badge.color}20` }]}>
            <Ionicons name={badge.icon as any} size={12} color={badge.color} />
            <Text style={[styles.accuracyText, { color: badge.color }]}>{badge.text}</Text>
          </View>
        </View>
        
        <Text style={styles.insight} numberOfLines={1}>{build.dna.insight}</Text>
        
        <View style={styles.footer}>
          <TouchableOpacity style={styles.viewButton} onPress={onPress}>
            <Text style={styles.viewButtonText}>View Build</Text>
            <Ionicons name="chevron-forward" size={16} color={Colors.primary} />
          </TouchableOpacity>
          
          <TouchableOpacity onPress={onSave} style={styles.saveButton}>
            <Ionicons 
              name={isSaved ? 'bookmark' : 'bookmark-outline'} 
              size={22} 
              color={isSaved ? Colors.accent : Colors.textSecondary} 
            />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    overflow: 'hidden',
  },
  gradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
  },
  nameContainer: {
    flex: 1,
  },
  buildName: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 2,
  },
  position: {
    fontSize: FontSize.sm,
    color: Colors.accent,
    fontWeight: '600',
  },
  overallContainer: {
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.md,
  },
  overallNumber: {
    fontSize: FontSize.xl,
    fontWeight: '800',
    color: Colors.text,
  },
  overallLabel: {
    fontSize: FontSize.xs,
    color: Colors.text,
    opacity: 0.8,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
    marginBottom: Spacing.sm,
  },
  tag: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  useCaseTag: {
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
  },
  tagText: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  accuracyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  accuracyText: {
    fontSize: FontSize.xs,
    fontWeight: '600',
  },
  insight: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    fontStyle: 'italic',
    marginBottom: Spacing.md,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  viewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  viewButtonText: {
    fontSize: FontSize.sm,
    color: Colors.primary,
    fontWeight: '600',
  },
  saveButton: {
    padding: Spacing.xs,
  },
});
