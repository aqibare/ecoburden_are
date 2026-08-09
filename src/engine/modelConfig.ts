import { ModelWeights } from '../types';

export const DEFAULT_MODEL_WEIGHTS: ModelWeights = {
  pressureWeights: {
    floodRob: 0.35,
    rainfall: 0.20,
    airQuality: 0.20,
    wastePollution: 0.15,
    populationExposure: 0.10
  },
  recoveryWeights: {
    healthcareAccess: 0.30,
    ktbPreparedness: 0.25,
    emergencyResponse: 0.20,
    greenSpace: 0.15,
    infrastructureReadiness: 0.10,
    socialVulnerability: 0.00 // Integrated inversely in non-vulnerabilities
  },
  overallWeights: {
    pressureFactor: 0.55,
    recoveryFactor: 0.45
  }
};

let currentWeights: ModelWeights = JSON.parse(JSON.stringify(DEFAULT_MODEL_WEIGHTS));

export function getModelWeights(): ModelWeights {
  return currentWeights;
}

export function updateModelWeights(newWeights: Partial<ModelWeights>): ModelWeights {
  currentWeights = {
    ...currentWeights,
    ...newWeights,
    pressureWeights: { ...currentWeights.pressureWeights, ...newWeights.pressureWeights },
    recoveryWeights: { ...currentWeights.recoveryWeights, ...newWeights.recoveryWeights },
    overallWeights: { ...currentWeights.overallWeights, ...newWeights.overallWeights }
  };
  return currentWeights;
}

export function resetModelWeights(): ModelWeights {
  currentWeights = JSON.parse(JSON.stringify(DEFAULT_MODEL_WEIGHTS));
  return currentWeights;
}
