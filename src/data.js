// PetroCore Energy — Shared Services & Blog Dataset
window.PETROCORE_DATA = {
  services: [
    {
      id: 'oilfield-support',
      title: 'Oilfield Support',
      category: 'Upstream Operations',
      summary: 'End-to-end upstream field logistics, rig mobilization, wellhead servicing, and certified technical crews for onshore and offshore sites.',
      description: 'Our Oilfield Support division provides rapid rig mobilization, wellhead maintenance, mud & fluid handling, and 24/7 field engineering crews. Every deployment is governed by ISO 45001 safety protocols and real-time telemetry.',
      sla: '99.4% Field Uptime SLA',
      features: [
        'Onshore & offshore rig mobilization and site prep',
        'High-pressure wellhead servicing and valve testing',
        'Certified HSE field engineering & emergency response crews',
        'Automated drilling fluid & chemical supply chain'
      ],
      pricingTiers: [
        { name: 'Site Standby', price: '$4,800', unit: '/month', desc: 'Scheduled inspections and rapid-call crew dispatch.' },
        { name: 'Active Field Ops', price: '$14,500', unit: '/month', desc: 'Dedicated 24/7 engineering team and equipment support.' },
        { name: 'Enterprise Basin', price: 'Custom', unit: 'contract', desc: 'Multi-rig coverage with embedded HSE & logistics command.' }
      ],
      faqs: [
        { q: 'How fast can PetroCore mobilize an oilfield support crew?', a: 'Standard regional mobilization takes under 12 hours; emergency wellhead response teams dispatch within 4 hours from our nearest hub.' },
        { q: 'Are your field technicians certified for offshore H2S environments?', a: 'Yes, 100% of our offshore personnel hold BOSIET, HUET, and H2S safety certifications.' }
      ]
    },
    {
      id: 'fuel-distribution',
      title: 'Fuel Distribution',
      category: 'Downstream Logistics',
      summary: 'High-volume commercial diesel, aviation, and marine fuel supply backed by GPS-tracked tanker fleets and regional storage terminals.',
      description: 'PetroCore delivers uninterrupted bulk fuel logistics across industrial plants, ports, mining sites, and power utilities. Automated tank-level telemetry triggers proactive replenishment before reserves dip below threshold.',
      sla: 'On-Time Delivery Rate 99.8%',
      features: [
        'Ultra-low sulfur diesel (ULSD), marine gasoil & Jet-A1 supply',
        'GPS-tracked tanker fleet with sealed digital metering',
        'Remote tank-level IoT telemetry & automated restocking',
        'Bonded regional storage terminals for strategic reserves'
      ],
      pricingTiers: [
        { name: 'Spot Bulk Delivery', price: '$1,250', unit: '/dispatch', desc: 'On-demand bulk tanker delivery with certified lab assay.' },
        { name: 'Managed Fleet Supply', price: '$6,900', unit: '/month', desc: 'Scheduled weekly drops + IoT tank monitoring.' },
        { name: 'Terminal Allocation', price: 'Custom', unit: 'volume', desc: 'Dedicated terminal reserve & hedged fuel pricing.' }
      ],
      faqs: [
        { q: 'What minimum fuel volume is required for bulk delivery?', a: 'Our standard commercial tanker dispatch starts at 5,000 liters, with multi-compartment tankers available for mixed grades.' },
        { q: 'Do you provide fuel quality certificates with each drop?', a: 'Every delivery includes a batch-verified ASTM/ISO quality and sulfur-content certificate.' }
      ]
    },
    {
      id: 'pipeline-maintenance',
      title: 'Pipeline Maintenance',
      category: 'Midstream Integrity',
      summary: '24/7 integrity inspection, smart pigging, corrosion mitigation, leak detection, and emergency structural repair for midstream networks.',
      description: 'Protect critical midstream assets with non-destructive ultrasonic inline inspection (smart pigging), cathodic protection, composite sleeve reinforcement, and continuous acoustic leak monitoring.',
      sla: '4-Hour Emergency Dispatch',
      features: [
        'Inline MFL & ultrasonic smart pigging diagnostics',
        'Cathodic protection & external corrosion mitigation',
        'Live-line hot tapping and composite structural sleeving',
        'Fiber-optic & acoustic 24/7 leak detection integration'
      ],
      pricingTiers: [
        { name: 'Integrity Audit', price: '$5,500', unit: '/inspection', desc: 'Baseline ultrasonic wall-thickness & corrosion survey.' },
        { name: 'Annual Integrity Plan', price: '$18,000', unit: '/year', desc: 'Biannual smart pigging, cathodic checks & 24/7 hotline.' },
        { name: 'Corridor Command', price: 'Custom', unit: 'per km', desc: 'Full-network continuous monitoring & rapid repair SLA.' }
      ],
      faqs: [
        { q: 'Can pipeline repairs be performed without shutting down flow?', a: 'Yes. Our live-line composite wrapping and hot-tapping teams execute structural reinforcement under operating pressure.' },
        { q: 'Which pipeline diameters do your smart pigs support?', a: 'We operate inline inspection tools ranging from 6-inch gathering lines up to 48-inch trunk transmission lines.' }
      ]
    },
    {
      id: 'offshore-rig-logistics',
      title: 'Offshore Rig Logistics',
      category: 'Upstream Operations',
      summary: 'Marine supply vessel coordination, crane & deck cargo handling, and offshore bunkering for deepwater platforms.',
      description: 'Seamless quay-to-platform supply chain management ensuring drilling consumables, tubulars, and crew essentials arrive safely in demanding marine conditions.',
      sla: 'Zero-LTI Marine Standard',
      features: [
        'Platform supply vessel (PSV) scheduling & port clearance',
        'Certified offshore container & hazardous cargo handling',
        'Marine diesel bunkering & potable water transfer',
        'Real-time manifest tracking from quayside to deck'
      ],
      pricingTiers: [
        { name: 'Port Handling', price: '$3,400', unit: '/call', desc: 'Quayside staging, customs & certified basket loading.' },
        { name: 'Platform Retainer', price: '$21,000', unit: '/month', desc: 'Weekly PSV rotation & dedicated shore-base coordinator.' },
        { name: 'Basin Fleet', price: 'Custom', unit: 'contract', desc: 'Multi-platform dedicated vessel & terminal operations.' }
      ],
      faqs: [
        { q: 'Do you manage hazardous chemical manifests for offshore transport?', a: 'Yes, all dangerous goods are documented and packed in full compliance with IMDG Code regulations.' }
      ]
    },
    {
      id: 'terminal-storage',
      title: 'Terminal & Tank Storage',
      category: 'Downstream Logistics',
      summary: 'API 650/653 certified tank farms, automated blending manifolds, and vapor recovery systems at strategic port corridors.',
      description: 'Secure, temperature-controlled bulk liquid storage with automated custody-transfer metering and closed-loop vapor recovery to minimize fugitive emissions.',
      sla: 'API 653 Certified',
      features: [
        'Dedicated crude, refined fuel & biofuel blending tanks',
        'Automated custody-transfer & fiscal metering skids',
        'Closed-loop vapor recovery & secondary containment',
        'Direct pipeline, rail, and marine berth connectivity'
      ],
      pricingTiers: [
        { name: 'Short-Term Lease', price: '$8,500', unit: '/month', desc: 'Flexible 30-day storage allocation for refined products.' },
        { name: 'Dedicated Tankage', price: '$24,000', unit: '/month', desc: 'Long-term dedicated tank with custom blending access.' },
        { name: 'Strategic Reserve', price: 'Custom', unit: 'contract', desc: 'Multi-million-liter bonded terminal capacity.' }
      ],
      faqs: [
        { q: 'Can PetroCore perform custom biodiesel or additive blending?', a: 'Yes, our inline ratio-blending skids support custom bio-blends and cold-flow additive injection.' }
      ]
    },
    {
      id: 'hse-environmental',
      title: 'HSE & CCUS Compliance',
      category: 'Midstream Integrity',
      summary: 'Carbon capture readiness audits, methane LDAR surveys, spill containment planning, and ISO 14001/45001 compliance.',
      description: 'Helping energy operators transition to lower-carbon operations through optical gas imaging leak detection, CCUS pipeline readiness assessments, and environmental remediation.',
      sla: '100% Regulatory Audit Pass',
      features: [
        'Optical gas imaging (OGI) methane leak detection & repair',
        'CCUS CO2 compression & pipeline transport feasibility',
        'Spill Prevention, Control & Countermeasure (SPCC) drills',
        'Full ISO 14001 & ISO 45001 audit preparation'
      ],
      pricingTiers: [
        { name: 'Facility LDAR Scan', price: '$3,900', unit: '/site', desc: 'Full optical gas imaging inspection & compliance report.' },
        { name: 'Annual HSE Retainer', price: '$11,200', unit: '/year', desc: 'Quarterly audits, drills & regulatory filing support.' },
        { name: 'CCUS Advisory', price: 'Custom', unit: 'project', desc: 'End-to-end carbon capture & storage engineering.' }
      ],
      faqs: [
        { q: 'Do you provide EPA and EU methane compliance documentation?', a: 'Yes, our LDAR reports are formatted for direct submission to national and international environmental regulators.' }
      ]
    }
  ],

  articles: [
    {
      id: 'ccus-refinery-transition',
      title: 'Integrating CCUS Retrofits into Active Petrochemical Refineries',
      category: 'Sustainability',
      date: 'November 18, 2026',
      readTime: '6 min read',
      author: 'Dr. Elena Vance, VP of Process Engineering',
      excerpt: 'How midstream and refining operators are capturing point-source CO2 emissions without interrupting baseline fuel production.',
      tags: ['CCUS', 'Refining', 'Energy Transition'],
      content: [
        'Carbon Capture, Utilization, and Storage (CCUS) has moved from pilot-scale demonstrations to an operational imperative for high-throughput refineries. By targeting high-purity CO2 streams from hydrogen reformers and catalytic crackers, operators can achieve meaningful emissions reductions while maintaining continuous plant availability.',
        'At PetroCore Energy, our engineering teams execute modular amine-scrubbing tie-ins during scheduled turnaround windows. This phased approach minimizes capital downtime and leverages existing pipe racks and utility corridors.',
        'Once captured, supercritical CO2 requires rigorous moisture control and specialized pipeline metallurgy to prevent carbonic acid corrosion. Our midstream integrity division pairs inline moisture telemetry with corrosion-resistant alloy monitoring to ensure safe long-distance transport.'
      ]
    },
    {
      id: 'smart-pigging-pipeline-integrity',
      title: 'Next-Gen Smart Pigging: Detecting Micro-Corrosion Before Leaks Occur',
      category: 'Pipeline Tech',
      date: 'November 04, 2026',
      readTime: '5 min read',
      author: 'Marcus Thorne, Lead Integrity Engineer',
      excerpt: 'Combining tri-axial Magnetic Flux Leakage (MFL) and ultrasonic transducers to map wall-loss across aging trunk lines.',
      tags: ['Pipeline', 'Smart Pigging', 'Integrity'],
      content: [
        'Unplanned pipeline shutdowns cost operators millions in lost throughput and environmental remediation. Modern inline inspection (ILI) tools—commonly known as smart pigs—now capture sub-millimeter metal-loss profiles across hundreds of kilometers in a single run.',
        'By fusing tri-axial Magnetic Flux Leakage (MFL) data with high-frequency ultrasonic crack detection, integrity engineers can distinguish between benign surface pitting and stress-corrosion cracking near weld seams.',
        'PetroCore integrates every ILI run into a digital twin of the pipeline corridor, allowing maintenance crews to schedule targeted composite sleeve reinforcements months before a defect approaches critical pressure limits.'
      ]
    },
    {
      id: 'automated-fleet-fuel-telemetry',
      title: 'Eliminating Fuel Run-Outs with IoT Tank Telemetry & Automated Dispatch',
      category: 'Fuel Logistics',
      date: 'October 22, 2026',
      readTime: '4 min read',
      author: 'Sarah Jenkins, Director of Fleet Operations',
      excerpt: 'Real-time ultrasonic tank gauges and predictive routing cut commercial diesel delivery costs by up to 18%.',
      tags: ['Fuel Distribution', 'IoT', 'Logistics'],
      content: [
        'Industrial mining sites, port terminals, and backup power plants cannot afford a single hour of fuel starvation. Traditional calendar-based delivery schedules often result in either premature partial drops or emergency rush dispatches.',
        'Through cellular and satellite-connected ultrasonic tank sensors, PetroCore monitors live fuel burn rates across thousands of client reservoirs. When inventory crosses a dynamic reorder threshold, our dispatch platform automatically routes the nearest sealed tanker.',
        'Clients gain full auditability with digital custody-transfer receipts, GPS route logs, and automated monthly emissions reporting.'
      ]
    },
    {
      id: 'offshore-safety-iso-45001',
      title: 'Achieving Zero-LTI Operations in High-Pressure Offshore Environments',
      category: 'HSE & Safety',
      date: 'October 09, 2026',
      readTime: '7 min read',
      author: 'Capt. David Alverez, HSE Director',
      excerpt: 'A practical framework for barrier management, stop-work authority, and digital permit-to-work systems on offshore platforms.',
      tags: ['HSE', 'Offshore', 'ISO 45001'],
      content: [
        'Safety in upstream oil and gas is never an abstract policy—it is an operational discipline reinforced on every shift handover. Under ISO 45001, empowering every technician with unconditional Stop-Work Authority (SWA) is the single strongest predictor of zero lost-time incidents.',
        'PetroCore deploys digital Permit-to-Work (ePTW) tablets across all field crews, ensuring simultaneous operations (SIMOPS) conflicts and gas-test clearances are verified before any flange is broken.',
        'Combined with quarterly emergency response drills and real-time H2S wearable telemetry, our offshore teams have maintained an industry-leading safety record across 77 global offices.'
      ]
    },
    {
      id: 'biofuel-blending-terminals',
      title: 'Scaling Renewable Diesel & Bio-Blending at Coastal Terminals',
      category: 'Sustainability',
      date: 'September 27, 2026',
      readTime: '5 min read',
      author: 'Priya Nair, Terminal Operations Lead',
      excerpt: 'Upgrading existing tankage and inline ratio-blending skids for HVO and marine biofuel distribution.',
      tags: ['Biofuels', 'Terminals', 'Marine'],
      content: [
        'Maritime and heavy-transport fleets are rapidly adopting Hydrotreated Vegetable Oil (HVO) and B20/B30 biodiesel blends to meet stricter IMO and regional carbon intensity targets.',
        'Retrofitting legacy petroleum terminals for renewable fuels requires careful attention to seal compatibility, microbial water control, and heated storage for cold-climate operations.',
        'PetroCore’s coastal terminals now feature dedicated stainless-steel blending manifolds capable of delivering certified drop-in renewable diesel directly to bunkering barges and commercial fleets.'
      ]
    },
    {
      id: 'arctic-pipeline-thermal-coating',
      title: 'Thermal Insulation & Cathodic Protection for Extreme-Climate Pipelines',
      category: 'Pipeline Tech',
      date: 'September 14, 2026',
      readTime: '6 min read',
      author: 'Henrik Lindqvist, Materials Specialist',
      excerpt: 'Preventing wax deposition and permafrost thaw settlement with multi-layer polyurethane and fusion-bonded epoxy coatings.',
      tags: ['Pipeline', 'Coatings', 'Engineering'],
      content: [
        'Operating crude and multiphase gathering lines in sub-zero environments introduces severe flow-assurance challenges, from paraffin wax buildup to ground heave.',
        'Multi-layer fusion-bonded epoxy (FBE) paired with high-density polyurethane foam jacketing maintains fluid viscosity while isolating the steel carrier pipe from corrosive soil electrolytes.',
        'Our field coating crews utilize automated induction heating and holiday-detection testing on every girth weld to guarantee continuous 30-year barrier integrity.'
      ]
    }
  ]
};
