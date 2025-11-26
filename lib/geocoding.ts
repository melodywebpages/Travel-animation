// Geocoding utilities
// Will be implemented in later phases with Mapbox/Google Maps API

export interface GeocodeResult {
  name: string;
  latitude: number;
  longitude: number;
}

export async function geocodeCity(cityName: string): Promise<GeocodeResult> {
  // Placeholder - will be implemented in Phase 3
  throw new Error("Geocoding not yet implemented");
}

