import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface BuildAttributes {
  closeShot: number;
  drivingLayup: number;
  drivingDunk: number;
  standingDunk: number;
  postControl: number;
  midRange: number;
  threePointer: number;
  freeThrow: number;
  passAccuracy: number;
  ballHandle: number;
  speedWithBall: number;
  interiorDefense: number;
  perimeterDefense: number;
  steal: number;
  block: number;
  offensiveRebound: number;
  defensiveRebound: number;
  speed: number;
  acceleration: number;
  strength: number;
  vertical: number;
  stamina: number;
}

export interface BuildDNA {
  roleCore: string;
  usageLoad: string;
  riskProfile: number; // 1-5
  skillCeiling: string;
  metaLongevity: string;
  teamDependency: string;
  insight: string;
}

export interface Build {
  id: string;
  name: string;
  position: string;
  overall: number;
  accuracy: 'Reproducible' | 'CAP Only' | 'What-If';
  mode: 'MyCAREER' | 'CAP';
  useCase: 'Rec' | 'Pro-Am' | 'NBA' | 'Custom';
  dna: BuildDNA;
  attributes: BuildAttributes;
  createdAt: number;
}

interface BuildStore {
  builds: Build[];
  savedBuildIds: string[];
  hasHydrated: boolean;
  setHasHydrated: (state: boolean) => void;
  addBuild: (build: Build) => void;
  removeBuild: (buildId: string) => void;
  toggleSaveBuild: (buildId: string) => void;
  getSavedBuilds: () => Build[];
  clearAllBuilds: () => void;
}

export const useBuildStore = create<BuildStore>()(
  persist(
    (set, get) => ({
      builds: [],
      savedBuildIds: [],
      hasHydrated: false,

      setHasHydrated: (state) => set({ hasHydrated: state }),

      addBuild: (build) =>
        set((state) => ({
          builds: [build, ...state.builds],
        })),

      removeBuild: (buildId) =>
        set((state) => ({
          builds: state.builds.filter((b) => b.id !== buildId),
          savedBuildIds: state.savedBuildIds.filter((id) => id !== buildId),
        })),

      toggleSaveBuild: (buildId) => {
        const { savedBuildIds } = get();
        if (savedBuildIds.includes(buildId)) {
          set({ savedBuildIds: savedBuildIds.filter((id) => id !== buildId) });
        } else {
          set({ savedBuildIds: [...savedBuildIds, buildId] });
        }
      },

      getSavedBuilds: () => {
        const { builds, savedBuildIds } = get();
        return builds.filter((b) => savedBuildIds.includes(b.id));
      },

      clearAllBuilds: () =>
        set({
          builds: [],
          savedBuildIds: [],
        }),
    }),
    {
      name: 'buildctrl-storage',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
      partialize: (state) => ({
        builds: state.builds,
        savedBuildIds: state.savedBuildIds,
      }),
    }
  )
);

// Mock build generation logic
export function generateBuild(
  prompt: string,
  mode: 'MyCAREER' | 'CAP',
  useCase: 'Rec' | 'Pro-Am' | 'NBA' | 'Custom'
): Build {
  const lowerPrompt = prompt.toLowerCase();

  let name = 'Custom Build';
  let position = 'SG';
  let overall = Math.floor(Math.random() * 10) + 88;
  let accuracy: Build['accuracy'] = 'Reproducible';
  let roleCore = 'Versatile Scorer';
  let usageLoad = 'Primary Option';
  let riskProfile = 3;
  let skillCeiling = 'High';
  let metaLongevity = 'Season-Long';
  let teamDependency = 'Moderate';
  let insight = 'A balanced build that can contribute in multiple ways.';

  // Prime D Rose detection
  if (lowerPrompt.includes('rose') || lowerPrompt.includes('drose') || lowerPrompt.includes('prime')) {
    name = 'Prime D Rose';
    position = 'PG';
    overall = 96;
    accuracy = 'Reproducible';
    roleCore = 'Slashing Playmaker';
    usageLoad = 'High Usage (30%+)';
    riskProfile = 4;
    skillCeiling = 'Elite';
    metaLongevity = 'Perennial';
    teamDependency = 'Low';
    insight = 'Explosive guard who finishes through contact. Best in transition and PnR.';
  }
  // 2-Way Rim Attacker detection
  else if (lowerPrompt.includes('2-way') || lowerPrompt.includes('two-way') || lowerPrompt.includes('rim')) {
    name = '2-Way Rim Attacker';
    position = 'SF';
    overall = 94;
    accuracy = 'Reproducible';
    roleCore = 'Two-Way Wing';
    usageLoad = 'Secondary (20-25%)';
    riskProfile = 2;
    skillCeiling = 'High';
    metaLongevity = 'Season-Long';
    teamDependency = 'Moderate';
    insight = 'Lockdown defender who punishes closeouts. Thrives in structured offense.';
  }
  // Bullmaker detection
  else if (lowerPrompt.includes('bullmaker')) {
    name = 'Bullmaker';
    position = 'C';
    overall = 99;
    accuracy = 'What-If';
    roleCore = 'Post Anchor';
    usageLoad = 'Post-Centric (25%+)';
    riskProfile = 5;
    skillCeiling = 'Ceiling Breaker';
    metaLongevity = 'Experimental';
    teamDependency = 'High';
    insight = 'Theoretical max build. Dominates paint but requires spacing.';
  }

  // If CAP mode and was Reproducible, change to CAP Only
  if (mode === 'CAP' && accuracy === 'Reproducible') {
    accuracy = 'CAP Only';
  }

  const attributes = generateAttributes(position, overall);

  return {
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    name,
    position,
    overall,
    accuracy,
    mode,
    useCase,
    dna: {
      roleCore,
      usageLoad,
      riskProfile,
      skillCeiling,
      metaLongevity,
      teamDependency,
      insight,
    },
    attributes,
    createdAt: Date.now(),
  };
}

function generateAttributes(position: string, overall: number): BuildAttributes {
  const base = overall - 10;
  const variation = () => Math.floor(Math.random() * 25) + base - 10;
  const cap = (n: number) => Math.min(99, Math.max(25, n));

  // Position-specific attribute tendencies
  const isPG = position === 'PG';
  const isSG = position === 'SG';
  const isSF = position === 'SF';
  const isPF = position === 'PF';
  const isC = position === 'C';

  return {
    closeShot: cap(variation() + (isC || isPF ? 10 : 0)),
    drivingLayup: cap(variation() + (isPG || isSG ? 10 : 0)),
    drivingDunk: cap(variation() + (isSF ? 10 : 0)),
    standingDunk: cap(variation() + (isC || isPF ? 15 : -10)),
    postControl: cap(variation() + (isC ? 20 : isPF ? 10 : -15)),
    midRange: cap(variation() + (isSG ? 10 : 0)),
    threePointer: cap(variation() + (isSG ? 15 : isC ? -20 : 0)),
    freeThrow: cap(variation() + (isPG || isSG ? 10 : isC ? -10 : 0)),
    passAccuracy: cap(variation() + (isPG ? 20 : isC ? -15 : 0)),
    ballHandle: cap(variation() + (isPG ? 20 : isC ? -25 : 0)),
    speedWithBall: cap(variation() + (isPG ? 15 : isC ? -20 : 0)),
    interiorDefense: cap(variation() + (isC ? 20 : isPF ? 10 : -10)),
    perimeterDefense: cap(variation() + (isSF ? 15 : isPG || isSG ? 10 : -15)),
    steal: cap(variation() + (isPG ? 10 : isC ? -15 : 0)),
    block: cap(variation() + (isC ? 25 : isPF ? 15 : -15)),
    offensiveRebound: cap(variation() + (isC ? 15 : isPF ? 10 : -20)),
    defensiveRebound: cap(variation() + (isC ? 20 : isPF ? 15 : -15)),
    speed: cap(variation() + (isPG ? 10 : isC ? -15 : 0)),
    acceleration: cap(variation() + (isPG ? 10 : isC ? -15 : 0)),
    strength: cap(variation() + (isC ? 20 : isPF ? 10 : isPG ? -15 : 0)),
    vertical: cap(variation() + (isSF ? 10 : 0)),
    stamina: cap(variation()),
  };
}

// Generate initial mock builds
export function generateInitialBuilds(): Build[] {
  return [
    generateBuild('Prime D Rose build', 'MyCAREER', 'Pro-Am'),
    generateBuild('2-Way Rim Attacker', 'MyCAREER', 'Rec'),
    generateBuild('Bullmaker', 'MyCAREER', 'NBA'),
    generateBuild('Sharpshooter sniper', 'MyCAREER', 'Pro-Am'),
    generateBuild('Playmaking Shot Creator', 'CAP', 'Rec'),
    generateBuild('Glass Cleaning Finisher', 'MyCAREER', 'Rec'),
  ];
}
