// Extracted faithfully from Zain Ul Qamar's IGCSE Physics Lecture PDFs (Chapters 3, 4 & 5)

export const CHAPTERS_PART_2 = [
  {
    chapter_number: 3,
    title: 'Waves',
    slug: 'waves',
    summary: 'Transverse and longitudinal waves, wave speed v = fλ, Doppler effect, reflection, refraction, electromagnetic spectrum, light, TIR, and sound.',
    topics: [
      {
        topic_number: 'Topic 10',
        title: 'Waves',
        slug: 'waves-properties',
        pdf_filename: 'Topic 10 - Waves.pdf',
        page_count: 10,
        estimated_read_minutes: 14,
        overview: 'Wave units (5.1), longitudinal vs transverse waves (5.2), amplitude, wavefront, frequency, wavelength & period (5.3–5.4), wave speed v = fλ (5.5–5.7), Doppler effect (5.8), and reflection/refraction (5.9).',
        subtopics: [
          { spec_code: '5.1–5.4', title: 'Wave types and definitions', slug: 'wave-types-definitions' },
          { spec_code: '5.5–5.7', title: 'Wave speed v = f × λ and period f = 1/T', slug: 'wave-speed-frequency' },
          { spec_code: '5.8', title: 'The Doppler effect', slug: 'doppler-effect' },
          { spec_code: '5.9', title: 'Reflection and refraction', slug: 'reflection-refraction' },
        ],
        blocks: [
          { block_type: 'heading', page: 2, content: { level: 2, text: '5.2 Longitudinal and transverse waves' } },
          {
            block_type: 'table',
            page: 2,
            content: {
              caption: 'Transverse vs Longitudinal waves',
              headers: ['Feature', 'Transverse wave', 'Longitudinal wave'],
              rows: [
                ['Vibrations', 'At 90° (perpendicular) to direction of energy transfer', 'Parallel to direction of energy transfer'],
                ['Features', 'Crests and troughs', 'Compressions and rarefactions'],
                ['Examples', 'Light & all EM waves, water ripples, S-waves', 'Sound waves, P-waves, slinky push-pull'],
              ],
            },
          },
          { block_type: 'heading', page: 4, content: { level: 2, text: '5.5–5.6 Wave speed & frequency' } },
          {
            block_type: 'equation',
            page: 4,
            content: { label: 'Wave equations', latex: 'v = f \\times \\lambda, \\quad f = \\frac{1}{T}', plain: 'wave speed = frequency × wavelength; frequency = 1 ÷ time period' },
          },
          { block_type: 'heading', page: 7, content: { level: 2, text: '5.8 The Doppler effect' } },
          {
            block_type: 'definition',
            page: 7,
            content: { term: 'Doppler effect', text: 'The change in the observed frequency and wavelength of a wave when its source is moving relative to the observer. Moving towards: shorter wavelength, higher frequency.' },
          },
        ],
        formulas: [
          { title: 'Wave speed', equation_latex: 'v = f \\times \\lambda', equation_plain: 'v = f × λ', units_note: 'm/s = Hz × m', source_page_number: 4 },
          { title: 'Frequency and time period', equation_latex: 'f = \\frac{1}{T}', equation_plain: 'f = 1 ÷ T', units_note: 'Hz = 1 ÷ s', source_page_number: 5 },
        ],
        numericals: [
          {
            title: 'Echo distance calculation',
            problem_statement: 'A shout produces an echo after 1.2 s. The speed of sound is 330 m/s. How far away is the wall?',
            formula_used: 'd = v × t ÷ 2',
            solution_steps: ['distance there and back = 330 × 1.2 = 396 m', 'distance to the wall = 396 ÷ 2 = 198 m'],
            final_answer: '198 m',
            difficulty: 'easy',
            source_page_number: 6,
          },
        ],
        practicals: [],
        flashcards: [
          { front_text: 'What stays constant when a wave is refracted into a new medium?', back_text: 'Frequency stays constant; speed and wavelength change together.' },
        ],
        questions: [
          {
            prompt: '20 waves pass a point in 4 seconds. What is the frequency and time period?',
            explanation: 'f = 20 ÷ 4 = 5 Hz; T = 1 ÷ 5 = 0.2 s.',
            options: [
              { label: 'A', text: 'f = 5 Hz, T = 0.2 s', is_correct: true },
              { label: 'B', text: 'f = 0.2 Hz, T = 5 s', is_correct: false },
              { label: 'C', text: 'f = 80 Hz, T = 0.0125 s', is_correct: false },
              { label: 'D', text: 'f = 4 Hz, T = 0.25 s', is_correct: false },
            ],
          },
        ],
      },
      {
        topic_number: 'Topic 11',
        title: 'The Electromagnetic Spectrum',
        slug: 'electromagnetic-spectrum',
        pdf_filename: 'Topic 11 - The Electromagnetic Spectrum.pdf',
        page_count: 6,
        estimated_read_minutes: 10,
        overview: 'EM spectrum properties (5.10), order and visible colours ROYGBIV (5.11), uses (5.12), and dangers & protection (5.13).',
        subtopics: [
          { spec_code: '5.10–5.11', title: 'Order of the EM spectrum and visible colours', slug: 'order-of-em-spectrum' },
          { spec_code: '5.12', title: 'Uses of electromagnetic radiation', slug: 'uses-of-em-radiation' },
          { spec_code: '5.13', title: 'Dangers and protection', slug: 'dangers-of-em-radiation' },
        ],
        blocks: [
          { block_type: 'heading', page: 2, content: { level: 2, text: '5.10–5.11 The electromagnetic spectrum' } },
          {
            block_type: 'important_note',
            page: 3,
            content: {
              title: 'Order of increasing frequency (decreasing wavelength)',
              items: [
                'Radio → Microwave → Infrared → Visible → Ultraviolet → X-ray → Gamma (R M I V U X G).',
                'Visible colours (decreasing wavelength): Red, Orange, Yellow, Green, Blue, Indigo, Violet.',
                'All EM waves are transverse and travel at 3 × 10⁸ m/s in a vacuum.',
              ],
            },
          },
          {
            block_type: 'table',
            page: 6,
            content: {
              caption: 'EM Spectrum Uses and Dangers',
              headers: ['Wave', 'Use', 'Danger'],
              rows: [
                ['Radio', 'Broadcasting, communications', '–'],
                ['Microwave', 'Cooking, satellites', 'Internal heating of body tissue'],
                ['Infrared', 'Heaters, night vision', 'Skin burns'],
                ['Visible', 'Optical fibres, photography', '–'],
                ['Ultraviolet', 'Fluorescent lamps, sterilising water', 'Skin cancer and eye damage'],
                ['X-ray', 'Medical imaging, security', 'Ionising: cancer and mutations'],
                ['Gamma', 'Sterilising food/equipment, cancer treatment', 'Ionising: cancer and mutations'],
              ],
            },
          },
        ],
        formulas: [
          { title: 'EM wave speed in vacuum', equation_latex: 'c = f \\times \\lambda = 3 \\times 10^8\\text{ m/s}', equation_plain: 'v = f × λ (v = 3 × 10⁸ m/s)', units_note: 'm/s', source_page_number: 2 },
        ],
        numericals: [],
        practicals: [],
        flashcards: [
          { front_text: 'Which EM wave has the highest frequency and shortest wavelength?', back_text: 'Gamma rays.' },
        ],
        questions: [
          {
            prompt: 'Which EM radiation is used for satellite transmissions because it passes through the atmosphere without being absorbed?',
            explanation: 'Microwaves pass through the atmosphere to reach satellites.',
            options: [
              { label: 'A', text: 'Infrared', is_correct: false },
              { label: 'B', text: 'Microwaves', is_correct: true },
              { label: 'C', text: 'Ultraviolet', is_correct: false },
              { label: 'D', text: 'Gamma rays', is_correct: false },
            ],
          },
        ],
      },
      {
        topic_number: 'Topic 12',
        title: 'Light',
        slug: 'light',
        pdf_filename: 'Topic 12 - Light.pdf',
        page_count: 9,
        estimated_read_minutes: 14,
        overview: 'Light waves (5.14), law of reflection (5.15–5.16), refraction practical (5.17), refractive index n = sin i / sin r (5.18–5.19), total internal reflection (5.20), and critical angle sin c = 1/n (5.21–5.22).',
        subtopics: [
          { spec_code: '5.14–5.16', title: 'Reflection and refraction ray diagrams', slug: 'reflection-refraction-rays' },
          { spec_code: '5.18–5.19', title: 'Refractive index n = sin i ÷ sin r', slug: 'refractive-index' },
          { spec_code: '5.20–5.22', title: 'Total internal reflection and critical angle', slug: 'total-internal-reflection' },
        ],
        blocks: [
          { block_type: 'heading', page: 2, content: { level: 2, text: '5.15 Law of reflection & 5.18 Refractive index' } },
          {
            block_type: 'equation',
            page: 5,
            content: { label: 'Snell’s Law & Critical Angle', latex: 'n = \\frac{\\sin i}{\\sin r}, \\quad \\sin c = \\frac{1}{n}', plain: 'n = sin i ÷ sin r; sin c = 1 ÷ n' },
          },
          {
            block_type: 'important_note',
            page: 7,
            content: {
              title: 'Conditions for Total Internal Reflection (TIR)',
              items: [
                '1. Light travels from a more dense to a less dense material (e.g. glass to air).',
                '2. The angle of incidence is greater than the critical angle (i > c).',
                'Applications: optical fibres (telecommunications, endoscopes) and right-angled prisms (periscopes, binoculars).',
              ],
            },
          },
        ],
        formulas: [
          { title: 'Refractive index', equation_latex: 'n = \\frac{\\sin i}{\\sin r}', equation_plain: 'n = sin i ÷ sin r', units_note: 'no unit, n > 1', source_page_number: 5 },
          { title: 'Critical angle', equation_latex: '\\sin c = \\frac{1}{n}', equation_plain: 'sin c = 1 ÷ n', units_note: 'degrees', source_page_number: 7 },
        ],
        numericals: [
          {
            title: 'Critical angle of glass',
            problem_statement: 'Find the critical angle for glass of refractive index 1.5.',
            formula_used: 'sin c = 1 ÷ n',
            solution_steps: ['sin c = 1 ÷ 1.5 = 0.667', 'c = sin⁻¹(0.667) = 41.8°'],
            final_answer: '41.8°',
            difficulty: 'medium',
            source_page_number: 8,
          },
        ],
        practicals: [],
        flashcards: [
          { front_text: 'From where are angles of incidence and refraction always measured?', back_text: 'From the normal (a line at 90° to the surface).' },
        ],
        questions: [
          {
            prompt: 'A ray makes an angle of 40° with the surface of a plane mirror. What is the angle of reflection?',
            explanation: 'Angle to normal i = 90° - 40° = 50°, so r = 50°.',
            options: [
              { label: 'A', text: '40°', is_correct: false },
              { label: 'B', text: '50°', is_correct: true },
              { label: 'C', text: '80°', is_correct: false },
              { label: 'D', text: '90°', is_correct: false },
            ],
          },
        ],
      },
      {
        topic_number: 'Topic 13',
        title: 'Sound',
        slug: 'sound',
        pdf_filename: 'Topic 13 - Sound.pdf',
        page_count: 8,
        estimated_read_minutes: 12,
        overview: 'Sound waves (5.23), range of human hearing 20 Hz – 20 000 Hz (5.24P), speed of sound practical (5.25P), oscilloscope (5.26P–5.27P), pitch & loudness (5.28P–5.29P).',
        subtopics: [
          { spec_code: '5.23–5.24P', title: 'Sound waves and human hearing range', slug: 'sound-and-hearing' },
          { spec_code: '5.25P', title: 'Practical: speed of sound in air', slug: 'practical-speed-of-sound' },
          { spec_code: '5.26P–5.29P', title: 'Oscilloscope, pitch and loudness', slug: 'oscilloscope-pitch-loudness' },
        ],
        blocks: [
          { block_type: 'heading', page: 2, content: { level: 2, text: '5.23 Sound waves & 5.24P Human hearing' } },
          { block_type: 'paragraph', page: 2, content: { text: 'Sound waves are longitudinal waves that require a medium (air ≈ 330 m/s, water ≈ 1500 m/s, steel ≈ 5000 m/s). The frequency range for human hearing is 20 Hz to 20 000 Hz (20 kHz).' } },
          { block_type: 'heading', page: 5, content: { level: 2, text: '5.26P–5.29P Oscilloscope, pitch and loudness' } },
          {
            block_type: 'important_note',
            page: 6,
            content: {
              title: 'Pitch vs Loudness',
              items: [
                'Pitch depends on frequency: higher frequency → more waves across the oscilloscope screen (shorter period).',
                'Loudness depends on amplitude: greater amplitude → taller trace.',
                'Time period T = number of horizontal divisions × time base setting; f = 1 ÷ T.',
              ],
            },
          },
        ],
        formulas: [
          { title: 'Oscilloscope period', equation_latex: 'T = \\text{divisions} \\times \\text{time base}', equation_plain: 'T = divisions × time base', units_note: 's (convert ms ÷ 1000)', source_page_number: 5 },
        ],
        numericals: [],
        practicals: [],
        flashcards: [
          { front_text: 'What is the range of human hearing?', back_text: '20 Hz to 20 000 Hz (20 kHz).' },
        ],
        questions: [
          {
            prompt: 'One complete wave covers 4 horizontal divisions on an oscilloscope with time base 0.5 ms/div. What is the frequency?',
            explanation: 'T = 4 × 0.5 ms = 2.0 ms = 0.002 s. f = 1 ÷ 0.002 = 500 Hz.',
            options: [
              { label: 'A', text: '250 Hz', is_correct: false },
              { label: 'B', text: '500 Hz', is_correct: true },
              { label: 'C', text: '2000 Hz', is_correct: false },
              { label: 'D', text: '125 Hz', is_correct: false },
            ],
          },
        ],
      },
    ],
  },
  {
    chapter_number: 4,
    title: 'Energy Resources and Energy Transfers',
    slug: 'energy-resources-and-transfers',
    summary: 'Energy stores and transfers, efficiency, Sankey diagrams, conduction, convection, radiation, work done, GPE, KE, power, and electricity generation.',
    topics: [
      {
        topic_number: 'Topic 14',
        title: 'Energy Transfers and Efficiency',
        slug: 'energy-transfers-and-efficiency',
        pdf_filename: 'Topic 14 - Energy Transfers and Efficiency.pdf',
        page_count: 8,
        estimated_read_minutes: 12,
        overview: 'Units (3.1), 8 energy stores & 4 transfers (3.2), conservation of energy (3.3), efficiency (3.4), and Sankey diagrams (3.5).',
        subtopics: [
          { spec_code: '3.1–3.3', title: 'Energy stores, transfers and conservation', slug: 'energy-stores-transfers' },
          { spec_code: '3.4–3.5', title: 'Efficiency and Sankey diagrams', slug: 'efficiency-sankey' },
        ],
        blocks: [
          { block_type: 'heading', page: 2, content: { level: 2, text: '3.2 Energy stores and transfers' } },
          { block_type: 'paragraph', page: 2, content: { text: 'Eight energy stores: Chemical, Kinetic, Gravitational, Elastic, Thermal, Magnetic, Electrostatic, Nuclear. Four transfers: Mechanically, Electrically, By heating, By radiation.' } },
          { block_type: 'heading', page: 4, content: { level: 2, text: '3.4 Efficiency' } },
          {
            block_type: 'equation',
            page: 4,
            content: { label: 'Efficiency', latex: '\\text{efficiency} = \\frac{\\text{useful energy output}}{\\text{total energy input}} \\times 100\\%', plain: 'efficiency = (useful energy output ÷ total energy output) × 100%' },
          },
        ],
        formulas: [
          { title: 'Efficiency', equation_latex: '\\text{efficiency} = \\frac{\\text{useful}}{\\text{total}} \\times 100\\%', equation_plain: 'efficiency = (useful ÷ total) × 100%', units_note: 'percentage (no unit)', source_page_number: 4 },
        ],
        numericals: [],
        practicals: [],
        flashcards: [
          { front_text: 'What does arrow width represent in a Sankey diagram?', back_text: 'The amount of energy; output arrow widths must add up to the input arrow width.' },
        ],
        questions: [
          {
            prompt: 'A 2000 W kettle transfers 1700 W to the water. What is its efficiency?',
            explanation: '1700 ÷ 2000 × 100 = 85%.',
            options: [
              { label: 'A', text: '75%', is_correct: false },
              { label: 'B', text: '85%', is_correct: true },
              { label: 'C', text: '90%', is_correct: false },
              { label: 'D', text: '15%', is_correct: false },
            ],
          },
        ],
      },
      {
        topic_number: 'Topic 15',
        title: 'Thermal Energy Transfer',
        slug: 'thermal-energy-transfer',
        pdf_filename: 'Topic 15 - Thermal Energy Transfer.pdf',
        page_count: 7,
        estimated_read_minutes: 12,
        overview: 'Conduction, convection and radiation (3.6), convection in everyday phenomena (3.7), emission and absorption (3.8), practicals (3.9), and insulation (3.10).',
        subtopics: [
          { spec_code: '3.6–3.7', title: 'Conduction, convection and radiation', slug: 'conduction-convection-radiation' },
          { spec_code: '3.8–3.10', title: 'Emission, absorption and reducing unwanted transfer', slug: 'radiation-and-insulation' },
        ],
        blocks: [
          { block_type: 'heading', page: 2, content: { level: 2, text: '3.6 Conduction, convection and radiation' } },
          {
            block_type: 'important_note',
            page: 2,
            content: {
              title: 'Key mechanisms',
              items: [
                'Conduction: vibrating particles pass on energy (plus free electrons in metals).',
                'Convection: hot fluid expands, becomes less dense and rises; cooler, denser fluid sinks.',
                'Radiation: infrared electromagnetic waves; needs no medium (works in a vacuum). Matt black = best emitter/absorber; shiny silver = best reflector.',
              ],
            },
          },
        ],
        formulas: [
          { title: 'Payback time', equation_latex: '\\text{payback time} = \\frac{\\text{cost}}{\\text{saving per year}}', equation_plain: 'payback time = cost ÷ saving per year', units_note: 'years', source_page_number: 6 },
        ],
        numericals: [],
        practicals: [],
        flashcards: [
          { front_text: 'Why are shiny silver surfaces used inside a vacuum flask?', back_text: 'Shiny surfaces reflect infrared radiation and emit very little, reducing heat transfer by radiation.' },
        ],
        questions: [
          {
            prompt: 'Which surface is the best absorber and best emitter of infrared radiation?',
            explanation: 'Matt black surfaces are the best absorbers and best emitters.',
            options: [
              { label: 'A', text: 'Shiny silver', is_correct: false },
              { label: 'B', text: 'Matt white', is_correct: false },
              { label: 'C', text: 'Matt black', is_correct: true },
              { label: 'D', text: 'Polished copper', is_correct: false },
            ],
          },
        ],
      },
      {
        topic_number: 'Topic 16',
        title: 'Work and Power',
        slug: 'work-and-power',
        pdf_filename: 'Topic 16 - Work and Power.pdf',
        page_count: 8,
        estimated_read_minutes: 13,
        overview: 'Work done W = Fd (3.11–3.12), GPE = mgh (3.13), KE = ½mv² (3.14), conservation of GPE & KE (3.15), and power P = W/t (3.16–3.17).',
        subtopics: [
          { spec_code: '3.11–3.12', title: 'Work done and energy transferred', slug: 'work-done' },
          { spec_code: '3.13–3.15', title: 'GPE, KE and conservation of energy', slug: 'gpe-and-ke' },
          { spec_code: '3.16–3.17', title: 'Power', slug: 'power' },
        ],
        blocks: [
          { block_type: 'heading', page: 2, content: { level: 2, text: '3.11–3.17 Work, GPE, KE and Power' } },
          {
            block_type: 'equation',
            page: 5,
            content: { label: 'Mechanical Energy Equations', latex: 'W = F \\times d, \\quad \\text{GPE} = mgh, \\quad \\text{KE} = \\frac{1}{2}mv^2, \\quad P = \\frac{W}{t}', plain: 'W = F × d; GPE = m × g × h; KE = ½ × m × v²; P = W ÷ t' },
          },
        ],
        formulas: [
          { title: 'Work done', equation_latex: 'W = F \\times d', equation_plain: 'W = F × d', units_note: 'J = N × m', source_page_number: 2 },
          { title: 'Gravitational potential energy', equation_latex: '\\text{GPE} = m \\times g \\times h', equation_plain: 'GPE = m × g × h', units_note: 'J', source_page_number: 3 },
          { title: 'Kinetic energy', equation_latex: '\\text{KE} = \\frac{1}{2} m v^2', equation_plain: 'KE = ½ × m × v²', units_note: 'J', source_page_number: 4 },
          { title: 'Power', equation_latex: 'P = \\frac{W}{t}', equation_plain: 'P = W ÷ t', units_note: 'W = J ÷ s', source_page_number: 6 },
        ],
        numericals: [
          {
            title: 'Falling ball speed from GPE = KE',
            problem_statement: 'A ball is dropped from 5 m (g = 10 N/kg, ignore air resistance). Find its speed on landing.',
            formula_used: 'mgh = ½mv² → v² = 2gh',
            solution_steps: ['v² = 2 × 10 × 5 = 100', 'v = √100 = 10 m/s'],
            final_answer: '10 m/s',
            difficulty: 'medium',
            source_page_number: 5,
          },
        ],
        practicals: [],
        flashcards: [
          { front_text: 'What is 1 watt equal to?', back_text: '1 joule per second (1 W = 1 J/s).' },
        ],
        questions: [
          {
            prompt: 'A 1000 kg car travels at 20 m/s. What is its kinetic energy?',
            explanation: 'KE = 0.5 × 1000 × 20² = 0.5 × 1000 × 400 = 200 000 J.',
            options: [
              { label: 'A', text: '20 000 J', is_correct: false },
              { label: 'B', text: '200 000 J', is_correct: true },
              { label: 'C', text: '400 000 J', is_correct: false },
              { label: 'D', text: '10 000 J', is_correct: false },
            ],
          },
        ],
      },
      {
        topic_number: 'Topic 17',
        title: 'Energy Resources and Electricity Generation',
        slug: 'energy-resources-electricity-generation',
        pdf_filename: 'Topic 17 - Energy Resources and Electricity Generation.pdf',
        page_count: 6,
        estimated_read_minutes: 10,
        overview: 'Renewable and non-renewable resources, energy transfer chains (3.18P), and advantages & disadvantages of each resource (3.19P).',
        subtopics: [
          { spec_code: '3.18P', title: 'Energy transfers in generating electricity', slug: 'generating-electricity' },
          { spec_code: '3.19P', title: 'Advantages and disadvantages of each resource', slug: 'advantages-disadvantages' },
        ],
        blocks: [
          { block_type: 'heading', page: 2, content: { level: 2, text: '3.18P Energy transfers in generating electricity' } },
          { block_type: 'paragraph', page: 2, content: { text: 'Most power stations spin a turbine which turns a generator (kinetic → electrical). Solar cells are the exception: they transfer light directly to electrical energy with no turbine or generator.' } },
        ],
        formulas: [],
        numericals: [],
        practicals: [],
        flashcards: [
          { front_text: 'Does nuclear power release CO₂ during electricity generation?', back_text: 'No, it releases no CO₂ in use, but produces radioactive waste.' },
        ],
        questions: [
          {
            prompt: 'Which energy resource transfers radiation directly to electrical energy without a turbine or generator?',
            explanation: 'Solar cells convert light (radiation) directly into electrical energy.',
            options: [
              { label: 'A', text: 'Geothermal', is_correct: false },
              { label: 'B', text: 'Solar cells', is_correct: true },
              { label: 'C', text: 'Hydroelectric', is_correct: false },
              { label: 'D', text: 'Wind', is_correct: false },
            ],
          },
        ],
      },
    ],
  },
  {
    chapter_number: 5,
    title: 'Solids, Liquids and Gases',
    slug: 'solids-liquids-and-gases',
    summary: 'Density, pressure in solids and liquids, particle model of matter, changes of state, heating curves, and specific heat capacity.',
    topics: [
      {
        topic_number: 'Topic 18',
        title: 'Density and Pressure',
        slug: 'density-and-pressure',
        pdf_filename: 'Topic 18 - Density and Pressure.pdf',
        page_count: 8,
        estimated_read_minutes: 12,
        overview: 'Units (4.1–4.2P), density ρ = m/V (4.3), density practical (4.4), pressure p = F/A (4.5), pressure in fluids (4.6), and pressure difference p = hρg (4.7).',
        subtopics: [
          { spec_code: '4.1–4.4', title: 'Units, density and practical', slug: 'density' },
          { spec_code: '4.5–4.7', title: 'Pressure and pressure difference in a liquid', slug: 'pressure' },
        ],
        blocks: [
          { block_type: 'heading', page: 2, content: { level: 2, text: '4.3 Density & 4.5–4.7 Pressure' } },
          {
            block_type: 'equation',
            page: 6,
            content: { label: 'Density and Pressure', latex: '\\rho = \\frac{m}{V}, \\quad p = \\frac{F}{A}, \\quad p = h \\times \\rho \\times g', plain: 'density = mass ÷ volume; pressure = force ÷ area; liquid pressure = height × density × g' },
          },
        ],
        formulas: [
          { title: 'Density', equation_latex: '\\rho = \\frac{m}{V}', equation_plain: 'ρ = m ÷ V', units_note: 'kg/m³ (1 g/cm³ = 1000 kg/m³)', source_page_number: 2 },
          { title: 'Pressure', equation_latex: 'p = \\frac{F}{A}', equation_plain: 'p = F ÷ A', units_note: 'Pa = N/m²', source_page_number: 4 },
          { title: 'Liquid pressure difference', equation_latex: 'p = h \\times \\rho \\times g', equation_plain: 'p = h × ρ × g', units_note: 'Pa', source_page_number: 6 },
        ],
        numericals: [
          {
            title: 'Total pressure at depth in water',
            problem_statement: 'Atmospheric pressure is 100 000 Pa. Find the total pressure at 10 m depth in water (ρ = 1000 kg/m³, g = 10 N/kg).',
            formula_used: 'p_total = p_atm + hρg',
            solution_steps: ['p_water = 10 × 1000 × 10 = 100 000 Pa', 'p_total = 100 000 + 100 000 = 200 000 Pa'],
            final_answer: '200 000 Pa',
            difficulty: 'easy',
            source_page_number: 7,
          },
        ],
        practicals: [],
        flashcards: [
          { front_text: 'How do you convert Kelvin to Celsius?', back_text: '°C = K − 273 (and K = °C + 273).' },
        ],
        questions: [
          {
            prompt: 'A block has mass 540 g and volume 200 cm³. What is its density in kg/m³?',
            explanation: 'ρ = 540 ÷ 200 = 2.7 g/cm³ = 2700 kg/m³.',
            options: [
              { label: 'A', text: '2.7 kg/m³', is_correct: false },
              { label: 'B', text: '2700 kg/m³', is_correct: true },
              { label: 'C', text: '270 kg/m³', is_correct: false },
              { label: 'D', text: '0.27 kg/m³', is_correct: false },
            ],
          },
        ],
      },
      {
        topic_number: 'Topic 19',
        title: 'Change of State',
        slug: 'change-of-state',
        pdf_filename: 'Topic 19 - Change of State.pdf',
        page_count: 9,
        estimated_read_minutes: 13,
        overview: 'Internal energy (4.8P), melting, evaporation and boiling (4.9P), particle model (4.10P), temperature–time graph (4.11P), specific heat capacity ΔQ = mcΔT (4.12P–4.14P).',
        subtopics: [
          { spec_code: '4.8P–4.11P', title: 'Internal energy, particle model and heating curves', slug: 'particle-model-heating-curve' },
          { spec_code: '4.12P–4.14P', title: 'Specific heat capacity', slug: 'specific-heat-capacity' },
        ],
        blocks: [
          { block_type: 'heading', page: 2, content: { level: 2, text: '4.8P–4.11P Internal energy & changes of state' } },
          {
            block_type: 'exam_tip',
            page: 2,
            content: { title: 'Constant temperature during melting/boiling', text: 'The energy supplied increases the potential energy of the particles (breaking bonds), not their kinetic energy, so the temperature does not rise.' },
          },
          { block_type: 'heading', page: 5, content: { level: 2, text: '4.12P–4.13P Specific heat capacity' } },
          {
            block_type: 'equation',
            page: 5,
            content: { label: 'Specific Heat Capacity', latex: '\\Delta Q = m \\times c \\times \\Delta T', plain: 'change in thermal energy = mass × specific heat capacity × change in temperature (J/kg °C)' },
          },
        ],
        formulas: [
          { title: 'Specific heat capacity', equation_latex: '\\Delta Q = m \\times c \\times \\Delta T', equation_plain: 'ΔQ = m × c × ΔT', units_note: 'J = kg × J/kg °C × °C', source_page_number: 5 },
        ],
        numericals: [
          {
            title: 'Heating water',
            problem_statement: 'How much energy is needed to heat 2 kg of water from 20 °C to 70 °C? (c = 4200 J/kg °C)',
            formula_used: 'ΔQ = m c ΔT',
            solution_steps: ['ΔT = 70 - 20 = 50 °C', 'ΔQ = 2 × 4200 × 50 = 420 000 J'],
            final_answer: '420 000 J',
            difficulty: 'easy',
            source_page_number: 6,
          },
        ],
        practicals: [],
        flashcards: [
          { front_text: 'Why does evaporation cause cooling?', back_text: 'The most energetic particles at the surface escape, so the average kinetic energy of the remaining particles falls.' },
        ],
        questions: [
          {
            prompt: 'During the flat section of a heating curve at 0 °C (melting), what happens to the internal energy?',
            explanation: 'Potential energy increases (bonds break) while kinetic energy stays constant, so temperature stays constant.',
            options: [
              { label: 'A', text: 'Kinetic energy increases, potential energy constant', is_correct: false },
              { label: 'B', text: 'Potential energy increases, kinetic energy constant', is_correct: true },
              { label: 'C', text: 'No energy is supplied', is_correct: false },
              { label: 'D', text: 'Both kinetic and potential energy decrease', is_correct: false },
            ],
          },
        ],
      },
    ],
  },
];
