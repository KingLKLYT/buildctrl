import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useBuildStore, generateBuild } from '../src/store/buildStore';
import { Colors, Spacing, FontSize, BorderRadius } from '../src/constants/theme';
import CircuitBackground from '../src/components/CircuitBackground';

const SUGGESTED_CHIPS = [
  'Prime D Rose',
  '2-Way Rim Attacker',
  'Bullmaker',
  'Sharpshooting Facilitator',
  'Glass Cleaning Finisher',
  'Slashing Playmaker',
];

const MODES = ['MyCAREER', 'CAP'] as const;
const USE_CASES = ['Rec', 'Pro-Am', 'NBA', 'Custom'] as const;

export default function BuildStudioScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const { addBuild } = useBuildStore();
  
  const [prompt, setPrompt] = useState((params.prefill as string) || '');
  const [mode, setMode] = useState<typeof MODES[number]>('MyCAREER');
  const [useCase, setUseCase] = useState<typeof USE_CASES[number]>('Rec');
  const [isGenerating, setIsGenerating] = useState(false);
  
  const handleChipPress = (chip: string) => {
    setPrompt(chip);
  };
  
  const handleGenerate = async () => {
    if (!prompt.trim()) {
      Alert.alert('Enter a Prompt', 'Please describe the build you want to create.');
      return;
    }
    
    setIsGenerating(true);
    
    // Simulate generation delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const newBuild = generateBuild(prompt, mode, useCase);
    addBuild(newBuild);
    
    setIsGenerating(false);
    
    // Navigate to the new build detail
    router.replace({ pathname: '/build-detail', params: { buildId: newBuild.id } });
  };
  
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <CircuitBackground />
      
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + Spacing.sm }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>Build Studio</Text>
        <View style={styles.backButton} />
      </View>
      
      <ScrollView 
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Prompt Input */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Describe Your Build</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={prompt}
              onChangeText={setPrompt}
              placeholder="e.g., Prime D Rose, 2-Way Rim Attacker..."
              placeholderTextColor={Colors.textMuted}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
            />
          </View>
        </View>
        
        {/* Suggested Chips */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Presets</Text>
          <View style={styles.chipsContainer}>
            {SUGGESTED_CHIPS.map((chip) => (
              <TouchableOpacity
                key={chip}
                style={[
                  styles.chip,
                  prompt === chip && styles.chipActive,
                ]}
                onPress={() => handleChipPress(chip)}
              >
                <Text style={[
                  styles.chipText,
                  prompt === chip && styles.chipTextActive,
                ]}>{chip}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        {/* Mode Toggle */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Game Mode</Text>
          <View style={styles.toggleContainer}>
            {MODES.map((m) => (
              <TouchableOpacity
                key={m}
                style={[
                  styles.toggleButton,
                  mode === m && styles.toggleButtonActive,
                ]}
                onPress={() => setMode(m)}
              >
                <Text style={[
                  styles.toggleText,
                  mode === m && styles.toggleTextActive,
                ]}>{m}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        {/* Use Case Toggle */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Use Case</Text>
          <View style={styles.toggleContainer}>
            {USE_CASES.map((uc) => (
              <TouchableOpacity
                key={uc}
                style={[
                  styles.toggleButton,
                  styles.useCaseButton,
                  useCase === uc && styles.toggleButtonAccent,
                ]}
                onPress={() => setUseCase(uc)}
              >
                <Text style={[
                  styles.toggleText,
                  useCase === uc && styles.toggleTextActive,
                ]}>{uc}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        {/* Generate Button */}
        <TouchableOpacity
          style={styles.generateButton}
          onPress={handleGenerate}
          disabled={isGenerating}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={[Colors.primary, Colors.primaryDark]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.generateGradient}
          >
            {isGenerating ? (
              <Text style={styles.generateText}>Generating...</Text>
            ) : (
              <>
                <Ionicons name="flash" size={24} color={Colors.text} />
                <Text style={styles.generateText}>Generate Build</Text>
              </>
            )}
          </LinearGradient>
        </TouchableOpacity>
        
        <View style={{ height: 40 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.md,
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: FontSize.xl,
    fontWeight: '700',
    color: Colors.text,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: Spacing.lg,
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  inputContainer: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    overflow: 'hidden',
  },
  input: {
    padding: Spacing.md,
    fontSize: FontSize.md,
    color: Colors.text,
    minHeight: 100,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  chip: {
    backgroundColor: Colors.card,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  chipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  chipText: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  chipTextActive: {
    color: Colors.text,
  },
  toggleContainer: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  toggleButton: {
    flex: 1,
    backgroundColor: Colors.card,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  useCaseButton: {
    paddingVertical: Spacing.sm,
  },
  toggleButtonActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  toggleButtonAccent: {
    backgroundColor: Colors.accentDark,
    borderColor: Colors.accent,
  },
  toggleText: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  toggleTextActive: {
    color: Colors.text,
  },
  generateButton: {
    marginTop: Spacing.lg,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  generateGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.lg,
  },
  generateText: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: Colors.text,
  },
});
