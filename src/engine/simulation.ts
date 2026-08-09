import { ComputedCERI, InterventionPriorityItem, KelurahanData, SimulationParams } from '../types';
import { computeKelurahanCERI } from './ceri';

export function runInterventionSimulation(
  kelurahan: KelurahanData,
  params: SimulationParams
): { 
  baseline: ComputedCERI; 
  simulated: ComputedCERI; 
  ceriDelta: number; 
  epiDelta: number; 
  rciDelta: number;
  estimatedBudgetMiliar: number;
  costPerCERIPoint: number;
} {
  const baseline = computeKelurahanCERI(kelurahan);

  // Apply simulated modifications to cloned data
  const simulatedData: KelurahanData = JSON.parse(JSON.stringify(kelurahan));

  // 1. Flood mitigation
  if (simulatedData.pressure.floodRobRisk !== null && params.floodMitigationBoost > 0) {
    const reductionFactor = (100 - params.floodMitigationBoost) / 100;
    simulatedData.pressure.floodRobRisk = Math.max(0, Math.round(simulatedData.pressure.floodRobRisk * reductionFactor));
  }

  // 2. Air quality improvement
  if (simulatedData.pressure.airQualityISPU !== null && params.airQualityImprovement > 0) {
    const reductionFactor = (100 - params.airQualityImprovement) / 100;
    simulatedData.pressure.airQualityISPU = Math.max(0, Math.round(simulatedData.pressure.airQualityISPU * reductionFactor));
  }

  // 3. KTB Preparedness upgrade
  if (simulatedData.recovery.ktbPreparednessScore !== null && params.ktbPreparednessUpgrade > 0) {
    simulatedData.recovery.ktbPreparednessScore = Math.min(
      100,
      Math.round(simulatedData.recovery.ktbPreparednessScore + params.ktbPreparednessUpgrade)
    );
  }

  // 4. Healthcare facility expansion
  if (simulatedData.recovery.healthcareAccessRadius !== null && params.healthcareFacilityExpansion > 0) {
    // Improves radius (closer access)
    const factor = (100 - params.healthcareFacilityExpansion) / 100;
    simulatedData.recovery.healthcareAccessRadius = Math.max(
      0.3,
      Math.round(simulatedData.recovery.healthcareAccessRadius * factor * 10) / 10
    );
  }

  // 5. Green infrastructure boost
  if (simulatedData.recovery.greenSpaceRatio !== null && params.greenInfrastructureBoost > 0) {
    simulatedData.recovery.greenSpaceRatio = Math.min(
      45,
      Math.round(simulatedData.recovery.greenSpaceRatio + params.greenInfrastructureBoost)
    );
  }

  // 6. Infrastructure fortification
  if (simulatedData.recovery.infrastructureReadiness !== null && params.infrastructureFortification > 0) {
    simulatedData.recovery.infrastructureReadiness = Math.min(
      100,
      Math.round(simulatedData.recovery.infrastructureReadiness + params.infrastructureFortification)
    );
  }

  // 7. Circular Economy & Waste Recycling Boost
  const recyclingBoost = params.wasteRecyclingBoost || 0;
  if (simulatedData.circularEconomy) {
    const currentCap = simulatedData.circularEconomy.bankSampahCapacity || 5;
    const currentRate = simulatedData.circularEconomy.organicRecyclingRate || 30;
    
    const newCap = Math.round((currentCap * (1 + (recyclingBoost * 0.01))) * 10) / 10;
    const newRate = Math.min(95, Math.round(currentRate + (recyclingBoost * 0.5)));
    const newTpaRed = Math.round((newCap * (newRate / 100)) * 10) / 10;
    const newCompVal = Math.round((newTpaRed * 2.2) * 10) / 10;

    simulatedData.circularEconomy = {
      bankSampahCapacity: newCap,
      organicRecyclingRate: newRate,
      tpaWasteReductionTon: newTpaRed,
      compostingEconomicValue: newCompVal
    };

    simulatedData.recovery.bankSampahCapacity = newCap;
    simulatedData.recovery.organicRecyclingRate = newRate;
    simulatedData.recovery.compostingEconomicValue = newCompVal;
  }

  // Recalculate Eco-Health Indicators based on updated simulation values
  if (simulatedData.ecoHealth) {
    const flood = simulatedData.pressure.floodRobRisk ?? 30;
    const waste = simulatedData.pressure.wastePollutionScore ?? 40;
    const ispu = simulatedData.pressure.airQualityISPU ?? 60;
    const green = simulatedData.recovery.greenSpaceRatio ?? 15;

    const newIspaRisk = Math.round(Math.min(98, Math.max(10, flood * 0.45 + waste * 0.35 + (ispu - 35) * 0.2)));
    const newGreenHealth = Math.round(Math.min(50, green * 0.88) * 10) / 10;
    const baseIspaRed = kelurahan.ecoHealth?.ispaReductionPotentialPercent || 20;
    const extraBoost = Math.round((params.floodMitigationBoost * 0.25) + (params.airQualityImprovement * 0.2) + (params.greenInfrastructureBoost * 0.15) + (recyclingBoost * 0.1));
    const newIspaRed = Math.min(65, baseIspaRed + extraBoost);

    simulatedData.ecoHealth = {
      airQualityISPU: ispu,
      ispaDhfRiskScore: newIspaRisk,
      greenSpaceHealthAccess: newGreenHealth,
      ispaReductionPotentialPercent: newIspaRed
    };
    simulatedData.pressure.ispaDhfRiskScore = newIspaRisk;
  }

  const simulated = computeKelurahanCERI(simulatedData);

  const ceriDelta = (simulated.ceriScore ?? 0) - (baseline.ceriScore ?? 0);
  const epiDelta = (simulated.epiScore ?? 0) - (baseline.epiScore ?? 0); // Negative = better
  const rciDelta = (simulated.rciScore ?? 0) - (baseline.rciScore ?? 0); // Positive = better

  // Estimated budget calculation based on realistic municipal infrastructure costs in Semarang
  const floodCost = (params.floodMitigationBoost / 50) * 15.0; // Max 15 Miliar for drainage pumps & polder
  const ktbCost = (params.ktbPreparednessUpgrade / 50) * 2.5; // Max 2.5 Miliar for KTB training & logistics
  const greenCost = (params.greenInfrastructureBoost / 30) * 6.0; // Max 6 Miliar for green spaces
  const airCost = (params.airQualityImprovement / 40) * 3.0; // Max 3 Miliar for emission control
  const healthCost = (params.healthcareFacilityExpansion / 50) * 4.0; // Max 4 Miliar for clinics
  const infraCost = (params.infrastructureFortification / 40) * 8.0; // Max 8 Miliar for micro drains

  const estimatedBudgetMiliar = Math.round((floodCost + ktbCost + greenCost + airCost + healthCost + infraCost) * 10) / 10;
  const costPerCERIPoint = ceriDelta > 0 ? Math.round((estimatedBudgetMiliar / ceriDelta) * 100) / 100 : 0;

  return {
    baseline,
    simulated,
    ceriDelta: Math.round(ceriDelta * 10) / 10,
    epiDelta: Math.round(epiDelta * 10) / 10,
    rciDelta: Math.round(rciDelta * 10) / 10,
    estimatedBudgetMiliar,
    costPerCERIPoint
  };
}

export function generateInterventionPriorityMatrix(
  kelurahanList: KelurahanData[]
): InterventionPriorityItem[] {
  const priorities: InterventionPriorityItem[] = [];

  kelurahanList.forEach(k => {
    const ceri = computeKelurahanCERI(k);

    // If Flood risk is high (>60)
    if (k.pressure.floodRobRisk && k.pressure.floodRobRisk > 50) {
      priorities.push({
        id: `PRIO-FLOOD-${k.id}`,
        title: `Pembangunan Pompa & Tanggul Rob di ${k.name}`,
        category: 'FLOOD',
        targetKecamatan: k.kecamatan,
        expectedCERIDelta: 14.5,
        affectedPopulation: k.population,
        feasibility: 'MEDIUM',
        estimatedEffort: 'HIGH',
        priorityScore: Math.round((100 - (ceri.ceriScore ?? 50)) * (k.population / 10000) * 1.5),
        recommendation: `Peningkatan kapasitas stasiun pompa drainase dan peninggian polder untuk menurunkan beban genangan di ${k.name}.`
      });
    }

    // If KTB preparedness is low (<50)
    if (k.recovery.ktbPreparednessScore && k.recovery.ktbPreparednessScore < 60) {
      priorities.push({
        id: `PRIO-KTB-${k.id}`,
        title: `Aktivasi Kelurahan Tangguh Bencana (KTB) ${k.name}`,
        category: 'PREPAREDNESS',
        targetKecamatan: k.kecamatan,
        expectedCERIDelta: 10.2,
        affectedPopulation: k.population,
        feasibility: 'HIGH',
        estimatedEffort: 'LOW',
        priorityScore: Math.round((100 - (ceri.ceriScore ?? 50)) * (k.population / 10000) * 1.8),
        recommendation: `Pelatihan logistik kebencanaan, pemetaan jalur evakuasi mandiri, dan integrasi jejaring komunikasi BPBD.`
      });
    }

    // If Green space is low (<15%)
    if (k.recovery.greenSpaceRatio && k.recovery.greenSpaceRatio < 15) {
      priorities.push({
        id: `PRIO-GREEN-${k.id}`,
        title: `Ekspansi Taman Serapan & RTH Publik ${k.name}`,
        category: 'GREEN',
        targetKecamatan: k.kecamatan,
        expectedCERIDelta: 8.4,
        affectedPopulation: k.population,
        feasibility: 'HIGH',
        estimatedEffort: 'MEDIUM',
        priorityScore: Math.round((100 - (ceri.ceriScore ?? 50)) * (k.population / 10000) * 1.2),
        recommendation: `Revitalisasi lahan kosong menjadi RTH publik dan sumur resapan komunal untuk mengurangi panas & genangan lokal.`
      });
    }
  });

  return priorities.sort((a, b) => b.priorityScore - a.priorityScore).slice(0, 8);
}
