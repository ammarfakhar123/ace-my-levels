// Concise, distinct per-topic & per-unit SEO revision summaries and FAQs.
// Placed below lecture quizzes/pagination so original notes stay untouched while improving search indexing.

const TOPIC_SEO_COPY = {
  'units-movement-and-position': {
    heading: 'Kinematics, Motion Graphs & Equations — Exam Revision Overview',
    intro:
      'Understanding units, displacement, velocity, acceleration, and motion graphs is foundational for Cambridge O Level Physics (5054) and Edexcel IGCSE Physics (4PH1) Paper 1 and Paper 2. Examiners frequently test gradient calculations on distance-time and velocity-time graphs as well as selecting v² = u² + 2as when time is unknown.',
    faqs: [
      {
        q: 'How do you find distance travelled from a velocity-time graph?',
        a: 'Calculate the total area enclosed between the velocity-time line and the time axis by splitting the shape into rectangles and triangles.',
      },
      {
        q: 'When should I use v² = u² + 2as instead of a = (v − u) / t?',
        a: 'Use v² = u² + 2as whenever a uniform-acceleration question gives distance moved (s) and asks for speed or acceleration without stating time taken (t).',
      },
    ],
  },
  'forces-and-shape': {
    heading: 'Hooke’s Law & Stretching Springs — Exam Revision Overview',
    intro:
      'Force and shape questions focus on balanced vs unbalanced forces, identifying contact and non-contact force pairs, vector addition along a line, and investigating extension of springs and rubber bands for Alternative to Practical (ATP) Paper 4.',
    faqs: [
      {
        q: 'How do you recognise the limit of proportionality on a Hooke’s law graph?',
        a: 'Look for the exact point where the straight line through the origin begins to curve; up to this limit force is directly proportional to extension (F = kx).',
      },
      {
        q: 'What is the key ATP precaution when measuring spring extension?',
        a: 'Clamp a millimetre ruler vertically using a set square next to a pointer at the bottom of the spring and view all readings at eye level to eliminate parallax error.',
      },
    ],
  },
  'forces-and-motion': {
    heading: 'Newton’s Laws, Stopping Distance & Terminal Velocity — Exam Guide',
    intro:
      'This core mechanics pack connects F = ma, weight W = mg, thinking and braking distances, and skydiver terminal velocity curves. Structured Paper 2 six-mark questions regularly ask students to describe changing resultant force as air resistance grows.',
    faqs: [
      {
        q: 'Why does a skydiver reach terminal velocity during free fall?',
        a: 'As downward speed increases, upward air resistance grows until it balances constant downward weight, making resultant force and acceleration zero.',
      },
      {
        q: 'Which factors increase thinking distance versus braking distance?',
        a: 'Thinking distance increases with driver speed, tiredness, alcohol, or distractions; braking distance depends on speed squared, road wetness, worn tyres, and brakes.',
      },
    ],
  },
  'momentum-and-newtons-third-law': {
    heading: 'Linear Momentum, Collisions & Car Safety — Exam Guide',
    intro:
      'Momentum and Newton’s third law questions test vector direction signs during collisions and explosions alongside crumple-zone, airbag, and seatbelt explanations using F = (mv − mu) / t.',
    faqs: [
      {
        q: 'How do airbags and crumple zones reduce injury in collisions?',
        a: 'They deform slowly to increase impact collision time t for the same change in momentum (mv − mu), reducing the peak force exerted on passengers.',
      },
      {
        q: 'What makes a Newton’s third law pair different from balanced forces?',
        a: 'Action-reaction forces are equal and opposite, of the same type, and always act on two different interacting bodies rather than on the same object.',
      },
    ],
  },
  'moments-and-centre-of-gravity': {
    heading: 'Turning Effect of Forces, Moments & Stability — Exam Guide',
    intro:
      'Turning force questions assess M = F × d with perpendicular distances, balancing uniform and non-uniform levers, toppling stability via centre of gravity, and support reactions on heavy bridges.',
    faqs: [
      {
        q: 'What two conditions are needed for a body to be in equilibrium?',
        a: 'First, total upward force must equal total downward force (zero resultant force); second, sum of clockwise moments must equal sum of anticlockwise moments about any pivot.',
      },
      {
        q: 'Why must distances in Moment = F × d always be perpendicular?',
        a: 'Only the distance measured at 90 degrees between the pivot and the line of action of the force produces the true turning effect.',
      },
    ],
  },
  'mains-electricity': {
    heading: 'Domestic Mains Safety, Fuses & Electrical Power — Exam Guide',
    intro:
      'Mains electricity connects appliance power calculations P = I × V and energy E = I × V × t to choosing correct fuse ratings, earthing metal casings, circuit breakers, and double insulation.',
    faqs: [
      {
        q: 'How do an earth wire and fuse protect a user if a live fault occurs?',
        a: 'A loose live wire touching a metal case creates a low-resistance path to earth; the resulting surge of current melts the fuse and breaks the circuit.',
      },
      {
        q: 'How do you select the right fuse rating after calculating normal current?',
        a: 'Choose the nearest standard fuse rating (typically 3 A, 5 A, or 13 A) just above the appliance’s normal operating current so it does not blow during everyday use.',
      },
    ],
  },
  'energy-and-voltage-in-circuits': {
    heading: 'Current, Voltage, Resistance & I-V Graphs — Exam Guide',
    intro:
      'Circuits account for the highest mark share in IGCSE and O Level Electricity. Focus on V = IR, Q = It, E = QV, characteristic curves for metal filaments and diodes, and LDR or thermistor sensing circuits.',
    faqs: [
      {
        q: 'Why does a filament lamp I-V graph curve and flatten at higher voltages?',
        a: 'Higher current heats the metal filament, increasing lattice ion vibrations and collisions with electrons so resistance rises as temperature increases.',
      },
      {
        q: 'How does combined resistance change when resistors are added in parallel?',
        a: 'Adding parallel branches creates extra current paths, increasing total current for the same battery voltage and lowering overall circuit resistance.',
      },
    ],
  },
  'electric-charge': {
    heading: 'Electrostatics, Electron Transfer & Applications — Exam Guide',
    intro:
      'Static electricity questions expect precise phrasing around friction transferring negatively charged electrons (never protons) plus real-world earthing in fuel tankers, photocopiers, and inkjet printers.',
    faqs: [
      {
        q: 'Why do insulating cloths and polythene rods become oppositely charged when rubbed?',
        a: 'Friction transfers free surface electrons from one insulator to the other; the material gaining electrons becomes negative and the losing material positive.',
      },
      {
        q: 'Why must an aircraft be earthed before refuelling?',
        a: 'Charge built up by air or fuel friction flows safely through the bonding cable to earth, preventing electrostatic sparks near flammable aviation fuel vapour.',
      },
    ],
  },
  'waves-properties': {
    heading: 'Wavefronts, v = fλ & Doppler Effect — Exam Revision Overview',
    intro:
      'Wave fundamentals cover transverse vs longitudinal oscillations, calculating frequency f = 1 / T, wave speed v = fλ, ripple tank refraction, and redshift or pitch shifts caused by the Doppler effect.',
    faqs: [
      {
        q: 'What changes and what stays constant when water waves enter shallower water?',
        a: 'Wave speed and wavelength both decrease in shallower water, while wave frequency remains completely unchanged because it depends only on the source.',
      },
      {
        q: 'How does the Doppler effect alter wavelength ahead of a moving source?',
        a: 'Wavefronts bunch closer ahead of the source (shorter wavelength, higher observed frequency) and spread out behind it (longer wavelength, lower observed frequency).',
      },
    ],
  },
  'electromagnetic-spectrum': {
    heading: 'Electromagnetic Waves, Uses & Hazards — Exam Guide',
    intro:
      'Cambridge and Edexcel papers frequently test ordering the seven regions of the electromagnetic spectrum by wavelength and frequency, remembering all travel at 3.0 × 10⁸ m/s in vacuum, plus everyday medical and communication uses.',
    faqs: [
      {
        q: 'Which electromagnetic radiation is used for satellite communication and why?',
        a: 'Microwaves, because their short wavelength penetrates Earth’s ionosphere without being reflected or absorbed.',
      },
      {
        q: 'What property do all electromagnetic waves share in a vacuum?',
        a: 'All electromagnetic waves are transverse waves that transfer energy and travel at the same speed c = 3.0 × 10⁸ m/s in free space.',
      },
    ],
  },
  light: {
    heading: 'Reflection, Snell’s Law & Total Internal Reflection — Exam Guide',
    intro:
      'Optics questions award marks for clean normal lines at 90° to boundaries, accurate arrow directions on ray diagrams, n = sin i / sin r calculations, critical angle sin c = 1 / n, and optical fibre applications.',
    faqs: [
      {
        q: 'What two conditions are required for total internal reflection (TIR)?',
        a: 'Light must travel from a more optically dense medium into a less dense medium, and the angle of incidence must exceed the critical angle.',
      },
      {
        q: 'Where are incidence and refraction angles always measured from?',
        a: 'Both angles i and r are always measured from the normal line (90° to the surface), never from the mirror or glass surface itself.',
      },
    ],
  },
  sound: {
    heading: 'Speed of Sound, Echoes & Oscilloscope Traces — Exam Guide',
    intro:
      'Sound topics link longitudinal air compressions and rarefactions to human hearing limits (20 Hz–20 kHz), ultrasound medical imaging, echo time halving (d = v × t / 2), and CRO screen loudness/pitch traces.',
    faqs: [
      {
        q: 'How do amplitude and frequency affect sound heard by a listener?',
        a: 'Larger amplitude increases wave energy and loudness; higher frequency produces a higher pitch without changing speed in uniform air.',
      },
      {
        q: 'Why do we halve time when finding cliff distance using an echo?',
        a: 'Because the measured echo time covers both the outward journey to the reflecting wall and the return journey back to the observer.',
      },
    ],
  },
  'energy-transfers-and-efficiency': {
    heading: 'Energy Stores, Conservation & Sankey Efficiency — Exam Guide',
    intro:
      'Energy conservation underpins almost every IGCSE Physics unit. Questions test naming modern energy stores and transfer pathways accurately alongside percentage efficiency calculations and scaled Sankey flow diagrams.',
    faqs: [
      {
        q: 'What is wasted energy in most mechanical and electrical devices?',
        a: 'Input energy usually dissipates into surrounding thermal energy stores via friction heating or electrical heating in wires, reducing useful efficiency.',
      },
      {
        q: 'How do you read efficiency directly from a drawn Sankey diagram?',
        a: 'Measure or count the grid squares representing useful output arrow width, divide by the total input arrow width, and multiply by 100%.',
      },
    ],
  },
  'thermal-energy-transfer': {
    heading: 'Conduction, Convection, Radiation & Insulation — Exam Guide',
    intro:
      'Thermal physics questions reward linked particle-level explanations: free electrons and lattice vibrations in metals, density-driven convection currents in fluids, infrared surface colours, and vacuum flask insulation.',
    faqs: [
      {
        q: 'Why are metals much faster thermal conductors than plastics or trapped air?',
        a: 'Metals contain delocalised mobile electrons that collide and carry kinetic energy rapidly through the solid alongside lattice vibrations.',
      },
      {
        q: 'Which surface emits and absorbs infrared radiation fastest?',
        a: 'Dull matte black surfaces are the best absorbers and best emitters of thermal radiation, whereas shiny silver surfaces are strong reflectors and poor emitters.',
      },
    ],
  },
  'work-and-power': {
    heading: 'Work Done, GPE, Kinetic Energy & Power — Exam Guide',
    intro:
      'Mechanical calculations pair W = F × d with energy conservation between mgh and ½mv² alongside P = W / t. Watch closely for mass conversions into kg and vertical height versus slope length.',
    faqs: [
      {
        q: 'When equating GPE lost to KE gained, why does object mass cancel out?',
        a: 'In mgh = ½mv², mass m appears linearly on both sides (ignoring air resistance), giving v = √(2gh) regardless of object weight.',
      },
      {
        q: 'Does carrying a bag horizontally at constant speed do mechanical work against gravity?',
        a: 'No — the upward supporting force is perpendicular to horizontal motion, so zero distance is moved in the direction of weight.',
      },
    ],
  },
  'energy-resources-electricity-generation': {
    heading: 'Renewable & Non-Renewable Power Generation — Exam Guide',
    intro:
      'Electricity generation questions compare thermal turbine plants (fossil fuels, nuclear, geothermal) against wind, hydroelectric, tidal, and solar photovoltaic cells in terms of reliability, startup time, carbon emissions, and environmental impact.',
    faqs: [
      {
        q: 'How do solar heating panels differ from photovoltaic solar cells?',
        a: 'Solar heating panels directly heat circulating water via thermal radiation, whereas photovoltaic solar cells convert light photons directly into electrical energy.',
      },
      {
        q: 'Which energy resource provides reliable baseload power with zero operational CO₂?',
        a: 'Nuclear fission and geothermal stations provide steady continuous electricity without burning fossil fuels, though nuclear power produces radioactive waste requiring storage.',
      },
    ],
  },
  'density-and-pressure': {
    heading: 'Density Practicals & Fluid Pressure — Exam Revision Overview',
    intro:
      'Unit 5 Part A covers ρ = m / V measurements for regular solids and Eureka-can irregular stones, solid pressure p = F / A (like sharp knives vs snowshoes), and hydrostatic pressure difference p = hρg in liquids and barometers.',
    faqs: [
      {
        q: 'How do you find the volume of an irregular sinking object accurately?',
        a: 'Lower it gently into a measuring cylinder containing a known volume of water (or a full Eureka displacement can) and measure the displaced water volume at eye level.',
      },
      {
        q: 'Why is a dam wall built much thicker near its base than at the top?',
        a: 'Water pressure increases linearly with depth according to p = hρg, so the bottom wall must withstand significantly larger sideways horizontal force.',
      },
    ],
  },
  'change-of-state': {
    heading: 'Heating Curves, Particle Model & Specific Heat Capacity — Exam Guide',
    intro:
      'Unit 5 Part B brings together solid, liquid, and gas particle arrangements, explaining flat temperature plateaus during melting and boiling, evaporation cooling, and ΔQ = mcΔT heater experiments.',
    faqs: [
      {
        q: 'Why does temperature stay constant while ice melts even when heated steadily?',
        a: 'Supplied thermal energy breaks intermolecular bonds (increasing internal potential energy) rather than raising average particle kinetic energy until all solid melts.',
      },
      {
        q: 'How does evaporation cool a remaining liquid surface?',
        a: 'Only the fastest, highest-kinetic-energy molecules escape from the liquid surface, lowering the average kinetic energy and temperature of molecules left behind.',
      },
    ],
  },
};

const QB_UNIT_SEO = {
  'forces-and-motion': {
    heading: 'Unit 1 Exam Technique & Mechanics Mark-Scheme Checklist',
    tips: 'Always state the equation before substituting numbers in F = ma, v² = u² + 2as, momentum, and principle of moments questions. Check whether speed-time axes start at zero or non-zero time intervals before calculating area.',
    faqs: [
      {
        q: 'Which topics appear most frequently across Unit 1 question papers?',
        a: 'Sub-topic B (Forces, movement and shape — 20 questions, 169 marks) and Sub-topic A (Movement and position graphs — 14 questions, 121 marks) carry the largest mark weight in Unit 1.',
      },
      {
        q: 'How are vector signs handled in Momentum (Section C) questions?',
        a: 'Pick one direction as positive (e.g. right = +) and explicitly mark rebound velocities or opposite trolleys with negative signs before adding momentum.',
      },
    ],
  },
  electricity: {
    heading: 'Unit 2 Exam Technique & Circuit Calculation Checklist',
    tips: 'Convert milliamperes (mA) to amperes (A) and minutes to seconds before using Q = It, P = IV, and E = IVt. For diode and filament I-V curves, clearly link rising gradient or flattening to temperature and resistance changes.',
    faqs: [
      {
        q: 'Why does Sub-topic B have 26 questions out of 48 in Unit 2?',
        a: 'Energy and voltage in circuits spans core Edexcel specs 2.7 to 2.21, including series/parallel laws, resistance practicals, and sensor circuits tested in nearly every exam paper.',
      },
      {
        q: 'What loses the most marks on Static Electricity (Section C) questions?',
        a: 'Saying positive charges move instead of electrons, or forgetting to mention earthing wires providing a conducting discharge path to prevent sparks.',
      },
    ],
  },
  'energy-resources-and-transfers': {
    heading: 'Unit 4 Exam Technique & Energy Calculation Checklist',
    tips: 'Convert grams to kilograms, kilometres to metres, and kJ or MJ to joules before substituting into GPE = mgh, KE = ½mv², and P = W / t. Quote specific percentage values when reading Sankey diagrams.',
    faqs: [
      {
        q: 'Why are some Unit 4 questions marked as "Selected parts only"?',
        a: 'Multi-topic past paper questions often include mechanics or thermal-capacity parts from other topics; trimming keeps your practice 100% aligned to Topic 3 (3.1–3.19P).',
      },
      {
        q: 'How should thermal conduction, convection, and radiation 6-mark questions be structured?',
        a: 'Identify which process acts at each layer (e.g. trapped air stops convection, foam reduces conduction, foil reflects radiation) in short clear bulleted sentences.',
      },
    ],
  },
  'solids-liquids-and-gases': {
    heading: 'Unit 5 Exam Technique & Density / SHC Checklist',
    tips: 'Watch unit consistency carefully in ρ = m / V (kg/m³ vs g/cm³) and p = F / A (convert cm² to m² for pascals!). For SHC practical questions, always mention lagging insulation and reading highest temperature reached after switch-off.',
    faqs: [
      {
        q: 'Why do Unit 5 questions exclude gas law pressure-temperature calculations?',
        a: 'Topic 4 (Specs 4.1–4.14P) focuses on density, hydrostatic fluid pressure, particle arrangement, and specific heat capacity; ideal gas molecule/Kelvin calculations belong to Unit 6.',
      },
      {
        q: 'How do I earn full marks on density practical method questions?',
        a: 'Name the balance for mass, measuring cylinder or ruler/Vernier calipers for volume, zero-error/parallax checks, and state the final formula ρ = m / V.',
      },
    ],
  },
};

export function getTopicSeoContent(topicSlug, fallbackTitle = '') {
  return (
    TOPIC_SEO_COPY[topicSlug] || {
      heading: `${fallbackTitle} — Exam Revision Summary`,
      intro: `Revise ${fallbackTitle} for Cambridge O Level (5054) and Pearson Edexcel IGCSE (4PH1) Physics using concise examiner definitions, worked numerical examples, equations, and quick practice checks.`,
      faqs: [],
    }
  );
}

export function getQuestionBankUnitSeo(unitSlug) {
  return QB_UNIT_SEO[unitSlug] || null;
}
