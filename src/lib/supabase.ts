import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { KelurahanData, SimulationParams } from '../types';

// Safely access Vite environment variables
const env = (import.meta as any).env || {};
const supabaseUrl = env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = (): boolean => {
  return Boolean(supabaseUrl && supabaseAnonKey && supabaseUrl.startsWith('https://'));
};

// Create client if configured, otherwise null
export const supabase: SupabaseClient | null = isSupabaseConfigured()
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export interface PublicValidationRecord {
  id?: string;
  kelurahan_id: string;
  indicator_key: string;
  indicator_name: string;
  reporter_role: string;
  reporter_name: string;
  measurement_value: string;
  collection_method: string;
  gps_coords: string;
  validation_notes: string;
  uploaded_file?: string;
  created_at?: string;
}

export interface SimulationRecord {
  id?: string;
  kelurahan_id: string;
  kelurahan_name: string;
  params: SimulationParams;
  baseline_ceri: number | null;
  simulated_ceri: number | null;
  ceri_delta: number;
  estimated_budget_miliar: number;
  created_at?: string;
}

/**
 * Fetch all Kelurahan data from Supabase DB table `kelurahan_data`.
 * Falls back to local database array if Supabase is not yet configured or on network error.
 */
export async function fetchKelurahanDataFromSupabase(fallbackData: KelurahanData[]): Promise<KelurahanData[]> {
  if (!supabase) {
    console.info('Supabase client not initialized (missing VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY). Using local dataset.');
    return fallbackData;
  }

  try {
    const { data, error } = await supabase
      .from('kelurahan_data')
      .select('*')
      .order('name', { ascending: true });

    if (error || !data || data.length === 0) {
      if (error) console.warn('Supabase fetch error for kelurahan_data:', error.message);
      return fallbackData;
    }

    // Map DB record back to KelurahanData structure
    const dbItems: KelurahanData[] = data.map((item: any): KelurahanData => ({
      id: item.id,
      name: item.name,
      kecamatan: item.kecamatan,
      coordinates: item.coordinates || [-6.9666, 110.4167],
      population: item.population,
      areaKm2: item.area_km2,
      pressure: {
        floodRobRisk: item.flood_rob_risk ?? null,
        extremeRainfall: item.extreme_rainfall ?? null,
        airQualityISPU: item.air_quality_ispu ?? null,
        wastePollutionScore: item.waste_pollution_score ?? null,
        populationExposureDensity: item.population_exposure_density ?? null,
      },
      recovery: {
        healthcareAccessRadius: item.healthcare_access_radius ?? null,
        ktbPreparednessScore: item.ktb_preparedness_score ?? null,
        emergencyResponseTimeMinutes: item.emergency_response_time_minutes ?? null,
        greenSpaceRatio: item.green_space_ratio ?? null,
        infrastructureReadiness: item.infrastructure_readiness ?? null,
        povertyVulnerabilityRate: item.poverty_vulnerability_rate ?? null,
      },
      confidence: item.confidence || 'MEDIUM',
      dataGaps: item.data_gaps || [],
      primarySourceIds: item.primary_source_ids || []
    }));

    // Merge fallback items that are not yet in Supabase
    const dbIds = new Set(dbItems.map(item => item.id));
    const missingFromDb = fallbackData.filter(item => !dbIds.has(item.id));

    // Async sync missing items to Supabase in background
    if (missingFromDb.length > 0) {
      missingFromDb.forEach(item => {
        upsertKelurahanToSupabase(item);
      });
    }

    return [...dbItems, ...missingFromDb];
  } catch (err) {
    console.error('Unexpected error fetching kelurahan from Supabase:', err);
    return fallbackData;
  }
}

/**
 * Save or update a Kelurahan record in Supabase `kelurahan_data`.
 */
export async function upsertKelurahanToSupabase(kelurahan: KelurahanData): Promise<boolean> {
  if (!supabase) return false;

  try {
    const dbRecord = {
      id: kelurahan.id,
      name: kelurahan.name,
      kecamatan: kelurahan.kecamatan,
      coordinates: kelurahan.coordinates,
      population: kelurahan.population,
      area_km2: kelurahan.areaKm2,
      flood_rob_risk: kelurahan.pressure.floodRobRisk,
      extreme_rainfall: kelurahan.pressure.extremeRainfall,
      air_quality_ispu: kelurahan.pressure.airQualityISPU,
      waste_pollution_score: kelurahan.pressure.wastePollutionScore,
      population_exposure_density: kelurahan.pressure.populationExposureDensity,
      healthcare_access_radius: kelurahan.recovery.healthcareAccessRadius,
      ktb_preparedness_score: kelurahan.recovery.ktbPreparednessScore,
      emergency_response_time_minutes: kelurahan.recovery.emergencyResponseTimeMinutes,
      green_space_ratio: kelurahan.recovery.greenSpaceRatio,
      infrastructure_readiness: kelurahan.recovery.infrastructureReadiness,
      poverty_vulnerability_rate: kelurahan.recovery.povertyVulnerabilityRate,
      confidence: kelurahan.confidence,
      data_gaps: kelurahan.dataGaps,
      primary_source_ids: kelurahan.primarySourceIds,
      updated_at: new Date().toISOString()
    };

    const { error } = await supabase
      .from('kelurahan_data')
      .upsert(dbRecord, { onConflict: 'id' });

    if (error) {
      console.error('Error upserting kelurahan to Supabase:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.error('Error upserting kelurahan to Supabase:', err);
    return false;
  }
}

/**
 * Save a simulation scenario run to Supabase `simulations` table.
 */
export async function saveSimulationToSupabase(record: SimulationRecord): Promise<boolean> {
  if (!supabase) return false;

  try {
    const { error } = await supabase
      .from('simulations')
      .insert({
        kelurahan_id: record.kelurahan_id,
        kelurahan_name: record.kelurahan_name,
        params: record.params,
        baseline_ceri: record.baseline_ceri,
        simulated_ceri: record.simulated_ceri,
        ceri_delta: record.ceri_delta,
        estimated_budget_miliar: record.estimated_budget_miliar,
        created_at: new Date().toISOString()
      });

    if (error) {
      console.error('Error saving simulation to Supabase:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.error('Error saving simulation to Supabase:', err);
    return false;
  }
}

/**
 * Save a public validation submission to Supabase `public_validations` table.
 */
export async function savePublicValidationToSupabase(record: PublicValidationRecord): Promise<boolean> {
  if (!supabase) return false;

  try {
    const { error } = await supabase
      .from('public_validations')
      .insert({
        kelurahan_id: record.kelurahan_id,
        indicator_key: record.indicator_key,
        indicator_name: record.indicator_name,
        reporter_role: record.reporter_role,
        reporter_name: record.reporter_name,
        measurement_value: record.measurement_value,
        collection_method: record.collection_method,
        gps_coords: record.gps_coords,
        validation_notes: record.validation_notes,
        uploaded_file: record.uploaded_file || null,
        created_at: new Date().toISOString()
      });

    if (error) {
      console.error('Error saving public validation to Supabase:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.error('Error saving public validation to Supabase:', err);
    return false;
  }
}

/**
 * Fetch public validations for a specific kelurahan or all from Supabase.
 */
export async function fetchPublicValidationsFromSupabase(kelurahanId?: string): Promise<PublicValidationRecord[]> {
  if (!supabase) return [];

  try {
    let query = supabase
      .from('public_validations')
      .select('*')
      .order('created_at', { ascending: false });

    if (kelurahanId) {
      query = query.eq('kelurahan_id', kelurahanId);
    }

    const { data, error } = await query;
    if (error || !data) return [];
    return data;
  } catch (err) {
    console.error('Error fetching public validations:', err);
    return [];
  }
}
