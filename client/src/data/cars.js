// ---------- Image finder ----------
// Scans src/assets/cars and picks every photo whose name starts with the car's slug.
// Works with any extension: jpg, jpeg, png, webp, avif, gif, svg.
const files = import.meta.glob('/src/assets/cars/*.{jpg,jpeg,png,webp,avif,gif,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
})

// Photos are shown in this order. The first one is the card photo.
const viewOrder = ['front', 'side', 'rear', 'back', 'interior', 'dashboard']

const rank = (name, slug) => {
  if (name === slug) return -1
  const view = name.slice(slug.length + 1).replace(/\d+$/, '')
  const i = viewOrder.indexOf(view)
  return i === -1 ? 99 : i
}

const img = (slug) => {
  const pattern = new RegExp(`^${slug}(-[a-z0-9]+)?$`)

  return Object.entries(files)
    .map(([path, url]) => ({
      name: path.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase(),
      url,
    }))
    .filter((f) => pattern.test(f.name))
    .sort((a, b) => rank(a.name, slug) - rank(b.name, slug) || a.name.localeCompare(b.name))
    .map((f) => f.url)
}

// ---------- Car data ----------
// NOTE: prices and specs are sample placeholders. Replace with real figures before launch.
export const cars = [
  {
    id: 1, slug: 'byd-atto-3', name: 'BYD Atto 3', brand: 'byd',
    bodyType: 'SUV', fuel: 'Electric', drivetrain: 'FWD', price: 5500000,
    seats: 5, engine: '60.5 kWh battery', power: '201 hp', torque: '310 Nm',
    transmission: 'Single-speed automatic', efficiency: '420 km',
    description: 'A practical electric SUV with a spacious cabin and a rotating touchscreen.',
    highlights: ['Fast DC charging', 'Spacious 5-seat cabin', 'Panoramic sunroof'],
    images: img('byd-atto-3'),
  },
  {
    id: 2, slug: 'byd-seal', name: 'BYD Seal', brand: 'byd',
    bodyType: 'Sedan', fuel: 'Electric', drivetrain: 'RWD', price: 8500000,
    seats: 5, engine: '82.5 kWh battery', power: '308 hp', torque: '360 Nm',
    transmission: 'Single-speed automatic', efficiency: '520 km',
    description: 'A sporty long-range electric sedan with a low, sleek profile.',
    highlights: ['Long range', 'Sporty rear-wheel drive', 'Premium interior'],
    images: img('byd-seal'),
  },
  {
    id: 3, slug: 'byd-dolphin', name: 'BYD Dolphin', brand: 'byd',
    bodyType: 'Hatchback', fuel: 'Electric', drivetrain: 'FWD', price: 4500000,
    seats: 5, engine: '60.4 kWh battery', power: '204 hp', torque: '310 Nm',
    transmission: 'Single-speed automatic', efficiency: '427 km',
    description: 'A compact electric hatchback that’s easy to park and fun around town.',
    highlights: ['Compact city size', 'Quick acceleration', 'Modern infotainment'],
    images: img('byd-dolphin'),
  },
  {
    id: 4, slug: 'tata-nexon-ev', name: 'Tata Nexon EV', brand: 'tata',
    bodyType: 'SUV', fuel: 'Electric', drivetrain: 'FWD', price: 4000000,
    seats: 5, engine: '40.5 kWh battery', power: '143 hp', torque: '215 Nm',
    transmission: 'Single-speed automatic', efficiency: '350 km',
    description: 'A compact electric SUV that’s one of the most popular EVs in Nepal.',
    highlights: ['Strong build quality', 'Good ground clearance', 'Affordable running cost'],
    images: img('tata-nexon-ev'),
  },
  {
    id: 5, slug: 'hyundai-creta', name: 'Hyundai Creta', brand: 'hyundai',
    bodyType: 'SUV', fuel: 'Petrol', drivetrain: 'FWD', price: 6000000,
    seats: 5, engine: '1.5L petrol', power: '113 hp', torque: '144 Nm',
    transmission: 'CVT automatic', efficiency: '15 km/l',
    description: 'A comfortable, feature-rich compact SUV for city and highway.',
    highlights: ['Comfortable ride', 'Well-equipped cabin', 'Reliable petrol engine'],
    images: img('hyundai-creta'),
  },
  {
    id: 6, slug: 'suzuki-swift', name: 'Suzuki Swift', brand: 'suzuki',
    bodyType: 'Hatchback', fuel: 'Petrol', drivetrain: 'FWD', price: 3500000,
    seats: 5, engine: '1.2L petrol', power: '82 hp', torque: '112 Nm',
    transmission: 'Manual / AMT', efficiency: '22 km/l',
    description: 'A light, fuel-efficient hatchback that’s cheap to run and maintain.',
    highlights: ['Excellent mileage', 'Easy to drive in traffic', 'Low maintenance cost'],
    images: img('suzuki-swift'),
  },
  {
    id: 7, slug: 'mahindra-scorpio-n', name: 'Mahindra Scorpio-N', brand: 'mahindra',
    bodyType: 'SUV', fuel: 'Diesel', drivetrain: '4WD', price: 7500000,
    seats: 7, engine: '2.2L diesel', power: '172 hp', torque: '400 Nm',
    transmission: '6-speed manual / automatic', efficiency: '14 km/l',
    description: 'A tough body-on-frame SUV built for hills and rough roads.',
    highlights: ['4WD for hill roads', '7-seat layout', 'Strong diesel torque'],
    images: img('mahindra-scorpio-n'),
  },
  {
    id: 8, slug: 'mahindra-xuv700', name: 'Mahindra XUV700', brand: 'mahindra',
    bodyType: 'SUV', fuel: 'Diesel', drivetrain: 'AWD', price: 9000000,
    seats: 7, engine: '2.2L diesel', power: '182 hp', torque: '450 Nm',
    transmission: '6-speed automatic', efficiency: '14 km/l',
    description: 'A modern, tech-loaded three-row SUV with strong performance.',
    highlights: ['Advanced driver assistance', 'Powerful diesel', 'Premium cabin'],
    images: img('mahindra-xuv700'),
  },
  {
    id: 9, slug: 'proton-x50', name: 'Proton X50', brand: 'proton',
    bodyType: 'SUV', fuel: 'Petrol', drivetrain: 'FWD', price: 6500000,
    seats: 5, engine: '1.5L turbo petrol', power: '177 hp', torque: '255 Nm',
    transmission: '7-speed DCT', efficiency: '13 km/l',
    description: 'A sporty compact SUV with a punchy turbo engine and a loaded cabin.',
    highlights: ['Turbo performance', 'Modern design', 'Rich feature list'],
    images: img('proton-x50'),
  },
    {
    id: 10, slug: 'chery-q', name: 'Chery Q', brand: 'chery',
    bodyType: 'Crossover', fuel: 'Electric', drivetrain: 'RWD', price: 3449000,
    seats: 5, engine: '41.2 kWh LFP battery', power: '90 kW', torque: '115 Nm',
    transmission: 'Single-speed automatic', efficiency: '400 km (NEDC claimed)',
    description: 'A compact, urban-focused electric crossover with fast charging, V2L, advanced driver assistance and two trims: Comfort and Premium.',
    highlights: ['LFP battery with fast charging', 'V2L: power appliances from the car', 'ADAS safety package and 6 airbags'],
    images: img('chery-q'),
  },
  {
    id: 11, slug: 'dongfeng-nammi-vigo', name: 'Dongfeng Nammi Vigo', brand: 'dongfeng',
    bodyType: 'Hatchback', fuel: 'Electric', drivetrain: 'FWD', price: 3200000,
    seats: 5, engine: '30 kWh battery', power: '95 hp', torque: '200 Nm',
    transmission: 'Single-speed automatic', efficiency: '300 km',
    description: 'A compact family-friendly EV hatchback aimed at value buyers.',
    highlights: ['Budget-friendly EV', 'Decent range', 'Practical 5-seat cabin'],
    images: img('dongfeng-nammi-vigo'),
  },
]

export const getCar = (slug) => cars.find((c) => c.slug === slug)