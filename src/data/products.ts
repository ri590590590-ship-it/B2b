/**
 * Product catalogue — centralized data store.
 * In a Supabase-connected deployment these helpers would query the database;
 * the shape (categories → products → product detail) stays identical.
 */

export type Availability = 'in-stock' | 'limited' | 'out-of-stock'

export interface Product {
  id: string
  slug: string
  name: string
  category: string
  subcategory: string
  shortDescription: string
  description: string
  specifications: Record<string, string>
  features: string[]
  image: string
  gallery?: string[]
  price: string
  availability: Availability
  minOrder: string
  brand: string
  featured?: boolean
}

export interface Category {
  id: string
  slug: string
  name: string
  description: string
  image: string
  icon: string
}

export const categories: Category[] = [
  {
    id: 'industrial',
    slug: 'industrial',
    name: 'Industrial Supplies',
    description: 'High-quality industrial supplies for manufacturing and production facilities',
    image: '/images/products/industrial-bearings.jpg',
    icon: 'Factory',
  },
  {
    id: 'electronics',
    slug: 'electronics',
    name: 'Electronics & Components',
    description: 'Electronic components, circuits, and professional equipment',
    image: '/images/products/arduino-kit.jpg',
    icon: 'Cpu',
  },
  {
    id: 'plumbing',
    slug: 'plumbing',
    name: 'Plumbing & Pipes',
    description: 'Complete plumbing solutions including pipes, fittings, and fixtures',
    image: '/images/products/pvc-fittings.jpg',
    icon: 'Wrench',
  },
  {
    id: 'tools',
    slug: 'tools',
    name: 'Tools & Equipment',
    description: 'Professional-grade tools and equipment for various applications',
    image: '/images/products/drill-set.jpg',
    icon: 'Hammer',
  },
  {
    id: 'safety',
    slug: 'safety',
    name: 'Safety Equipment',
    description: 'Industrial safety gear and protective equipment',
    image: '/images/products/helmet-set.jpg',
    icon: 'ShieldCheck',
  },
]

export const products: Product[] = [
  {
    id: 'ind-001',
    slug: 'industrial-bearings',
    name: 'Industrial Bearings Set',
    category: 'industrial',
    subcategory: 'bearings',
    shortDescription: 'High-precision industrial bearings for machinery',
    description:
      'Premium quality industrial bearings designed for heavy-duty applications. These bearings provide smooth rotation and reduced friction for optimal machinery performance, with precision-ground raceways and sealed construction for long service life.',
    specifications: {
      Type: 'Deep Groove Ball Bearing',
      'Inner Diameter': '20mm',
      'Outer Diameter': '47mm',
      Width: '14mm',
      Material: 'Chrome Steel',
      'Load Rating': '12.8 kN',
      'Speed Rating': '17000 RPM',
    },
    features: ['High precision', 'Low friction', 'Long lasting', 'Heat resistant'],
    image: '/images/products/industrial-bearings.jpg',
    price: '$45.00',
    availability: 'in-stock',
    minOrder: '10 pieces',
    brand: 'SKF Pro',
    featured: true,
  },
  {
    id: 'ind-002',
    slug: 'steel-pipes',
    name: 'Galvanized Steel Pipes',
    category: 'industrial',
    subcategory: 'pipes',
    shortDescription: 'Corrosion-resistant galvanized steel pipes',
    description:
      'Heavy-duty galvanized steel pipes suitable for industrial, construction, and plumbing applications. Features superior corrosion resistance with a uniform zinc coating and precision-rolled construction.',
    specifications: {
      Diameter: '2 inches',
      Length: '6 meters',
      'Wall Thickness': '3mm',
      Material: 'Galvanized Steel',
      Coating: 'Zinc Plated',
      'Pressure Rating': '300 PSI',
    },
    features: ['Corrosion resistant', 'Durable', 'Weather proof', 'Easy installation'],
    image: '/images/products/steel-pipes.jpg',
    price: '$85.00',
    availability: 'in-stock',
    minOrder: '20 pieces',
    brand: 'SteelCore',
  },
  {
    id: 'ind-003',
    slug: 'conveyor-belts',
    name: 'Industrial Conveyor Belt',
    category: 'industrial',
    subcategory: 'conveyors',
    shortDescription: 'Heavy-duty conveyor belt for production lines',
    description:
      'Multi-ply rubber conveyor belt engineered for continuous industrial duty. Reinforced with high-tensile fabric layers and abrasion-resistant covers for demanding material-handling applications.',
    specifications: {
      Width: '600mm',
      Thickness: '10mm',
      'Tensile Strength': '800 N/mm',
      Layers: '4-ply',
      'Operating Temp': '-20°C to 80°C',
    },
    features: ['Abrasion resistant', 'High tensile strength', 'Flexible', 'Long service life'],
    image: '/images/products/conveyor-belts.jpg',
    price: '$320.00',
    availability: 'limited',
    minOrder: '5 meters',
    brand: 'BeltMaster',
    featured: true,
  },
  {
    id: 'ind-004',
    slug: 'hydraulic-hoses',
    name: 'Hydraulic Hose Assembly',
    category: 'industrial',
    subcategory: 'hoses',
    shortDescription: 'High-pressure hydraulic hose assemblies',
    description:
      'SAE 100R2AT high-pressure hydraulic hoses with crimped steel fittings, suitable for construction, agriculture, and industrial hydraulic systems up to 4000 PSI.',
    specifications: {
      'Inner Diameter': '12mm',
      'Working Pressure': '250 bar',
      'Burst Pressure': '1000 bar',
      'Temperature': '-40°C to 100°C',
      Fittings: 'JIC 3/4"',
    },
    features: ['High pressure rating', 'Oil resistant', 'Reinforced', 'Tested assemblies'],
    image: '/images/products/hydraulic-hoses.jpg',
    price: '$28.00',
    availability: 'in-stock',
    minOrder: '25 units',
    brand: 'HydraFlex',
  },
  {
    id: 'ele-001',
    slug: 'arduino-kit',
    name: 'Arduino Starter Kit Pro',
    category: 'electronics',
    subcategory: 'microcontrollers',
    shortDescription: 'Complete Arduino development kit',
    description:
      'Professional Arduino starter kit with all essential components for learning electronics and prototyping. Includes board, sensors, and a detailed guide with 25+ projects.',
    specifications: {
      Board: 'Arduino Uno R3',
      Components: '200+ pieces',
      Projects: '25+ tutorials',
      Display: 'LCD 16x2',
      Power: 'USB + Battery',
    },
    features: ['Beginner friendly', 'Comprehensive', 'Project based', 'Quality components'],
    image: '/images/products/arduino-kit.jpg',
    price: '$65.00',
    availability: 'in-stock',
    minOrder: '5 kits',
    brand: 'ElectroLab',
    featured: true,
  },
  {
    id: 'ele-002',
    slug: 'power-supply',
    name: 'Industrial Power Supply 24V',
    category: 'electronics',
    subcategory: 'power',
    shortDescription: '24V industrial grade power supply',
    description:
      'Reliable switching power supply for industrial automation and control systems. Features a compact DIN-rail design with high efficiency and full protection circuitry.',
    specifications: {
      Output: '24V DC',
      Power: '360W',
      Input: '110-240V AC',
      Efficiency: '88%',
      Protection: 'OVP, OCP, SCP',
    },
    features: ['High efficiency', 'Compact', 'Protected', 'Silent operation'],
    image: '/images/products/power-supply.jpg',
    price: '$55.00',
    availability: 'in-stock',
    minOrder: '10 units',
    brand: 'PowerTech',
  },
  {
    id: 'ele-003',
    slug: 'raspberry-pi-5',
    name: 'Raspberry Pi 5 8GB',
    category: 'electronics',
    subcategory: 'computing',
    shortDescription: 'High-performance single-board computer',
    description:
      'Raspberry Pi 5 with 8GB RAM — the fastest, most powerful single-board computer yet. Ideal for industrial IoT gateways, edge computing, and professional prototyping.',
    specifications: {
      CPU: 'Broadcom BCM2712 quad-core A76',
      RAM: '8GB LPDDR4X',
      Storage: 'MicroSD / NVMe',
      'I/O': '2× USB3, 2× USB2, 2× HDMI',
      Connectivity: 'Wi-Fi 6, BT 5.0',
    },
    features: ['Quad-core A76', '8GB RAM', 'Wi-Fi 6', 'H.265 4K decode'],
    image: '/images/products/raspberry-pi-5.jpg',
    price: '$89.00',
    availability: 'in-stock',
    minOrder: '3 units',
    brand: 'Raspberry Pi',
    featured: true,
  },
  {
    id: 'ele-004',
    slug: 'industrial-sensors',
    name: 'Industrial Sensor Pack',
    category: 'electronics',
    subcategory: 'sensors',
    shortDescription: 'Proximity, temperature and pressure sensors',
    description:
      'Assorted industrial-grade sensors for automation projects: inductive proximity, thermocouple temperature, and pressure transducers with standard M12 connectors.',
    specifications: {
      'Proximity': 'M12 inductive, 8mm range',
      'Temperature': 'Type-K thermocouple, -50–400°C',
      'Pressure': '0–10 bar transducer',
      Output: 'NPN / 4-20mA',
      Connector: 'M12 4-pin',
    },
    features: ['Automation ready', 'Standard connectors', 'Industrial IP67', 'Wide range'],
    image: '/images/products/industrial-sensors.jpg',
    price: '$140.00',
    availability: 'limited',
    minOrder: '5 packs',
    brand: 'SensorPro',
  },
  {
    id: 'plu-001',
    slug: 'pvc-fittings',
    name: 'PVC Pipe Fittings Kit',
    category: 'plumbing',
    subcategory: 'fittings',
    shortDescription: 'Complete PVC fittings assortment',
    description:
      'Professional-grade PVC pipe fittings including elbows, tees, couplings, and adapters. Perfect for residential and commercial plumbing systems.',
    specifications: {
      Size: '1/2" to 2"',
      Material: 'PVC',
      Type: 'Schedule 40',
      Quantity: '100 pieces',
      Color: 'White',
    },
    features: ['Leak proof', 'Easy install', 'Chemical resistant', 'UV resistant'],
    image: '/images/products/pvc-fittings.jpg',
    price: '$120.00',
    availability: 'in-stock',
    minOrder: '5 kits',
    brand: 'FlowLine',
  },
  {
    id: 'plu-002',
    slug: 'water-heater',
    name: 'Commercial Water Heater',
    category: 'plumbing',
    subcategory: 'heaters',
    shortDescription: 'High-capacity commercial water heater',
    description:
      'Industrial-grade commercial water heater with large capacity for hotels, hospitals, and manufacturing facilities. Features energy-efficient insulation and smart temperature controls.',
    specifications: {
      Capacity: '80 gallons',
      Type: 'Tank',
      Power: '4500W',
      Recovery: '21 GPH',
      Warranty: '10 years',
    },
    features: ['Large capacity', 'Energy efficient', 'Durable tank', 'Smart controls'],
    image: '/images/products/water-heater.jpg',
    price: '$899.00',
    availability: 'limited',
    minOrder: '2 units',
    brand: 'AquaTherm',
  },
  {
    id: 'plu-003',
    slug: 'ball-valves',
    name: 'Industrial Ball Valve Set',
    category: 'plumbing',
    subcategory: 'valves',
    shortDescription: 'Brass ball valves for water & gas lines',
    description:
      'Heavy-duty brass ball valves with PTFE seats and chrome-plated handles. Suitable for water, oil, and gas applications up to 600 WOG.',
    specifications: {
      Size: '1/2" to 2"',
      Material: 'Forged Brass',
      'Pressure Rating': '600 WOG',
      End: 'Threaded NPT',
      Seat: 'PTFE',
    },
    features: ['Full bore', 'Corrosion resistant', 'Precision machined', 'Leak-proof seal'],
    image: '/images/products/ball-valves.jpg',
    price: '$15.00',
    availability: 'in-stock',
    minOrder: '50 units',
    brand: 'ValveKing',
    featured: true,
  },
  {
    id: 'plu-004',
    slug: 'submersible-pumps',
    name: 'Submersible Water Pump',
    category: 'plumbing',
    subcategory: 'pumps',
    shortDescription: 'High-flow submersible pump for borewells',
    description:
      'Stainless-steel submersible pump for borewell and deep-well applications. Delivers reliable high-pressure water supply for agriculture and commercial buildings.',
    specifications: {
      Power: '2.0 HP',
      'Max Head': '60m',
      'Max Flow': '120 L/min',
      'Outlet': '1.5 inch',
      Material: 'SS304',
    },
    features: ['Energy efficient', 'Stainless steel', 'Dry-run protection', 'Quiet operation'],
    image: '/images/products/submersible-pumps.jpg',
    price: '$450.00',
    availability: 'in-stock',
    minOrder: '2 units',
    brand: 'DeepWell',
  },
  {
    id: 'too-001',
    slug: 'drill-set',
    name: 'Professional Drill Set',
    category: 'tools',
    subcategory: 'power-tools',
    shortDescription: 'Cordless drill with accessories',
    description:
      'High-performance cordless drill with a comprehensive bit set. Perfect for professional contractors and serious DIY enthusiasts, with a brushless motor and long battery life.',
    specifications: {
      Voltage: '20V',
      Battery: 'Li-Ion 2.0Ah',
      Torque: '300 in-lbs',
      Speed: '2-speed',
      Chuck: '1/2"',
    },
    features: ['Powerful', 'Long battery life', 'Ergonomic', 'LED light'],
    image: '/images/products/drill-set.jpg',
    price: '$149.00',
    availability: 'in-stock',
    minOrder: '3 sets',
    brand: 'PowerPro',
    featured: true,
  },
  {
    id: 'too-002',
    slug: 'welding-machine',
    name: 'MIG Welder 200A',
    category: 'tools',
    subcategory: 'welding',
    shortDescription: 'Industrial MIG welding machine',
    description:
      'Professional MIG welder suitable for steel, stainless steel, and aluminum. Features adjustable wire speed and voltage with a stable arc for clean, consistent welds.',
    specifications: {
      Input: '220V',
      Output: '200A',
      'Duty Cycle': '60%',
      'Wire Diameter': '0.023-0.035"',
      Weight: '45 lbs',
    },
    features: ['Multi-metal', 'Adjustable settings', 'Easy setup', 'Stable arc'],
    image: '/images/products/welding-machine.jpg',
    price: '$699.00',
    availability: 'in-stock',
    minOrder: '1 unit',
    brand: 'ArcMaster',
  },
  {
    id: 'too-003',
    slug: 'angle-grinder',
    name: 'Angle Grinder 7"',
    category: 'tools',
    subcategory: 'power-tools',
    shortDescription: 'Heavy-duty angle grinder for cutting & grinding',
    description:
      'Industrial angle grinder with 2200W motor, tool-free guard adjustment, and anti-vibration side handle. Built for continuous professional cutting and grinding work.',
    specifications: {
      Power: '2200W',
      Disc: '180mm (7")',
      Speed: '8500 RPM',
      Spindle: 'M14',
      Weight: '2.6 kg',
    },
    features: ['2200W motor', 'Anti-vibration', 'Tool-free guard', 'Overload protection'],
    image: '/images/products/angle-grinder.jpg',
    price: '$85.00',
    availability: 'in-stock',
    minOrder: '5 units',
    brand: 'PowerPro',
  },
  {
    id: 'too-004',
    slug: 'toolbox-set',
    name: 'Master Toolbox 250pc',
    category: 'tools',
    subcategory: 'hand-tools',
    shortDescription: 'Complete 250-piece mechanics toolbox',
    description:
      'Comprehensive 250-piece mechanics tool set in a rugged case: sockets, wrenches, screwdrivers, hex keys, and pliers, all chrome-vanadium steel with lifetime warranty.',
    specifications: {
      Pieces: '250',
      Material: 'Chrome Vanadium',
      Drive: '1/4", 3/8", 1/2"',
      Case: 'Injection-molded',
      Warranty: 'Lifetime',
    },
    features: ['250 pieces', 'Chrome vanadium', 'Organized case', 'Lifetime warranty'],
    image: '/images/products/toolbox-set.jpg',
    price: '$240.00',
    availability: 'limited',
    minOrder: '2 sets',
    brand: 'ToolCraft',
  },
  {
    id: 'saf-001',
    slug: 'helmet-set',
    name: 'Safety Helmet Set',
    category: 'safety',
    subcategory: 'head-protection',
    shortDescription: 'Industrial safety helmets with accessories',
    description:
      'OSHA-compliant safety helmets with face shields, ear protection, and visor. Essential PPE for construction and industrial work sites.',
    specifications: {
      Type: 'Hard Hat',
      Rating: 'ANSI Z89.1',
      Material: 'ABS Plastic',
      Color: 'White/Yellow',
      Size: 'Adjustable',
    },
    features: ['OSHA compliant', 'Impact resistant', 'Comfortable', 'Ventilated'],
    image: '/images/products/helmet-set.jpg',
    price: '$35.00',
    availability: 'in-stock',
    minOrder: '20 sets',
    brand: 'SafeGuard',
    featured: true,
  },
  {
    id: 'saf-002',
    slug: 'fire-extinguisher',
    name: 'ABC Fire Extinguisher',
    category: 'safety',
    subcategory: 'fire-safety',
    shortDescription: 'Multi-purpose fire extinguisher',
    description:
      'ABC-rated dry chemical fire extinguisher suitable for Class A, B, and C fires. Essential safety equipment for any commercial facility.',
    specifications: {
      Type: 'ABC Dry Chemical',
      Capacity: '10 lbs',
      Rating: '3A:40B:C',
      Range: '15 ft',
      Discharge: '20 sec',
    },
    features: ['Multi-purpose', 'Easy to use', 'Mounted bracket', 'Refillable'],
    image: '/images/products/fire-extinguisher.jpg',
    price: '$55.00',
    availability: 'in-stock',
    minOrder: '10 units',
    brand: 'FireGuard',
  },
  {
    id: 'saf-003',
    slug: 'safety-gloves',
    name: 'Cut-Resistant Gloves (Pair)',
    category: 'safety',
    subcategory: 'hand-protection',
    shortDescription: 'Level 5 cut-resistant work gloves',
    description:
      'ANSI Level 5 cut-resistant gloves with HPPE fiber and nitrile palm coating. Maximum dexterity for handling sharp materials in manufacturing and construction.',
    specifications: {
      Level: 'ANSI A5',
      Material: 'HPPE + Nitrile',
      Coating: 'Nitrile palm',
      Size: 'S – XXL',
      Standard: 'EN388:2016',
    },
    features: ['Cut level 5', 'Breathable', 'Good grip', 'Machine washable'],
    image: '/images/products/safety-gloves.jpg',
    price: '$8.00',
    availability: 'in-stock',
    minOrder: '100 pairs',
    brand: 'SafeGuard',
  },
  {
    id: 'saf-004',
    slug: 'work-boots',
    name: 'Steel-Toe Work Boots',
    category: 'safety',
    subcategory: 'foot-protection',
    shortDescription: 'Safety work boots with steel toe',
    description:
      'Industrial safety boots with steel toe caps, slip-resistant soles, and electrical hazard protection. Comfortable for all-day wear on demanding sites.',
    specifications: {
      Toe: 'Steel, 200J',
      Sole: 'Slip-resistant PU',
      Upper: 'Full-grain leather',
      Sizes: 'EU 39–47',
      Standard: 'EN ISO 20345',
    },
    features: ['Steel toe 200J', 'Slip resistant', 'Electrical hazard', 'Breathable lining'],
    image: '/images/products/work-boots.jpg',
    price: '$75.00',
    availability: 'in-stock',
    minOrder: '10 pairs',
    brand: 'SafeGuard',
    featured: true,
  },
]

/* ── Helpers ──────────────────────────────────────────────── */

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug)
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.category === categorySlug)
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured)
}

export function getSubcategories(categorySlug: string): string[] {
  return Array.from(
    new Set(products.filter((p) => p.category === categorySlug).map((p) => p.subcategory))
  )
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const sameCategory = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  )
  const sameSub = sameCategory.filter((p) => p.subcategory === product.subcategory)
  const pool = sameSub.length >= limit ? sameSub : [...sameSub, ...sameCategory]
  return Array.from(new Set(pool)).slice(0, limit)
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase()
  if (!q) return products
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.slug.includes(q) ||
      p.shortDescription.toLowerCase().includes(q) ||
      p.category.includes(q) ||
      p.subcategory.includes(q) ||
      p.brand.toLowerCase().includes(q)
  )
}
