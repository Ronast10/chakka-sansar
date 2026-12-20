export const bodyTypes = ['SUV', 'Crossover', 'Sedan', 'Hatchback', 'MPV']
export const drivetrains = ['FWD', 'RWD', 'AWD', '4WD']
export const fuels = ['Electric', 'Petrol', 'Diesel', 'Hybrid']

export const priceRanges = [
  { value: 'under-30', label: 'Under 30 lakh', min: 0, max: 3000000 },
  { value: '30-50', label: '30 – 50 lakh', min: 3000000, max: 5000000 },
  { value: '50-80', label: '50 – 80 lakh', min: 5000000, max: 8000000 },
  { value: 'above-80', label: 'Above 80 lakh', min: 8000000, max: Infinity },
]