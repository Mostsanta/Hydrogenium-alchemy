
export interface MoleculeData {
  name: string;
  formula: string;
  molecularMass: number;
  valence: string;
  activityProbability: number;
  aggressiveness: number;
  inertness: number;
  description: string;
  visualPrompt: string;
}

export interface TransmutationResult {
  id: string;
  data: MoleculeData;
  imageUrl: string;
  timestamp: number;
}
