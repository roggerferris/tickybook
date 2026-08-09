import { Waves, Mountain, Building2, Plane, MapPinned } from 'lucide-react'

// Maps the "icon" string used in tours.json to an actual lucide-react component.
// Add more entries here as new tour packages use new icon names.
export const tourIconMap = {
  waves: Waves,
  mountain: Mountain,
  'building-2': Building2,
  plane: Plane,
}

export const fallbackTourIcon = MapPinned
