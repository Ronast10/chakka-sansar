export const brands = [
  { slug: 'byd', name: 'BYD', country: 'China', founded: 1995, about: 'Started as a battery maker and became one of the world’s biggest electric vehicle companies.' },
  { slug: 'tata', name: 'Tata', country: 'India', founded: 1945, about: 'Part of the Tata Group, with a strong lineup of SUVs and a popular range of affordable EVs.' },
  { slug: 'hyundai', name: 'Hyundai', country: 'South Korea', founded: 1967, about: 'Known for well-equipped, reliable cars across hatchbacks, SUVs and electric models.' },
  { slug: 'suzuki', name: 'Suzuki', country: 'Japan', founded: 1909, about: 'A long-time favourite in Nepal for fuel-efficient, easy-to-maintain small cars.' },
  { slug: 'mahindra', name: 'Mahindra', country: 'India', founded: 1945, about: 'Specialises in rugged SUVs, with strong diesel and 4WD options.' },
  { slug: 'proton', name: 'Proton', country: 'Malaysia', founded: 1983, about: 'Malaysia’s national car brand, now making modern SUVs in partnership with Geely.' },
  { slug: 'chery', name: 'Chery', country: 'China', founded: 1997, about: 'One of China’s largest car exporters, offering budget-friendly petrol and electric cars.' },
  { slug: 'dongfeng', name: 'Dongfeng (Nammi)', country: 'China', founded: 1969, about: 'A major Chinese manufacturer whose Nammi line focuses on compact, affordable EVs.' },
]

export const getBrand = (slug) => brands.find((b) => b.slug === slug)