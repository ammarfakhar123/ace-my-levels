// Complete verbatim extraction from Zain Ul Qamar's IGCSE Physics Lecture PDFs (Chapters 3, 4 & 5)

export const CHAPTERS_PART_2 = [
  {
    "chapter_number": 3,
    "title": "Waves",
    "slug": "waves",
    "summary": "Transverse and longitudinal waves, wave speed v = fλ, Doppler effect, reflection, refraction, electromagnetic spectrum, light, TIR, and sound.",
    "topics": [
      {
        "topic_number": "Topic 10",
        "title": "Waves",
        "slug": "waves-properties",
        "pdf_filename": "Topic 10 - Waves.pdf",
        "page_count": 10,
        "estimated_read_minutes": 14,
        "overview": "Wave units (5.1), longitudinal vs transverse waves (5.2), amplitude, wavefront, frequency, wavelength & period (5.3–5.4), wave speed v = fλ (5.5–5.7), Doppler effect (5.8), and reflection/refraction (5.9).",
        "subtopics": [
          {
            "spec_code": "5.1–5.4",
            "title": "Wave types and definitions",
            "slug": "wave-types-definitions"
          },
          {
            "spec_code": "5.5–5.7",
            "title": "Wave speed v = f × λ and period f = 1/T",
            "slug": "wave-speed-frequency"
          },
          {
            "spec_code": "5.8",
            "title": "The Doppler effect",
            "slug": "doppler-effect"
          },
          {
            "spec_code": "5.9",
            "title": "Reflection and refraction",
            "slug": "reflection-refraction"
          }
        ],
        "blocks": [
          {
            "block_type": "important_note",
            "page": 1,
            "content": {
              "title": "Contents",
              "items": [
                "Units (5.1)",
                "Longitudinal and transverse waves (5.2)",
                "Wave definitions and energy transfer (5.3, 5.4)",
                "Wave speed: v = f × λ (5.5)",
                "Frequency and time period: f = 1/T (5.6)",
                "Using the wave equations in different contexts (5.7)",
                "The Doppler effect (5.8)",
                "Reflection and refraction (5.9)",
                "Formula summary and common exam mistakes"
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "5.1 Units"
            }
          },
          {
            "block_type": "table",
            "page": 2,
            "content": {
              "headers": [
                "Quantity",
                "Unit",
                "Symbol",
                "Link"
              ],
              "rows": [
                [
                  "wave speed",
                  "metre per second",
                  "m/s",
                  ""
                ],
                [
                  "frequency",
                  "hertz",
                  "Hz",
                  "1 Hz = 1 wave per second"
                ],
                [
                  "wavelength, amplitude",
                  "metre",
                  "m",
                  "1 cm = 0.01 m"
                ],
                [
                  "time period",
                  "second",
                  "s",
                  "1 ms = 0.001 s"
                ],
                [
                  "angle (incidence, reflection, refraction)",
                  "degree",
                  "°",
                  ""
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 2,
            "content": {
              "items": [
                "1 kHz = 1000 Hz, 1 MHz = 1 000 000 Hz (10⁶ Hz), 1 GHz = 10⁹ Hz.",
                "Convert cm to m (÷ 100), ms to s (÷ 1000) and nm to m (× 10⁻⁹) before calculating.",
                "Write standard form for very large or small values, for example 3 × 10⁸ m/s."
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 2,
            "content": {
              "title": "Exam tip",
              "text": "Frequency is in hertz (Hz), not in seconds. Period is in seconds. Check the unit prefix (kHz,\nMHz) before using an equation."
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "5.2 Longitudinal and transverse waves"
            }
          },
          {
            "block_type": "diagram",
            "page": 2,
            "content": {
              "imageUrl": "/diagrams/waves-properties/p2-fig1.png",
              "caption": "Figure 1: Transverse and longitudinal waves",
              "alt": "Figure 1: Transverse and longitudinal waves"
            }
          },
          {
            "block_type": "table",
            "page": 2,
            "content": {
              "headers": [
                "",
                "Transverse wave",
                "Longitudinal wave"
              ],
              "rows": [
                [
                  "Vibrations (oscillations)",
                  "At 90° (perpendicular) to the direction of energy transfer",
                  "Parallel to the direction of energy transfer"
                ],
                [
                  "Features",
                  "Crests and troughs",
                  "Compressions and rarefactions"
                ],
                [
                  "Examples",
                  "Light and all electromagnetic waves, water ripples, waves on a rope, S-waves",
                  "Sound waves, P-waves, a push-pull wave on a slinky spring"
                ],
                [
                  "Needs a medium?",
                  "Electromagnetic waves do not; others do",
                  "Yes, always (the particles must pass on the vibrations)"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 3,
            "content": {
              "items": [
                "In a compression the particles are closest together (high pressure); in a rarefaction they are furthest apart (low pressure).",
                "The wavelength of a longitudinal wave is the distance from one compression to the next.",
                "Both types of wave transfer energy; the particles themselves vibrate about fixed positions."
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 3,
            "content": {
              "title": "Exam tip",
              "text": "Always state both directions: \"the vibrations are at right angles to (or parallel to) the direction\nof travel of the wave\"."
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 2,
              "text": "5.3, 5.4 Wave definitions and energy transfer"
            }
          },
          {
            "block_type": "diagram",
            "page": 3,
            "content": {
              "imageUrl": "/diagrams/waves-properties/p3-fig2.png",
              "caption": "Figure 2: Labelled wave and the time period",
              "alt": "Figure 2: Labelled wave and the time period"
            }
          },
          {
            "block_type": "table",
            "page": 3,
            "content": {
              "headers": [
                "Term",
                "Definition"
              ],
              "rows": [
                [
                  "Amplitude",
                  "The maximum displacement of a point on the wave from its rest (undisturbed) position"
                ],
                [
                  "Wavefront",
                  "A line joining points that are in step (in phase), for example the crests of the waves"
                ],
                [
                  "Frequency, f",
                  "The number of waves passing a point (or produced by the source) each second. Unit: hertz (Hz)"
                ],
                [
                  "Wavelength, λ",
                  "The distance between a point on one wave and the same point on the next wave (for example crest to crest)"
                ],
                [
                  "Period, T",
                  "The time taken for one complete wave to pass a point (or for one complete oscillation). Unit: second (s)"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 3,
              "text": "Waves transfer energy and information, not matter"
            }
          },
          {
            "block_type": "list",
            "page": 3,
            "content": {
              "items": [
                "The particles of the medium vibrate about a fixed position; they do not travel with the wave.",
                "Example: a cork on water bobs up and down as ripples pass but stays in the same place.",
                "Waves carry energy from the source (for example sound carries energy to your ear).",
                "Waves carry information: speech by sound, TV and phone signals by radio waves, data by light in optical fibres."
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 3,
            "content": {
              "title": "Exam tip",
              "text": "Do not say the wave \"carries water\" or \"moves the particles along\". Say: the wave transfers\nenergy, but the particles only oscillate about their rest positions."
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 2,
              "text": "5.5 Wave speed"
            }
          },
          {
            "block_type": "definition",
            "page": 4,
            "content": {
              "term": "Equation",
              "text": "wave speed = frequency × wavelength\nv = f × λ\nRearranged: f = v ÷ λ and λ = v ÷ f"
            }
          },
          {
            "block_type": "table",
            "page": 4,
            "content": {
              "headers": [
                "Symbol",
                "Meaning",
                "Unit"
              ],
              "rows": [
                [
                  "v",
                  "wave speed",
                  "metre per second, m/s"
                ],
                [
                  "f",
                  "frequency",
                  "hertz, Hz"
                ],
                [
                  "λ (lambda)",
                  "wavelength",
                  "metre, m"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 4,
            "content": {
              "items": [
                "Speed of sound in air ≈ 330 m/s (340 m/s is also used). Speed of light and all electromagnetic waves in a vacuum = 3 × 10⁸ m/s.",
                "The speed depends on the medium. The frequency depends on the source and does not change when the wave enters a new medium.",
                "At constant speed, doubling the frequency halves the wavelength."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 4,
            "content": {
              "title": "Example 1 (find speed)",
              "body": "A wave has a frequency of 50 Hz and a wavelength of 2 m.\nv = f × λ = 50 × 2 = 100 m/s"
            }
          },
          {
            "block_type": "worked_example",
            "page": 4,
            "content": {
              "title": "Example 2 (find wavelength)",
              "body": "A sound wave of frequency 440 Hz travels at 330 m/s in air.\nλ = v ÷ f = 330 ÷ 440 = 0.75 m"
            }
          },
          {
            "block_type": "worked_example",
            "page": 4,
            "content": {
              "title": "Example 3 (find frequency)",
              "body": "A radio wave has a wavelength of 3 m and travels at 3 × 10⁸ m/s.\nf = v ÷ λ = 3 × 10⁸ ÷ 3 = 1 × 10⁸ Hz (100 MHz)"
            }
          },
          {
            "block_type": "worked_example",
            "page": 4,
            "content": {
              "title": "Example 4 (water ripples)",
              "body": "Ripples with frequency 5 Hz have wavelength 4 cm.\nλ = 0.04 m; v = 5 × 0.04 = 0.2 m/s"
            }
          },
          {
            "block_type": "exam_tip",
            "page": 4,
            "content": {
              "title": "Exam tip",
              "text": "Convert kHz/MHz to Hz and cm/nm to m before using v = f λ. Write the equation, substitution\nand unit."
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 2,
              "text": "5.6 Frequency and time period"
            }
          },
          {
            "block_type": "definition",
            "page": 5,
            "content": {
              "term": "Equation",
              "text": "frequency = 1 ÷ time period\nf = 1 ÷ T\nRearranged: T = 1 ÷ f"
            }
          },
          {
            "block_type": "table",
            "page": 5,
            "content": {
              "headers": [
                "Symbol",
                "Meaning",
                "Unit"
              ],
              "rows": [
                [
                  "f",
                  "frequency",
                  "hertz, Hz"
                ],
                [
                  "T",
                  "time period (time for one wave)",
                  "second, s"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 5,
            "content": {
              "items": [
                "A high frequency means a short period: the waves are close together in time.",
                "v = f λ can also be written v = λ ÷ T.",
                "You can find T from a displacement–time graph (the time for one complete wave) and then f = 1 ÷ T.",
                "UK mains electricity has f = 50 Hz, so T = 0.02 s."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 1 (find period)",
              "body": "A wave has a frequency of 50 Hz.\nT = 1 ÷ f = 1 ÷ 50 = 0.02 s"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 2 (find frequency)",
              "body": "The period of a wave is 0.004 s.\nf = 1 ÷ T = 1 ÷ 0.004 = 250 Hz"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 3 (counting waves)",
              "body": "20 waves pass a point in 4 seconds.\nf = 20 ÷ 4 = 5 Hz; T = 1 ÷ 5 = 0.2 s"
            }
          },
          {
            "block_type": "exam_tip",
            "page": 5,
            "content": {
              "title": "Exam tip",
              "text": "Do not confuse period (s) and frequency (Hz). If the answer for T is bigger than 1 s for a fast\nwave, check that you did 1 ÷ f, not f ÷ 1."
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 2,
              "text": "5.7 Using the wave equations in different contexts"
            }
          },
          {
            "block_type": "table",
            "page": 5,
            "content": {
              "headers": [
                "Wave",
                "Typical speed",
                "Typical frequency",
                "Typical wavelength"
              ],
              "rows": [
                [
                  "Sound in air",
                  "330 m/s",
                  "20 Hz to 20 000 Hz",
                  "17 m to 1.7 cm"
                ],
                [
                  "Radio (FM)",
                  "3 × 10⁸ m/s",
                  "100 MHz",
                  "3 m"
                ],
                [
                  "Visible light",
                  "3 × 10⁸ m/s",
                  "about 5 × 10¹⁴ Hz",
                  "about 600 nm"
                ],
                [
                  "Water ripples",
                  "about 0.2 m/s",
                  "5 Hz",
                  "4 cm"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example 1 (electromagnetic wave)",
              "body": "Green light has a wavelength of 500 nm. Find its frequency.\nλ = 500 × 10⁻⁹ = 5 × 10⁻⁷ m\nf = v ÷ λ = 3 × 10⁸ ÷ 5 × 10⁻⁷ = 6 × 10¹⁴ Hz"
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example 2 (sound: echo)",
              "body": "A shout produces an echo after 1.2 s. The speed of sound is 330 m/s. How far away is the wall?\ndistance there and back = 330 × 1.2 = 396 m\ndistance to the wall = 396 ÷ 2 = 198 m"
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example 3 (displacement–time graph)",
              "body": "A displacement–time graph of a sound wave shows 5 complete waves in 0.02 s. The wavelength\nis 1.32 m.\nf = 5 ÷ 0.02 = 250 Hz; T = 0.004 s\nv = f × λ = 250 × 1.32 = 330 m/s"
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example 4 (changing medium)",
              "body": "Sound of frequency 1000 Hz moves from air (330 m/s) into water (1500 m/s). Find the new\nwavelength.\nThe frequency stays 1000 Hz.\nλ = v ÷ f = 1500 ÷ 1000 = 1.5 m (it was 0.33 m in air)"
            }
          },
          {
            "block_type": "exam_tip",
            "page": 6,
            "content": {
              "title": "Exam tip",
              "text": "For sound use v ≈ 330 m/s (or the value given); for electromagnetic waves use 3 × 10⁸ m/s (in\na vacuum or air). When a wave enters a new medium, f stays the same and v and λ change."
            }
          },
          {
            "block_type": "heading",
            "page": 7,
            "content": {
              "level": 2,
              "text": "5.8 The Doppler effect"
            }
          },
          {
            "block_type": "definition",
            "page": 7,
            "content": {
              "term": "Definition",
              "text": "The Doppler effect is the change in the observed frequency and wavelength of a wave when\nits source is moving relative to the observer."
            }
          },
          {
            "block_type": "diagram",
            "page": 7,
            "content": {
              "imageUrl": "/diagrams/waves-properties/p7-fig3.png",
              "caption": "Figure 3: Wavefronts from a moving source",
              "alt": "Figure 3: Wavefronts from a moving source"
            }
          },
          {
            "block_type": "table",
            "page": 7,
            "content": {
              "headers": [
                "Source",
                "Observed wavelength",
                "Observed frequency"
              ],
              "rows": [
                [
                  "Moving towards the observer",
                  "Shorter (waves squashed)",
                  "Higher (higher pitch for sound)"
                ],
                [
                  "Moving away from the observer",
                  "Longer (waves stretched)",
                  "Lower (lower pitch for sound)"
                ],
                [
                  "Not moving relative to the observer",
                  "No change",
                  "No change"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 7,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 7,
            "content": {
              "items": [
                "The source itself does not change its frequency; the observer receives waves closer together or further apart.",
                "Example: an ambulance siren sounds higher as it approaches and lower as it passes and moves away.",
                "For light, the Doppler effect gives a red shift for receding galaxies (longer wavelength).",
                "The wave speed stays the same (it depends on the medium)."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 7,
            "content": {
              "level": 3,
              "text": "Explaining the Doppler effect (use steps)"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 7,
            "content": {
              "items": [
                "The source moves towards the observer while emitting waves.",
                "Each new wave is emitted from a position closer to the observer, so waves are squashed in front.",
                "The wavelength is shorter, so more waves reach the observer each second: frequency is higher."
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 7,
            "content": {
              "title": "Exam tip",
              "text": "Mention both wavelength and frequency, and state the direction (towards or away). Do not say\nthe source changes its frequency; say the observed frequency changes."
            }
          },
          {
            "block_type": "heading",
            "page": 8,
            "content": {
              "level": 2,
              "text": "5.9 Reflection and refraction"
            }
          },
          {
            "block_type": "definition",
            "page": 8,
            "content": {
              "term": "Definitions",
              "text": "Reflection: a wave bounces off a surface. The angle of incidence = angle of reflection\n(measured from the normal).\nRefraction: a wave changes direction when it changes speed as it passes from one medium\ninto another."
            }
          },
          {
            "block_type": "diagram",
            "page": 8,
            "content": {
              "imageUrl": "/diagrams/waves-properties/p8-fig4.png",
              "caption": "Figure 4: Reflection (left) and refraction of water waves (right)",
              "alt": "Figure 4: Reflection (left) and refraction of water waves (right)"
            }
          },
          {
            "block_type": "table",
            "page": 8,
            "content": {
              "headers": [
                "Property",
                "Reflection",
                "Refraction"
              ],
              "rows": [
                [
                  "Speed",
                  "Unchanged",
                  "Changes"
                ],
                [
                  "Wavelength",
                  "Unchanged",
                  "Changes (shorter if the wave slows down)"
                ],
                [
                  "Frequency",
                  "Unchanged",
                  "Unchanged"
                ],
                [
                  "Direction",
                  "Changes: i = r",
                  "Changes (towards the normal if slower, away if faster)"
                ],
                [
                  "Examples",
                  "Echoes, mirrors, ripples off a wall",
                  "Light in glass or water, water waves entering shallow water"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 8,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 8,
            "content": {
              "items": [
                "All waves (light, sound, water, radio, seismic) can be reflected and refracted.",
                "Angles are measured between the ray and the normal (a line at 90° to the surface).",
                "A wave entering a slower medium bends towards the normal and its wavelength decreases.",
                "A wave travelling along the normal (90° to the boundary) does not change direction, but still changes speed and wavelength.",
                "In a ripple tank, water waves slow down and bunch up in shallow water."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 8,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 8,
            "content": {
              "title": "Example 1 (reflection)",
              "body": "A ray hits a mirror at an angle of incidence of 35°.\nAngle of reflection = 35°. The angle between the incident and reflected rays is 2 × 35 = 70°."
            }
          },
          {
            "block_type": "worked_example",
            "page": 8,
            "content": {
              "title": "Example 2 (refraction)",
              "body": "Water waves with wavelength 3 cm and speed 0.12 m/s enter shallow water, where the speed is\n0.08 m/s. Find the new wavelength.\nf = v ÷ λ = 0.12 ÷ 0.03 = 4 Hz (unchanged)\nλ = v ÷ f = 0.08 ÷ 4 = 0.02 m = 2 cm"
            }
          },
          {
            "block_type": "exam_tip",
            "page": 9,
            "content": {
              "title": "Exam tip",
              "text": "Remember: during refraction the frequency is constant; speed and wavelength change\ntogether. Say \"bends towards the normal\" only when the wave slows down."
            }
          },
          {
            "block_type": "heading",
            "page": 10,
            "content": {
              "level": 2,
              "text": "Formula summary and common exam mistakes"
            }
          },
          {
            "block_type": "table",
            "page": 10,
            "content": {
              "headers": [
                "Relationship",
                "Equation",
                "Units"
              ],
              "rows": [
                [
                  "Wave speed",
                  "v = f × λ",
                  "m/s = Hz × m"
                ],
                [
                  "Frequency and period",
                  "f = 1 ÷ T",
                  "Hz = 1 ÷ s"
                ],
                [
                  "Wave speed (alternative)",
                  "v = λ ÷ T",
                  "m/s"
                ],
                [
                  "Reflection",
                  "angle i = angle r",
                  "°"
                ],
                [
                  "Speed of sound in air",
                  "≈ 330 m/s",
                  "m/s"
                ],
                [
                  "Speed of EM waves (vacuum)",
                  "3 × 10⁸ m/s",
                  "m/s"
                ],
                [
                  "Echo distance",
                  "d = v × t ÷ 2",
                  "m"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 10,
            "content": {
              "level": 3,
              "text": "Common exam mistakes"
            }
          },
          {
            "block_type": "common_mistakes",
            "page": 10,
            "content": {
              "title": "Common exam mistakes",
              "items": [
                "Saying a wave moves the particles along. Waves transfer energy; particles oscillate.",
                "Mixing up transverse (at 90°) and longitudinal (parallel); sound is longitudinal.",
                "Confusing period (s) with frequency (Hz), or writing T = f ÷ 1.",
                "Not converting MHz, kHz, cm or nm before using v = f λ.",
                "Saying the frequency changes in refraction; only speed and wavelength change.",
                "Saying in the Doppler effect that the source changes its frequency; the observed frequency changes.",
                "Measuring angles from the surface instead of from the normal.",
                "Forgetting to divide by 2 for the distance in an echo question."
              ]
            }
          }
        ],
        "formulas": [
          {
            "title": "Wave speed",
            "equation_latex": "v = f \\times \\lambda",
            "equation_plain": "v = f × λ",
            "units_note": "m/s = Hz × m",
            "source_page_number": 4
          },
          {
            "title": "Frequency and time period",
            "equation_latex": "f = \\frac{1}{T}",
            "equation_plain": "f = 1 ÷ T",
            "units_note": "Hz = 1 ÷ s",
            "source_page_number": 5
          }
        ],
        "numericals": [
          {
            "title": "Echo distance calculation",
            "problem_statement": "A shout produces an echo after 1.2 s. The speed of sound is 330 m/s. How far away is the wall?",
            "formula_used": "d = v × t ÷ 2",
            "solution_steps": [
              "distance there and back = 330 × 1.2 = 396 m",
              "distance to the wall = 396 ÷ 2 = 198 m"
            ],
            "final_answer": "198 m",
            "difficulty": "easy",
            "source_page_number": 6
          }
        ],
        "practicals": [],
        "flashcards": [
          {
            "front_text": "What stays constant when a wave is refracted into a new medium?",
            "back_text": "Frequency stays constant; speed and wavelength change together."
          }
        ],
        "questions": [
          {
            "prompt": "20 waves pass a point in 4 seconds. What is the frequency and time period?",
            "explanation": "f = 20 ÷ 4 = 5 Hz; T = 1 ÷ 5 = 0.2 s.",
            "options": [
              {
                "label": "A",
                "text": "f = 5 Hz, T = 0.2 s",
                "is_correct": true
              },
              {
                "label": "B",
                "text": "f = 0.2 Hz, T = 5 s",
                "is_correct": false
              },
              {
                "label": "C",
                "text": "f = 80 Hz, T = 0.0125 s",
                "is_correct": false
              },
              {
                "label": "D",
                "text": "f = 4 Hz, T = 0.25 s",
                "is_correct": false
              }
            ]
          }
        ]
      },
      {
        "topic_number": "Topic 11",
        "title": "The Electromagnetic Spectrum",
        "slug": "electromagnetic-spectrum",
        "pdf_filename": "Topic 11 - The Electromagnetic Spectrum.pdf",
        "page_count": 6,
        "estimated_read_minutes": 10,
        "overview": "EM spectrum properties (5.10), order and visible colours ROYGBIV (5.11), uses (5.12), and dangers & protection (5.13).",
        "subtopics": [
          {
            "spec_code": "5.10–5.11",
            "title": "Order of the EM spectrum and visible colours",
            "slug": "order-of-em-spectrum"
          },
          {
            "spec_code": "5.12",
            "title": "Uses of electromagnetic radiation",
            "slug": "uses-of-em-radiation"
          },
          {
            "spec_code": "5.13",
            "title": "Dangers and protection",
            "slug": "dangers-of-em-radiation"
          }
        ],
        "blocks": [
          {
            "block_type": "important_note",
            "page": 1,
            "content": {
              "title": "Contents",
              "items": [
                "The electromagnetic spectrum (5.10)",
                "Order of the spectrum and the visible colours (5.11)",
                "Uses of electromagnetic radiation (5.12)",
                "Dangers of electromagnetic radiation and protection (5.13)",
                "Formula summary and common exam mistakes"
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "5.10 The electromagnetic spectrum"
            }
          },
          {
            "block_type": "definition",
            "page": 2,
            "content": {
              "term": "Key idea",
              "text": "Light is one part of a continuous family of waves called the electromagnetic (EM) spectrum:\nradio, microwave, infrared, visible, ultraviolet, X-ray and gamma rays.\nAll EM waves travel at the same speed in free space (a vacuum): 3 × 10⁸ m/s."
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 2,
            "content": {
              "items": [
                "EM waves are transverse waves. They transfer energy (and information) without transferring matter.",
                "They do not need a medium, so they can travel through a vacuum (for example from the Sun to the Earth).",
                "The spectrum is continuous: there are no gaps between the types, and the boundaries overlap.",
                "All EM waves obey v = f × λ. In a vacuum v = 3 × 10⁸ m/s, so a higher frequency means a shorter wavelength.",
                "EM waves can be reflected and refracted. The different types differ in wavelength, frequency and energy, and how they interact with matter.",
                "In free space, all EM waves travel at the same speed; in glass or water they travel more slowly (and the speed differs for each)."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 2,
            "content": {
              "title": "Example 1 (radio wave)",
              "body": "A radio wave has a frequency of 100 MHz. Find its wavelength.\nf = 100 × 10⁶ = 1 × 10⁸ Hz\nλ = v ÷ f = 3 × 10⁸ ÷ 1 × 10⁸ = 3 m"
            }
          },
          {
            "block_type": "worked_example",
            "page": 2,
            "content": {
              "title": "Example 2 (microwave oven)",
              "body": "A microwave oven uses waves of frequency 2.45 GHz.\nf = 2.45 × 10⁹ Hz\nλ = 3 × 10⁸ ÷ 2.45 × 10⁹ = 0.12 m (about 12 cm)"
            }
          },
          {
            "block_type": "worked_example",
            "page": 2,
            "content": {
              "title": "Example 3 (X-ray)",
              "body": "An X-ray has a wavelength of 1 nm = 1 × 10⁻⁹ m.\nf = v ÷ λ = 3 × 10⁸ ÷ 1 × 10⁻⁹ = 3 × 10¹⁷ Hz"
            }
          },
          {
            "block_type": "worked_example",
            "page": 2,
            "content": {
              "title": "Example 4 (travel time)",
              "body": "Sunlight travels 1.5 × 10¹¹ m to the Earth. How long does it take?\nt = distance ÷ speed = 1.5 × 10¹¹ ÷ 3 × 10⁸ = 500 s (about 8 minutes)"
            }
          },
          {
            "block_type": "exam_tip",
            "page": 2,
            "content": {
              "title": "Exam tip",
              "text": "Remember: all EM waves travel at 3 × 10⁸ m/s in a vacuum, so you can use v = f λ with this\nspeed. Convert MHz, GHz and nm to Hz and m first."
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 2,
              "text": "5.11 Order of the spectrum and the visible colours"
            }
          },
          {
            "block_type": "diagram",
            "page": 3,
            "content": {
              "imageUrl": "/diagrams/electromagnetic-spectrum/p3-fig1.png",
              "caption": "Figure 1: The electromagnetic spectrum and the visible colours",
              "alt": "Figure 1: The electromagnetic spectrum and the visible colours"
            }
          },
          {
            "block_type": "definition",
            "page": 3,
            "content": {
              "term": "Order of the spectrum",
              "text": "In order of decreasing wavelength (and increasing frequency):\nradio → microwave → infrared → visible → ultraviolet → X-ray → gamma\nVisible colours (decreasing wavelength): red, orange, yellow, green, blue, indigo, violet"
            }
          },
          {
            "block_type": "table",
            "page": 3,
            "content": {
              "headers": [
                "Wave",
                "Wavelength",
                "Frequency"
              ],
              "rows": [
                [
                  "Radio",
                  "Longest (over 0.1 m)",
                  "Lowest"
                ],
                [
                  "Microwave",
                  "10⁻³ to 10⁻¹ m",
                  "Low"
                ],
                [
                  "Infrared",
                  "7 × 10⁻⁷ to 10⁻³ m",
                  "Medium"
                ],
                [
                  "Visible",
                  "4 × 10⁻⁷ to 7 × 10⁻⁷ m (red longest, violet shortest)",
                  "About 4 to 7.5 × 10¹⁴ Hz"
                ],
                [
                  "Ultraviolet",
                  "10⁻⁸ to 4 × 10⁻⁷ m",
                  "High"
                ],
                [
                  "X-ray",
                  "10⁻¹¹ to 10⁻⁸ m",
                  "Higher"
                ],
                [
                  "Gamma",
                  "Shortest (under 10⁻¹¹ m)",
                  "Highest"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 3,
            "content": {
              "items": [
                "A memory aid: Raging Martians Invaded Venus Using X-ray Guns (R M I V U X G).",
                "For colours: ROYGBIV (Red, Orange, Yellow, Green, Blue, Indigo, Violet).",
                "Red light has the longest wavelength and lowest frequency of the visible spectrum; violet has the shortest wavelength and highest frequency.",
                "The higher the frequency, the more energy each wave carries, so UV, X-rays and gamma rays are the most dangerous.",
                "White light is a mixture of all the colours."
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 3,
            "content": {
              "title": "Exam tip",
              "text": "Check the direction of the question: ordering by increasing wavelength is gamma → radio; by\nincreasing frequency is radio → gamma."
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 2,
              "text": "5.12 Uses of electromagnetic radiation"
            }
          },
          {
            "block_type": "table",
            "page": 4,
            "content": {
              "headers": [
                "Wave",
                "Use",
                "Why it is suitable"
              ],
              "rows": [
                [
                  "Radio waves",
                  "Broadcasting (radio and TV) and communications (walkie- talkies, Bluetooth, mobile signals)",
                  "Long wavelength: diffracts around obstacles, travels long distances; can be sent and detected by aerials"
                ],
                [
                  "Microwaves",
                  "Cooking (microwave ovens)",
                  "Water molecules in food absorb the waves, so the food heats up inside"
                ],
                [
                  "",
                  "Satellite transmissions (satellite TV, phones, sat nav)",
                  "Pass through the atmosphere without being absorbed, so signals reach satellites in space"
                ],
                [
                  "Infrared",
                  "Heaters (grills, toasters, radiant heaters)",
                  "Surfaces absorb infrared and heat up"
                ],
                [
                  "",
                  "Night vision equipment (thermal imaging cameras)",
                  "Warm objects emit infrared, which a special camera detects even in the dark"
                ],
                [
                  "Visible light",
                  "Optical fibres (internet, telephone, TV, endoscopes)",
                  "Light reflects inside the fibre (total internal reflection) and carries signals as pulses"
                ],
                [
                  "",
                  "Photography",
                  "Light forms an image on a camera sensor or film"
                ],
                [
                  "Ultraviolet",
                  "Fluorescent lamps",
                  "UV makes a phosphor coating glow, giving off visible light (also used to sterilise water, security marking)"
                ],
                [
                  "X-rays",
                  "Observing internal structure: medical imaging (bones), airport security, checking welds and cracks",
                  "X-rays pass through soft tissue but are absorbed by dense materials (bone, metal), forming a shadow image"
                ],
                [
                  "Gamma rays",
                  "Sterilising food and medical equipment; also treating cancer",
                  "Gamma rays kill bacteria and cells without heating; they do not make the object radioactive"
                ]
              ]
            }
          },
          {
            "block_type": "diagram",
            "page": 4,
            "content": {
              "imageUrl": "/diagrams/electromagnetic-spectrum/p4-fig2.png",
              "caption": "Figure 2: X-ray imaging, optical fibres and fluorescent lamps",
              "alt": "Figure 2: X-ray imaging, optical fibres and fluorescent lamps"
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 4,
            "content": {
              "items": [
                "Microwaves heat the inside of the food as water absorbs the waves; infrared heats mainly the surface.",
                "Optical fibres can carry more information and lose less signal than metal cables.",
                "X-rays show bones (dense) as white; the detector records where the X-rays pass through.",
                "Gamma rays are highly penetrating, so they can sterilise sealed packages of food and sealed medical equipment."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Worked example"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example (explain a use)",
              "body": "Explain why X-rays are used to look for a broken bone.\nBones are dense, so they absorb more X-rays than soft tissue. The X-rays that pass through the\nbody reach the detector; the bone appears white (fewer X-rays reach the detector) against the\ndarker soft tissue."
            }
          },
          {
            "block_type": "exam_tip",
            "page": 5,
            "content": {
              "title": "Exam tip",
              "text": "Link each use to a property: microwaves absorbed by water, X-rays absorbed by dense bone,\ninfrared emitted by warm objects, gamma rays kill bacteria. A use alone is not enough for a full\nexplanation."
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 2,
              "text": "5.13 Dangers of electromagnetic radiation"
            }
          },
          {
            "block_type": "table",
            "page": 5,
            "content": {
              "headers": [
                "Wave",
                "Harmful effect",
                "Protective measures"
              ],
              "rows": [
                [
                  "Microwaves",
                  "Internal heating of body tissue (water in cells absorbs the energy)",
                  "Microwave ovens have a metal mesh and door interlock (switch off when opened); do not use a damaged oven; limit exposure from transmitters"
                ],
                [
                  "Infrared",
                  "Skin burns (too much thermal energy absorbed)",
                  "Do not touch or get close to hot objects and heaters; wear protective clothing and gloves; use screens"
                ],
                [
                  "Ultraviolet",
                  "Damage to surface cells (sunburn, skin cancer, ageing) and eye damage (blindness)",
                  "Use sunscreen, cover up with clothing and a hat, wear UV-blocking sunglasses, limit time in the sun and avoid sunbeds"
                ],
                [
                  "X-rays",
                  "Ionising: can damage or kill cells and cause mutations and cancer",
                  "Wear lead aprons, stand behind lead screens, limit exposure time and dose, use X-rays only when needed, wear dosimeter badges"
                ],
                [
                  "Gamma rays",
                  "Ionising: cancer and mutation (DNA damage); kill cells",
                  "Thick lead or concrete shielding, keep distance, short exposure time, store sources in lead-lined containers"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 5,
            "content": {
              "items": [
                "Ionising radiation (X-rays and gamma rays) has enough energy to knock electrons off atoms, which can damage DNA.",
                "Damage to DNA can cause mutations that lead to cancer.",
                "The higher the frequency of the wave, the more energy and the more dangerous it is.",
                "Doses should be as small as possible and exposure time short. Workers who use radiation are monitored.",
                "Three simple protection ideas: reduce time, increase distance, use shielding (such as lead)."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Worked example"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example (explain a danger and protection)",
              "body": "Explain why a radiographer stands behind a lead screen.\nX-rays are ionising and can cause cancer and mutations. Lead absorbs the X-rays, so the\nradiographer is shielded, and exposure over many patients is reduced."
            }
          },
          {
            "block_type": "exam_tip",
            "page": 6,
            "content": {
              "title": "Exam tip",
              "text": "For each danger, give the effect on the body and a protective measure. For microwaves say\n\"heats the water in cells\", for infrared \"burns the skin\", for UV \"damages skin cells and the\neyes\", and for gamma \"cancer and mutations\"."
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 2,
              "text": "Formula summary and common exam mistakes"
            }
          },
          {
            "block_type": "table",
            "page": 6,
            "content": {
              "headers": [
                "Relationship",
                "Equation",
                "Units"
              ],
              "rows": [
                [
                  "Wave speed (EM wave in a vacuum)",
                  "v = f × λ (v = 3 × 10⁸ m/s)",
                  "m/s = Hz × m"
                ],
                [
                  "Wavelength",
                  "λ = 3 × 10⁸ ÷ f",
                  "m"
                ],
                [
                  "Frequency",
                  "f = 3 × 10⁸ ÷ λ",
                  "Hz"
                ],
                [
                  "Order (increasing frequency)",
                  "radio, microwave, infrared, visible, UV, X-ray, gamma",
                  "–"
                ],
                [
                  "Visible colours (decreasing wavelength)",
                  "red, orange, yellow, green, blue, indigo, violet",
                  "–"
                ]
              ]
            }
          },
          {
            "block_type": "table",
            "page": 6,
            "content": {
              "headers": [
                "Wave",
                "Use",
                "Danger"
              ],
              "rows": [
                [
                  "Radio",
                  "Broadcasting, communications",
                  "–"
                ],
                [
                  "Microwave",
                  "Cooking, satellites",
                  "Internal heating"
                ],
                [
                  "Infrared",
                  "Heaters, night vision",
                  "Skin burns"
                ],
                [
                  "Visible",
                  "Optical fibres, photography",
                  "–"
                ],
                [
                  "Ultraviolet",
                  "Fluorescent lamps",
                  "Skin and eye damage"
                ],
                [
                  "X-ray",
                  "Medical imaging, security",
                  "Cancer, mutation"
                ],
                [
                  "Gamma",
                  "Sterilising, cancer treatment",
                  "Cancer, mutation"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 3,
              "text": "Common exam mistakes"
            }
          },
          {
            "block_type": "common_mistakes",
            "page": 6,
            "content": {
              "title": "Common exam mistakes",
              "items": [
                "Writing the order the wrong way round (check increasing frequency or wavelength carefully).",
                "Saying EM waves need a medium, or that different EM waves have different speeds in a vacuum.",
                "Saying radio waves are the same as sound waves. Sound is longitudinal and needs a medium.",
                "Mixing up microwaves (heat food by absorption in water) and infrared (heats surfaces).",
                "Saying X-rays are only absorbed by metal; they are absorbed by dense bone too.",
                "Writing that gamma-ray sterilising makes the food radioactive. It does not.",
                "Giving a use without a reason (for example \"X-rays show bones\" without \"absorbed by dense bone\").",
                "Forgetting protection measures: lead shielding, distance, short time, sunscreen, UV sunglasses."
              ]
            }
          }
        ],
        "formulas": [
          {
            "title": "EM wave speed in vacuum",
            "equation_latex": "c = f \\times \\lambda = 3 \\times 10^8\\text{ m/s}",
            "equation_plain": "v = f × λ (v = 3 × 10⁸ m/s)",
            "units_note": "m/s",
            "source_page_number": 2
          }
        ],
        "numericals": [],
        "practicals": [],
        "flashcards": [
          {
            "front_text": "Which EM wave has the highest frequency and shortest wavelength?",
            "back_text": "Gamma rays."
          }
        ],
        "questions": [
          {
            "prompt": "Which EM radiation is used for satellite transmissions because it passes through the atmosphere without being absorbed?",
            "explanation": "Microwaves pass through the atmosphere to reach satellites.",
            "options": [
              {
                "label": "A",
                "text": "Infrared",
                "is_correct": false
              },
              {
                "label": "B",
                "text": "Microwaves",
                "is_correct": true
              },
              {
                "label": "C",
                "text": "Ultraviolet",
                "is_correct": false
              },
              {
                "label": "D",
                "text": "Gamma rays",
                "is_correct": false
              }
            ]
          }
        ]
      },
      {
        "topic_number": "Topic 12",
        "title": "Light",
        "slug": "light",
        "pdf_filename": "Topic 12 - Light.pdf",
        "page_count": 9,
        "estimated_read_minutes": 14,
        "overview": "Light waves (5.14), law of reflection (5.15–5.16), refraction practical (5.17), refractive index n = sin i / sin r (5.18–5.19), total internal reflection (5.20), and critical angle sin c = 1/n (5.21–5.22).",
        "subtopics": [
          {
            "spec_code": "5.14–5.16",
            "title": "Reflection and refraction ray diagrams",
            "slug": "reflection-refraction-rays"
          },
          {
            "spec_code": "5.18–5.19",
            "title": "Refractive index n = sin i ÷ sin r",
            "slug": "refractive-index"
          },
          {
            "spec_code": "5.20–5.22",
            "title": "Total internal reflection and critical angle",
            "slug": "total-internal-reflection"
          }
        ],
        "blocks": [
          {
            "block_type": "important_note",
            "page": 1,
            "content": {
              "title": "Contents",
              "items": [
                "Light waves (5.14)",
                "Law of reflection and ray diagrams (5.15, 5.16)",
                "Refraction and ray diagrams (5.14, 5.16)",
                "Practical: refraction of light (5.17)",
                "Refractive index: n = sin i ÷ sin r (5.18)",
                "Practical: refractive index of glass (5.19)",
                "Total internal reflection, optical fibres and prisms (5.20)",
                "Critical angle: sin c = 1 ÷ n (5.21, 5.22)",
                "Formula summary and common exam mistakes"
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "5.14 Light waves"
            }
          },
          {
            "block_type": "definition",
            "page": 2,
            "content": {
              "term": "Key idea",
              "text": "Light waves are transverse waves: the vibrations are at 90° to the direction in which the energy\ntravels.\nLight is part of the electromagnetic spectrum. It can be reflected and refracted."
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 2,
            "content": {
              "items": [
                "Light travels at 3 × 10⁸ m/s in a vacuum (slightly slower in air) and more slowly in glass (about 2 × 10⁸ m/s) and water.",
                "Light travels in straight lines, drawn as rays with an arrow to show the direction.",
                "Reflection: the light bounces off a surface. Refraction: the light changes direction when it passes from one material into another, because its speed changes.",
                "A normal is a line drawn at 90° to the surface. All angles are measured from the normal, not the surface."
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 2,
            "content": {
              "title": "Exam tip",
              "text": "Light is transverse. Describe its vibrations as \"at right angles to the direction of travel\". Never\nmeasure an angle from the surface of a mirror or block."
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "5.15, 5.16 Law of reflection and ray diagrams"
            }
          },
          {
            "block_type": "diagram",
            "page": 2,
            "content": {
              "imageUrl": "/diagrams/light/p2-fig1.png",
              "caption": "Figure 1: The law of reflection and the image in a plane mirror",
              "alt": "Figure 1: The law of reflection and the image in a plane mirror"
            }
          },
          {
            "block_type": "definition",
            "page": 2,
            "content": {
              "term": "Law of reflection",
              "text": "The angle of incidence (i) equals the angle of reflection (r).\ni = r (both angles are measured from the normal).\nThe incident ray, reflected ray and normal all lie in the same plane."
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 3,
              "text": "Drawing a reflection ray diagram"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 2,
            "content": {
              "items": [
                "Draw the mirror (or surface) and the normal at 90° as a dotted line.",
                "Draw the incident ray to the point on the mirror, with an arrow.",
                "Measure the angle i from the normal with a protractor.",
                "Draw the reflected ray at the same angle r = i on the other side of the normal, with an arrow.",
                "Label i and r."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 2,
            "content": {
              "items": [
                "A plane mirror forms an image that is virtual, the same size, as far behind the mirror as the object is in front, and laterally inverted.",
                "A smooth surface gives regular reflection. A rough surface scatters light (diffuse reflection) but the law still applies at each point."
              ]
            }
          },
          {
            "block_type": "list",
            "page": 3,
            "content": {
              "items": [
                "A virtual image cannot be shown on a screen: the rays only appear to come from it."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 1 (find r)",
              "body": "A ray hits a mirror at an angle of incidence of 35°.\nAngle of reflection = 35°. The angle between the incident and reflected rays is 2 × 35 = 70°."
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 2 (angle to the surface)",
              "body": "A ray makes an angle of 40° with the surface of a mirror.\nAngle to the normal: i = 90° − 40° = 50°, so r = 50°."
            }
          },
          {
            "block_type": "exam_tip",
            "page": 3,
            "content": {
              "title": "Exam tip",
              "text": "Always draw the normal first and measure from the normal. If a question gives the angle to the\nmirror, subtract it from 90° to get i."
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 2,
              "text": "Refraction and ray diagrams (5.14, 5.16)"
            }
          },
          {
            "block_type": "diagram",
            "page": 3,
            "content": {
              "imageUrl": "/diagrams/light/p3-fig2.png",
              "caption": "Figure 2: Refraction of light at an air–glass boundary",
              "alt": "Figure 2: Refraction of light at an air–glass boundary"
            }
          },
          {
            "block_type": "definition",
            "page": 3,
            "content": {
              "term": "Key idea",
              "text": "Refraction is the change in direction of a wave when it crosses a boundary between two\nmaterials, caused by a change in speed.\nEntering a denser material (slower): the ray bends towards the normal.\nEntering a less dense material (faster): the ray bends away from the normal."
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 3,
            "content": {
              "items": [
                "A ray along the normal (i = 0°) does not bend, although it still changes speed and wavelength.",
                "Frequency does not change. Speed and wavelength change together.",
                "The ray that leaves a parallel-sided block is parallel to the incident ray, but shifted sideways.",
                "At a boundary, some light is also reflected (a weak reflected ray).",
                "The ray in the denser medium is always closer to the normal."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 3,
              "text": "Drawing a refraction ray diagram"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 3,
            "content": {
              "items": [
                "Draw the boundary and the normal (dotted).",
                "Draw the incident ray with the correct angle i and an arrow.",
                "Draw the refracted ray bending towards the normal (into glass) or away (out of glass)."
              ]
            }
          },
          {
            "block_type": "ordered_list",
            "page": 4,
            "content": {
              "items": [
                "If the ray leaves the block, repeat at the second surface (the emergent ray is parallel to the incident ray in a rectangular block)."
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 4,
            "content": {
              "title": "Exam tip",
              "text": "Link the bending to the speed: \"light slows down in glass, so it bends towards the normal\".\nDo not say it bends because it is \"denser\" without mentioning speed."
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 2,
              "text": "5.17 Practical: refraction of light"
            }
          },
          {
            "block_type": "paragraph",
            "page": 4,
            "content": {
              "text": "Aim: to investigate refraction of light using rectangular blocks, semicircular blocks and triangular prisms."
            }
          },
          {
            "block_type": "diagram",
            "page": 4,
            "content": {
              "imageUrl": "/diagrams/light/p4-fig3.png",
              "caption": "Figure 3: Light through a rectangular block, a semicircular block and a prism",
              "alt": "Figure 3: Light through a rectangular block, a semicircular block and a prism"
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Method (rectangular block)"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 4,
            "content": {
              "items": [
                "Place the glass block on a sheet of paper and draw around it.",
                "Use a ray box with a single slit (or pins) to send a thin ray into the block at an angle.",
                "Mark the incident ray and the emergent ray with crosses (or use pins).",
                "Remove the block. Join the points and draw the normal and the ray inside the block.",
                "Measure i and r with a protractor.",
                "Repeat for several angles of incidence."
              ]
            }
          },
          {
            "block_type": "table",
            "page": 4,
            "content": {
              "headers": [
                "Block",
                "What to observe"
              ],
              "rows": [
                [
                  "Rectangular block",
                  "Ray bends towards the normal on entering and away on leaving. The emergent ray is parallel to the incident ray, with a sideways shift"
                ],
                [
                  "Semicircular block",
                  "Aim the ray at the centre of the flat side: it travels along a radius, so it enters the curved surface without bending. It bends away from the normal on leaving the flat side. Increase i to find the critical angle"
                ],
                [
                  "Triangular prism",
                  "The ray bends towards the base. White light splits into a spectrum (dispersion): red bends least, violet most"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Improving accuracy"
            }
          },
          {
            "block_type": "list",
            "page": 4,
            "content": {
              "items": [
                "Use a thin ray and a sharp pencil, and measure angles from the normal.",
                "Use many angles and repeat; use a protractor with 1° resolution.",
                "Read the protractor at eye level to avoid parallax.",
                "Keep the block still on the paper."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 2,
              "text": "5.18 Refractive index"
            }
          },
          {
            "block_type": "definition",
            "page": 5,
            "content": {
              "term": "Definition and equation",
              "text": "The refractive index (n) of a material tells you how much light is bent when it enters the\nmaterial.\nn = sin i ÷ sin r\nRearranged: sin i = n × sin r and sin r = sin i ÷ n\ni = angle in the air (less dense), r = angle in the material (more dense), both from the normal."
            }
          },
          {
            "block_type": "table",
            "page": 5,
            "content": {
              "headers": [
                "Material",
                "Refractive index n",
                "Light speed"
              ],
              "rows": [
                [
                  "air",
                  "1.00",
                  "about 3.0 × 10⁸ m/s"
                ],
                [
                  "water",
                  "1.33",
                  "about 2.25 × 10⁸ m/s"
                ],
                [
                  "glass",
                  "1.5",
                  "about 2.0 × 10⁸ m/s"
                ],
                [
                  "diamond",
                  "2.42",
                  "about 1.2 × 10⁸ m/s"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 5,
            "content": {
              "items": [
                "n has no unit and is always greater than 1 (air ≈ 1).",
                "A larger n means more bending and slower light in the material.",
                "Use your calculator in degrees. To find an angle use sin⁻¹.",
                "For light leaving the material into air, n = sin (angle in air) ÷ sin (angle in material)."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 1 (find n)",
              "body": "A ray in air hits glass at i = 45° and refracts at r = 28°.\nn = sin 45° ÷ sin 28° = 0.707 ÷ 0.469 = 1.5"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 2 (find r)",
              "body": "A ray enters glass (n = 1.5) at i = 60°.\nsin r = sin i ÷ n = 0.866 ÷ 1.5 = 0.577\nr = sin⁻¹ (0.577) = 35.3°"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 3 (find i)",
              "body": "Light refracts in water (n = 1.33) with r = 29°.\nsin i = n × sin r = 1.33 × 0.485 = 0.645\ni = sin⁻¹ (0.645) = 40°"
            }
          },
          {
            "block_type": "exam_tip",
            "page": 5,
            "content": {
              "title": "Exam tip",
              "text": "Check that your calculator is in degree mode. Put sin i on top and sin r underneath and give n\nto 2 or 3 significant figures with no unit."
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 2,
              "text": "5.19 Practical: refractive index of glass"
            }
          },
          {
            "block_type": "paragraph",
            "page": 5,
            "content": {
              "text": "Aim: to find the refractive index of glass using a rectangular glass block."
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Method"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 5,
            "content": {
              "items": [
                "Draw around the block on paper and use a ray box (or pins) as in 5.17."
              ]
            }
          },
          {
            "block_type": "ordered_list",
            "page": 6,
            "content": {
              "items": [
                "For angles of incidence of 10°, 20°, 30°, 40°, 50° and 60°, measure the angle of refraction r inside the glass.",
                "Calculate sin i and sin r for each reading.",
                "Plot a graph of sin i (y-axis) against sin r (x-axis).",
                "The gradient of the best-fit line through the origin is the refractive index n."
              ]
            }
          },
          {
            "block_type": "table",
            "page": 6,
            "content": {
              "headers": [
                "i (°)",
                "r (°)",
                "sin i",
                "sin r",
                "n = sin i ÷ sin r",
                ""
              ],
              "rows": [
                [
                  "10",
                  "6.5",
                  "0.17",
                  "0.11",
                  "1.53",
                  ""
                ],
                [
                  "20",
                  "13.0",
                  "0.34",
                  "0.22",
                  "1.52",
                  ""
                ],
                [
                  "30",
                  "19.5",
                  "0.50",
                  "0.33",
                  "1.50",
                  ""
                ],
                [
                  "40",
                  "25.5",
                  "0.64",
                  "0.43",
                  "1.49",
                  ""
                ],
                [
                  "50",
                  "30.5",
                  "0.77",
                  "0.51",
                  "1.51",
                  ""
                ],
                [
                  "60",
                  "35.5",
                  "0.87",
                  "0.58",
                  "1.49",
                  "mean n ≈ 1.51"
                ]
              ]
            }
          },
          {
            "block_type": "diagram",
            "page": 6,
            "content": {
              "imageUrl": "/diagrams/light/p6-fig4.png",
              "caption": "Figure 4: Graph of sin i against sin r (gradient = n)",
              "alt": "Figure 4: Graph of sin i against sin r (gradient = n)"
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 6,
            "content": {
              "items": [
                "A straight line through the origin shows that sin i ∝ sin r.",
                "Using the gradient is more accurate than a single reading because it averages the results.",
                "To reduce error: use a thin ray, a sharp pencil, measure carefully from the normal, and take repeat readings.",
                "The value for glass is about 1.5."
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 6,
            "content": {
              "title": "Exam tip",
              "text": "In a graph question, say: \"the gradient of the graph of sin i against sin r gives the refractive\nindex\" and show a triangle on the line."
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 2,
              "text": "5.20 Total internal reflection"
            }
          },
          {
            "block_type": "definition",
            "page": 6,
            "content": {
              "term": "Total internal reflection (TIR)",
              "text": "Total internal reflection happens when light inside a denser material (for example glass) hits\nthe boundary with a less dense material (for example air) at an angle greater than the critical\nangle.\nAll of the light is reflected back into the material (none escapes)."
            }
          },
          {
            "block_type": "diagram",
            "page": 7,
            "content": {
              "imageUrl": "/diagrams/light/p7-fig5.png",
              "caption": "Figure 5: Total internal reflection in an optical fibre and in prisms",
              "alt": "Figure 5: Total internal reflection in an optical fibre and in prisms"
            }
          },
          {
            "block_type": "heading",
            "page": 7,
            "content": {
              "level": 3,
              "text": "Conditions for total internal reflection"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 7,
            "content": {
              "items": [
                "The light travels from a more dense to a less dense material (glass to air).",
                "The angle of incidence is greater than the critical angle (see 5.21)."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 7,
            "content": {
              "level": 3,
              "text": "Optical fibres"
            }
          },
          {
            "block_type": "list",
            "page": 7,
            "content": {
              "items": [
                "An optical fibre is a thin strand of glass or plastic with a core of high refractive index and a cladding of lower refractive index.",
                "Light entering one end hits the core–cladding boundary at an angle greater than the critical angle, so it is totally internally reflected again and again along the fibre.",
                "Signals are sent as pulses of light (digital signals): telephone, internet and cable TV. Endoscopes use bundles of fibres to look inside the body.",
                "Advantages: carry more information, less signal loss over long distances, no electrical interference, thin and light, and hard to tap."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 7,
            "content": {
              "level": 3,
              "text": "Prisms"
            }
          },
          {
            "block_type": "list",
            "page": 7,
            "content": {
              "items": [
                "In a right-angled glass prism the light meets the long face at 45°, which is greater than the critical angle of glass (about 42°), so it is totally internally reflected.",
                "This turns the light through 90° (one reflection) or 180° (two reflections).",
                "Used in periscopes, binoculars, cameras and bicycle reflectors. A prism is better than a mirror because it reflects all the light and does not tarnish."
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 7,
            "content": {
              "title": "Exam tip",
              "text": "Always state both conditions: light going from a denser to a less dense medium, and i greater\nthan c. Write \"total\" reflection: no light is refracted out."
            }
          },
          {
            "block_type": "heading",
            "page": 7,
            "content": {
              "level": 2,
              "text": "5.21, 5.22 Critical angle"
            }
          },
          {
            "block_type": "diagram",
            "page": 7,
            "content": {
              "imageUrl": "/diagrams/light/p7-fig6.png",
              "caption": "Figure 6: Light passing from glass to air at three angles of incidence",
              "alt": "Figure 6: Light passing from glass to air at three angles of incidence"
            }
          },
          {
            "block_type": "definition",
            "page": 7,
            "content": {
              "term": "Definition and equation",
              "text": "The critical angle (c) is the angle of incidence in the denser material for which the angle of\nrefraction in the less dense material is 90°.\nsin c = 1 ÷ n\nRearranged: n = 1 ÷ sin c and c = sin⁻¹ (1 ÷ n)"
            }
          },
          {
            "block_type": "heading",
            "page": 8,
            "content": {
              "level": 3,
              "text": "What happens as the angle of incidence increases"
            }
          },
          {
            "block_type": "table",
            "page": 8,
            "content": {
              "headers": [
                "Angle of incidence i",
                "What happens"
              ],
              "rows": [
                [
                  "i less than c",
                  "Most of the light refracts out into the air (bends away from the normal); a little is reflected"
                ],
                [
                  "i = c",
                  "The refracted ray travels along the boundary (r = 90°)"
                ],
                [
                  "i greater than c",
                  "Total internal reflection: all the light is reflected inside"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 8,
            "content": {
              "level": 3,
              "text": "Why sin c = 1 ÷ n"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 8,
            "content": {
              "items": [
                "At the critical angle, light goes from glass (angle c) to air (angle 90°).",
                "Using n = sin (angle in air) ÷ sin (angle in glass), n = sin 90° ÷ sin c.",
                "Since sin 90° = 1, n = 1 ÷ sin c, so sin c = 1 ÷ n."
              ]
            }
          },
          {
            "block_type": "table",
            "page": 8,
            "content": {
              "headers": [
                "Material",
                "n",
                "Critical angle c"
              ],
              "rows": [
                [
                  "water",
                  "1.33",
                  "48.8°"
                ],
                [
                  "glass",
                  "1.5",
                  "41.8° (about 42°)"
                ],
                [
                  "diamond",
                  "2.42",
                  "24.4°"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 8,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 8,
            "content": {
              "items": [
                "A higher refractive index gives a smaller critical angle, so TIR is easier to achieve (diamond sparkles).",
                "TIR can happen only when light travels from a higher n to a lower n.",
                "Critical angle applies to glass to air, water to air and other dense to less dense boundaries."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 8,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 8,
            "content": {
              "title": "Example 1 (find c)",
              "body": "Find the critical angle for glass of refractive index 1.5.\nsin c = 1 ÷ 1.5 = 0.667\nc = sin⁻¹ (0.667) = 41.8°"
            }
          },
          {
            "block_type": "worked_example",
            "page": 8,
            "content": {
              "title": "Example 2 (find n)",
              "body": "The critical angle of a plastic is 42°. Find its refractive index.\nn = 1 ÷ sin 42° = 1 ÷ 0.669 = 1.49"
            }
          },
          {
            "block_type": "worked_example",
            "page": 8,
            "content": {
              "title": "Example 3 (will TIR occur?)",
              "body": "Light in glass (n = 1.5) hits the glass–air boundary at 50°.\nc = 41.8°. Since 50° is greater than 41.8°, the light is totally internally reflected."
            }
          },
          {
            "block_type": "worked_example",
            "page": 8,
            "content": {
              "title": "Example 4 (water)",
              "body": "Find the critical angle for water (n = 1.33).\nsin c = 1 ÷ 1.33 = 0.752; c = 48.8°"
            }
          },
          {
            "block_type": "exam_tip",
            "page": 8,
            "content": {
              "title": "Exam tip",
              "text": "Quote \"critical angle\" as an angle in the denser material. Remember that sin c = 1 ÷ n is used\nonly for light travelling from the material into air."
            }
          },
          {
            "block_type": "heading",
            "page": 9,
            "content": {
              "level": 2,
              "text": "Formula summary and common exam mistakes"
            }
          },
          {
            "block_type": "table",
            "page": 9,
            "content": {
              "headers": [
                "Relationship",
                "Equation",
                "Notes"
              ],
              "rows": [
                [
                  "Law of reflection",
                  "i = r",
                  "angles from the normal"
                ],
                [
                  "Refractive index",
                  "n = sin i ÷ sin r",
                  "no unit, n > 1"
                ],
                [
                  "Critical angle",
                  "sin c = 1 ÷ n",
                  "dense to less dense"
                ],
                [
                  "TIR condition",
                  "i > c",
                  "and dense to less dense"
                ],
                [
                  "Speed of light (vacuum)",
                  "3 × 10⁸ m/s",
                  "in glass about 2 × 10⁸ m/s"
                ],
                [
                  "Glass",
                  "n = 1.5, c ≈ 42°",
                  ""
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 9,
            "content": {
              "level": 3,
              "text": "Common exam mistakes"
            }
          },
          {
            "block_type": "common_mistakes",
            "page": 9,
            "content": {
              "title": "Common exam mistakes",
              "items": [
                "Measuring angles from the surface instead of the normal.",
                "Drawing the refracted ray bending the wrong way (towards the normal when entering glass).",
                "Writing n = sin r ÷ sin i (the wrong way round).",
                "Leaving the calculator in radian mode.",
                "Forgetting that TIR needs both a denser to less dense boundary and i > c.",
                "Using sin c = 1 ÷ n for light going into the glass from air.",
                "Forgetting arrows on rays, the normal, or labels i and r.",
                "Saying refraction changes the frequency; it changes the speed and wavelength."
              ]
            }
          }
        ],
        "formulas": [
          {
            "title": "Refractive index",
            "equation_latex": "n = \\frac{\\sin i}{\\sin r}",
            "equation_plain": "n = sin i ÷ sin r",
            "units_note": "no unit, n > 1",
            "source_page_number": 5
          },
          {
            "title": "Critical angle",
            "equation_latex": "\\sin c = \\frac{1}{n}",
            "equation_plain": "sin c = 1 ÷ n",
            "units_note": "degrees",
            "source_page_number": 7
          }
        ],
        "numericals": [
          {
            "title": "Critical angle of glass",
            "problem_statement": "Find the critical angle for glass of refractive index 1.5.",
            "formula_used": "sin c = 1 ÷ n",
            "solution_steps": [
              "sin c = 1 ÷ 1.5 = 0.667",
              "c = sin⁻¹(0.667) = 41.8°"
            ],
            "final_answer": "41.8°",
            "difficulty": "medium",
            "source_page_number": 8
          }
        ],
        "practicals": [],
        "flashcards": [
          {
            "front_text": "From where are angles of incidence and refraction always measured?",
            "back_text": "From the normal (a line at 90° to the surface)."
          }
        ],
        "questions": [
          {
            "prompt": "A ray makes an angle of 40° with the surface of a plane mirror. What is the angle of reflection?",
            "explanation": "Angle to normal i = 90° - 40° = 50°, so r = 50°.",
            "options": [
              {
                "label": "A",
                "text": "40°",
                "is_correct": false
              },
              {
                "label": "B",
                "text": "50°",
                "is_correct": true
              },
              {
                "label": "C",
                "text": "80°",
                "is_correct": false
              },
              {
                "label": "D",
                "text": "90°",
                "is_correct": false
              }
            ]
          }
        ]
      },
      {
        "topic_number": "Topic 13",
        "title": "Sound",
        "slug": "sound",
        "pdf_filename": "Topic 13 - Sound.pdf",
        "page_count": 8,
        "estimated_read_minutes": 12,
        "overview": "Sound waves (5.23), range of human hearing 20 Hz – 20 000 Hz (5.24P), speed of sound practical (5.25P), oscilloscope (5.26P–5.27P), pitch & loudness (5.28P–5.29P).",
        "subtopics": [
          {
            "spec_code": "5.23–5.24P",
            "title": "Sound waves and human hearing range",
            "slug": "sound-and-hearing"
          },
          {
            "spec_code": "5.25P",
            "title": "Practical: speed of sound in air",
            "slug": "practical-speed-of-sound"
          },
          {
            "spec_code": "5.26P–5.29P",
            "title": "Oscilloscope, pitch and loudness",
            "slug": "oscilloscope-pitch-loudness"
          }
        ],
        "blocks": [
          {
            "block_type": "important_note",
            "page": 1,
            "content": {
              "title": "Contents",
              "items": [
                "Sound waves (5.23)",
                "The range of human hearing (5.24P)",
                "Practical: the speed of sound in air (5.25P)",
                "Microphone and oscilloscope (5.26P)",
                "Practical: frequency of a sound wave (5.27P)",
                "Pitch and frequency (5.28P)",
                "Loudness and amplitude (5.29P)",
                "Formula summary and common exam mistakes"
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "5.23 Sound waves"
            }
          },
          {
            "block_type": "diagram",
            "page": 2,
            "content": {
              "imageUrl": "/diagrams/sound/p2-fig1.png",
              "caption": "Figure 1: A sound wave is a longitudinal wave of compressions and rarefactions",
              "alt": "Figure 1: A sound wave is a longitudinal wave of compressions and rarefactions"
            }
          },
          {
            "block_type": "definition",
            "page": 2,
            "content": {
              "term": "Key idea",
              "text": "Sound waves are longitudinal waves: the particles of the medium vibrate parallel to the\ndirection in which the wave travels.\nSound is produced by a vibrating source and is passed on by compressions (high pressure)\nand rarefactions (low pressure).\nSound waves can be reflected and refracted."
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 2,
            "content": {
              "items": [
                "Sound needs a medium (solid, liquid or gas). It cannot travel through a vacuum because there are no particles to pass on the vibrations.",
                "Sound transfers energy from the source, but the particles only vibrate about fixed positions.",
                "Speed of sound in air ≈ 330 m/s. Sound travels faster in liquids (water ≈ 1500 m/s) and fastest in solids (steel ≈ 5000 m/s) because the particles are closer together.",
                "Reflection: sound bounces off hard, smooth surfaces to give echoes. Soft surfaces absorb sound. The law of reflection applies (i = r).",
                "Refraction: sound changes direction when its speed changes (for example between warm and cool air, or air and water). The frequency stays the same; speed and wavelength change."
              ]
            }
          },
          {
            "block_type": "table",
            "page": 2,
            "content": {
              "headers": [
                "Medium",
                "Typical speed of sound",
                "Reason"
              ],
              "rows": [
                [
                  "air (gas)",
                  "330 m/s",
                  "particles far apart"
                ],
                [
                  "water (liquid)",
                  "1500 m/s",
                  "particles closer"
                ],
                [
                  "steel (solid)",
                  "5000 m/s",
                  "particles closest and strongly bonded"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 2,
            "content": {
              "title": "Example 1 (wavelength)",
              "body": "A note of frequency 440 Hz travels at 330 m/s in air.\nλ = v ÷ f = 330 ÷ 440 = 0.75 m"
            }
          },
          {
            "block_type": "worked_example",
            "page": 2,
            "content": {
              "title": "Example 2 (echo)",
              "body": "A shout returns as an echo after 1.2 s. The speed of sound is 330 m/s.\ndistance there and back = 330 × 1.2 = 396 m; distance to the wall = 396 ÷ 2 = 198 m"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 3 (thunder)",
              "body": "Thunder is heard 3.0 s after the lightning is seen. How far away is the storm? (Light arrives\ninstantly.)\nd = v × t = 330 × 3.0 = 990 m"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 4 (changing medium)",
              "body": "Sound of frequency 1000 Hz goes from air (330 m/s) into water (1500 m/s).\nThe frequency stays 1000 Hz. λ = 1500 ÷ 1000 = 1.5 m (it was 0.33 m in air)."
            }
          },
          {
            "block_type": "exam_tip",
            "page": 3,
            "content": {
              "title": "Exam tip",
              "text": "Describe sound as longitudinal with compressions and rarefactions. Say that it needs a\nmedium, so it cannot travel in a vacuum. When sound changes medium, the frequency is\nconstant."
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 2,
              "text": "5.24P The range of human hearing"
            }
          },
          {
            "block_type": "definition",
            "page": 3,
            "content": {
              "term": "Key fact",
              "text": "The frequency range for human hearing is 20 Hz to 20 000 Hz (20 kHz)."
            }
          },
          {
            "block_type": "table",
            "page": 3,
            "content": {
              "headers": [
                "Type of sound",
                "Frequency",
                "Examples"
              ],
              "rows": [
                [
                  "Infrasound",
                  "Below 20 Hz",
                  "Elephants, earthquakes, large engines"
                ],
                [
                  "Audible sound",
                  "20 Hz to 20 000 Hz",
                  "Speech, music, everyday noises"
                ],
                [
                  "Ultrasound",
                  "Above 20 000 Hz",
                  "Bats and dolphins; used in medical scans and cleaning"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 3,
            "content": {
              "items": [
                "The upper limit of hearing falls with age (older people hear fewer high-pitched sounds).",
                "At 330 m/s the wavelength of 20 Hz is 16.5 m; for 20 000 Hz it is 16.5 mm.",
                "Frequencies in the 20 Hz to 20 kHz range are called the audible range.",
                "Some animals hear outside this range: dogs hear higher, bats use ultrasound."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 3,
              "text": "Worked example"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example (wavelength at the limit of hearing)",
              "body": "Find the wavelength of a sound at 20 000 Hz in air (v = 330 m/s).\nλ = v ÷ f = 330 ÷ 20 000 = 0.0165 m (16.5 mm)"
            }
          },
          {
            "block_type": "exam_tip",
            "page": 3,
            "content": {
              "title": "Exam tip",
              "text": "Quote the range as 20 Hz to 20 000 Hz and use the correct unit: Hz. Ultrasound is above 20 kHz;\ninfrasound is below 20 Hz."
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 2,
              "text": "5.25P Practical: the speed of sound in air"
            }
          },
          {
            "block_type": "paragraph",
            "page": 4,
            "content": {
              "text": "Aim: to investigate the speed of sound in air using speed = distance ÷ time."
            }
          },
          {
            "block_type": "diagram",
            "page": 4,
            "content": {
              "imageUrl": "/diagrams/sound/p4-fig2.png",
              "caption": "Figure 2: Two methods for measuring the speed of sound in air",
              "alt": "Figure 2: Two methods for measuring the speed of sound in air"
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Method 1: echo method"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 4,
            "content": {
              "items": [
                "Stand 50 m or more from a large flat wall and measure the distance d with a tape.",
                "Clap sharply (or hit two blocks of wood) and use a stopwatch to time the interval t between the clap and its echo.",
                "To reduce error, time several echoes (clap again just as each echo is heard) and divide the total time by the number of echoes.",
                "Calculate speed = 2d ÷ t (the sound travels to the wall and back)."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Method 2: two microphones and a timer"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 4,
            "content": {
              "items": [
                "Place two microphones a measured distance d apart in a line with the sound source.",
                "Connect them to an electronic timer (or data logger): the first microphone starts the timer and the second stops it.",
                "Make a sharp sound (a clap) and read the time t. Repeat and average.",
                "Calculate speed = d ÷ t."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Improving accuracy"
            }
          },
          {
            "block_type": "list",
            "page": 4,
            "content": {
              "items": [
                "Use a longer distance so that human reaction time (about 0.2 s) is a smaller fraction of the total time.",
                "Use the electronic timer to remove reaction time error.",
                "Repeat and calculate a mean. Repeat in both directions to reduce the effect of wind.",
                "Use a sharp, short sound and measure the distance carefully."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 4,
            "content": {
              "title": "Example 1 (echo method)",
              "body": "The wall is 85 m away and the echo returns after 0.51 s.\nspeed = 2d ÷ t = 2 × 85 ÷ 0.51 = 333 m/s"
            }
          },
          {
            "block_type": "worked_example",
            "page": 4,
            "content": {
              "title": "Example 2 (two microphones)",
              "body": "Two microphones are 1.50 m apart. The timer reads 4.5 ms.\nt = 4.5 ms = 0.0045 s; speed = 1.50 ÷ 0.0045 = 333 m/s"
            }
          },
          {
            "block_type": "exam_tip",
            "page": 4,
            "content": {
              "title": "Exam tip",
              "text": "In the echo method, remember the factor of 2 (to the wall and back). Explain that a long\ndistance reduces the effect of reaction time."
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 2,
              "text": "5.26P Microphone and oscilloscope"
            }
          },
          {
            "block_type": "diagram",
            "page": 5,
            "content": {
              "imageUrl": "/diagrams/sound/p5-fig3.png",
              "caption": "Figure 3: A microphone and an oscilloscope display a sound wave",
              "alt": "Figure 3: A microphone and an oscilloscope display a sound wave"
            }
          },
          {
            "block_type": "definition",
            "page": 5,
            "content": {
              "term": "How they work",
              "text": "A microphone transfers the sound wave into an electrical signal (a changing potential\ndifference) with the same frequency.\nAn oscilloscope displays this signal as a trace of potential difference (y-axis) against time (x-\naxis)."
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 5,
            "content": {
              "items": [
                "The trace shows a wave shape: it is a graph, not a picture of the actual air particles.",
                "The height of the trace (the amplitude) shows the loudness.",
                "The time for one complete wave is the period T, read from the time base (for example ms per division).",
                "A pure note (such as from a tuning fork) gives a smooth sine wave.",
                "A louder sound gives a larger amplitude; a higher pitch gives more waves across the screen."
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 5,
            "content": {
              "title": "Exam tip",
              "text": "Say that the microphone converts sound to an electrical signal and the oscilloscope displays\nthe signal against time. The trace is not a picture of the sound wave in the air."
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 2,
              "text": "5.27P Practical: frequency of a sound wave using an"
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 2,
              "text": "oscilloscope"
            }
          },
          {
            "block_type": "paragraph",
            "page": 5,
            "content": {
              "text": "Aim: to find the frequency of a sound wave using a microphone and oscilloscope."
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Method"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 5,
            "content": {
              "items": [
                "Connect a microphone to the oscilloscope.",
                "Produce a steady note near the microphone (a tuning fork or a signal generator and loudspeaker).",
                "Adjust the time base so that 2 or 3 complete waves are clearly visible.",
                "Count the number of horizontal divisions for one complete wave.",
                "Calculate T = divisions × time base, then f = 1 ÷ T.",
                "Compare with the frequency marked on the tuning fork or signal generator."
              ]
            }
          },
          {
            "block_type": "definition",
            "page": 5,
            "content": {
              "term": "Equations",
              "text": "time period T = number of divisions × time base setting\nfrequency f = 1 ÷ T"
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 6,
            "content": {
              "items": [
                "The time base converts screen divisions into time.",
                "Reading several waves and dividing by the number of waves gives a more accurate period.",
                "Convert ms to s (÷ 1000) before finding f.",
                "A shorter period means a higher frequency."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example 1 (find frequency)",
              "body": "One complete wave covers 4 divisions. The time base is 0.5 ms per division.\nT = 4 × 0.5 ms = 2.0 ms = 0.002 s\nf = 1 ÷ T = 1 ÷ 0.002 = 500 Hz"
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example 2 (several waves)",
              "body": "Three complete waves cover 6 divisions at 1 ms per division.\nT for one wave = 6 × 1 ÷ 3 = 2 ms = 0.002 s; f = 500 Hz"
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example 3 (find the time base)",
              "body": "A 250 Hz note has period T = 1 ÷ 250 = 0.004 s = 4 ms. The wave covers 4 divisions.\ntime base = 4 ms ÷ 4 = 1 ms per division"
            }
          },
          {
            "block_type": "exam_tip",
            "page": 6,
            "content": {
              "title": "Exam tip",
              "text": "Always convert the time base to seconds (ms ÷ 1000) before using f = 1 ÷ T, and give the answer\nin Hz."
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 2,
              "text": "5.28P, 5.29P Pitch and loudness"
            }
          },
          {
            "block_type": "diagram",
            "page": 6,
            "content": {
              "imageUrl": "/diagrams/sound/p6-fig4.png",
              "caption": "Figure 4: Oscilloscope traces for loudness and pitch",
              "alt": "Figure 4: Oscilloscope traces for loudness and pitch"
            }
          },
          {
            "block_type": "table",
            "page": 6,
            "content": {
              "headers": [
                "",
                "Pitch",
                "Loudness"
              ],
              "rows": [
                [
                  "Depends on",
                  "The frequency of vibration of the source",
                  "The amplitude of vibration of the source"
                ],
                [
                  "Greater value gives",
                  "Higher frequency → higher pitch (a higher note)",
                  "Greater amplitude → louder sound (more energy)"
                ],
                [
                  "On the oscilloscope",
                  "More waves across the screen (shorter period)",
                  "Taller trace (greater height)"
                ],
                [
                  "Unit",
                  "hertz (Hz)",
                  "measured in decibels (dB) (not needed for the course)"
                ],
                [
                  "Not changed by",
                  "Amplitude",
                  "Frequency"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 7,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 7,
            "content": {
              "items": [
                "A high-pitched sound has a high frequency; a low-pitched sound has a low frequency.",
                "A louder sound has a larger amplitude; frequency and pitch stay the same.",
                "Musical instruments: shorter, tighter or thinner strings give a higher frequency and higher pitch.",
                "A tuning fork hit harder vibrates with a bigger amplitude (louder) but the same frequency (same pitch)."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 7,
            "content": {
              "level": 3,
              "text": "Worked example"
            }
          },
          {
            "block_type": "worked_example",
            "page": 7,
            "content": {
              "title": "Example (compare two sounds)",
              "body": "Sound A has frequency 200 Hz and sound B has 800 Hz, both with the same amplitude.\nB has the higher pitch, and the same loudness. On the oscilloscope B shows four times as\nmany waves across the screen."
            }
          },
          {
            "block_type": "exam_tip",
            "page": 7,
            "content": {
              "title": "Exam tip",
              "text": "Do not mix up the two: pitch ↔ frequency, loudness ↔ amplitude. For a louder note, say the\namplitude increases; for a higher note, say the frequency increases."
            }
          },
          {
            "block_type": "heading",
            "page": 8,
            "content": {
              "level": 2,
              "text": "Formula summary and common exam mistakes"
            }
          },
          {
            "block_type": "table",
            "page": 8,
            "content": {
              "headers": [
                "Relationship",
                "Equation",
                "Units"
              ],
              "rows": [
                [
                  "Wave speed",
                  "v = f × λ",
                  "m/s = Hz × m"
                ],
                [
                  "Speed = distance ÷ time",
                  "v = d ÷ t",
                  "m/s"
                ],
                [
                  "Echo",
                  "v = 2d ÷ t",
                  "m/s"
                ],
                [
                  "Frequency and period",
                  "f = 1 ÷ T",
                  "Hz = 1 ÷ s"
                ],
                [
                  "Oscilloscope period",
                  "T = divisions × time base",
                  "s"
                ],
                [
                  "Range of hearing",
                  "20 Hz to 20 000 Hz",
                  "Hz"
                ],
                [
                  "Speed of sound in air",
                  "≈ 330 m/s",
                  "m/s"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 8,
            "content": {
              "level": 3,
              "text": "Common exam mistakes"
            }
          },
          {
            "block_type": "common_mistakes",
            "page": 8,
            "content": {
              "title": "Common exam mistakes",
              "items": [
                "Saying that sound is a transverse wave, or that it can travel through a vacuum.",
                "Forgetting the factor of 2 in echo questions.",
                "Confusing pitch (frequency) with loudness (amplitude).",
                "Not converting ms to s or kHz to Hz in oscilloscope questions.",
                "Reading the period from the vertical axis instead of the horizontal (time) axis.",
                "Saying the oscilloscope trace is a picture of the sound waves in the air.",
                "Saying the frequency changes when sound enters water; speed and wavelength change, frequency does not.",
                "Writing the hearing range wrongly (20 Hz to 20 000 Hz)."
              ]
            }
          }
        ],
        "formulas": [
          {
            "title": "Oscilloscope period",
            "equation_latex": "T = \\text{divisions} \\times \\text{time base}",
            "equation_plain": "T = divisions × time base",
            "units_note": "s (convert ms ÷ 1000)",
            "source_page_number": 5
          }
        ],
        "numericals": [],
        "practicals": [],
        "flashcards": [
          {
            "front_text": "What is the range of human hearing?",
            "back_text": "20 Hz to 20 000 Hz (20 kHz)."
          }
        ],
        "questions": [
          {
            "prompt": "One complete wave covers 4 horizontal divisions on an oscilloscope with time base 0.5 ms/div. What is the frequency?",
            "explanation": "T = 4 × 0.5 ms = 2.0 ms = 0.002 s. f = 1 ÷ 0.002 = 500 Hz.",
            "options": [
              {
                "label": "A",
                "text": "250 Hz",
                "is_correct": false
              },
              {
                "label": "B",
                "text": "500 Hz",
                "is_correct": true
              },
              {
                "label": "C",
                "text": "2000 Hz",
                "is_correct": false
              },
              {
                "label": "D",
                "text": "125 Hz",
                "is_correct": false
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "chapter_number": 4,
    "title": "Energy Resources and Energy Transfers",
    "slug": "energy-resources-and-transfers",
    "summary": "Energy stores and transfers, efficiency, Sankey diagrams, conduction, convection, radiation, work done, GPE, KE, power, and electricity generation.",
    "topics": [
      {
        "topic_number": "Topic 14",
        "title": "Energy Transfers and Efficiency",
        "slug": "energy-transfers-and-efficiency",
        "pdf_filename": "Topic 14 - Energy Transfers and Efficiency.pdf",
        "page_count": 8,
        "estimated_read_minutes": 12,
        "overview": "Units (3.1), 8 energy stores & 4 transfers (3.2), conservation of energy (3.3), efficiency (3.4), and Sankey diagrams (3.5).",
        "subtopics": [
          {
            "spec_code": "3.1–3.3",
            "title": "Energy stores, transfers and conservation",
            "slug": "energy-stores-transfers"
          },
          {
            "spec_code": "3.4–3.5",
            "title": "Efficiency and Sankey diagrams",
            "slug": "efficiency-sankey"
          }
        ],
        "blocks": [
          {
            "block_type": "important_note",
            "page": 1,
            "content": {
              "title": "Contents",
              "items": [
                "Units (3.1)",
                "Energy stores and energy transfers (3.2)",
                "Conservation of energy (3.3)",
                "Efficiency (3.4)",
                "Everyday devices and Sankey diagrams (3.5)",
                "Formula summary and common exam mistakes"
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "3.1 Units"
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "Use the correct unit and symbol for each quantity."
            }
          },
          {
            "block_type": "table",
            "page": 2,
            "content": {
              "headers": [
                "Quantity",
                "Unit",
                "Symbol",
                "Link"
              ],
              "rows": [
                [
                  "mass",
                  "kilogram",
                  "kg",
                  ""
                ],
                [
                  "energy (work done)",
                  "joule",
                  "J",
                  "1 J = 1 N m"
                ],
                [
                  "distance, length",
                  "metre",
                  "m",
                  ""
                ],
                [
                  "speed, velocity",
                  "metre per second",
                  "m/s",
                  ""
                ],
                [
                  "acceleration",
                  "metre per second squared",
                  "m/s²",
                  ""
                ],
                [
                  "force",
                  "newton",
                  "N",
                  "kg m/s²"
                ],
                [
                  "time",
                  "second",
                  "s",
                  ""
                ],
                [
                  "power",
                  "watt",
                  "W",
                  "1 W = 1 J/s"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 2,
            "content": {
              "items": [
                "Convert before calculating: g ÷ 1000 = kg, km × 1000 = m, km/h ÷ 3.6 = m/s, kJ × 1000 = J, minutes × 60 = s.",
                "Efficiency is a percentage and has no unit.",
                "Always write the unit at the end of a numerical answer."
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 2,
            "content": {
              "title": "Exam tip",
              "text": "Joules (J) measure energy. Watts (W) measure power (energy per second). Do not mix them up."
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "3.2 Energy stores and energy transfers"
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "Energy is stored in different ways (energy stores) and is transferred from one store to another (energy transfers)."
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 3,
              "text": "Energy stores"
            }
          },
          {
            "block_type": "table",
            "page": 2,
            "content": {
              "headers": [
                "Store",
                "Examples"
              ],
              "rows": [
                [
                  "Chemical",
                  "Fuel, food, batteries (before they are used)"
                ],
                [
                  "Kinetic",
                  "Any moving object"
                ],
                [
                  "Gravitational",
                  "An object raised above the ground"
                ],
                [
                  "Elastic",
                  "A stretched or compressed spring, elastic band or bow"
                ],
                [
                  "Thermal",
                  "Hot objects (the energy of the particles)"
                ],
                [
                  "Magnetic",
                  "Magnets, electromagnets and magnetic materials in a field"
                ],
                [
                  "Electrostatic",
                  "Separated or nearby electric charges"
                ],
                [
                  "Nuclear",
                  "Inside the nuclei of atoms (fission and fusion)"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 3,
              "text": "Energy transfers"
            }
          },
          {
            "block_type": "table",
            "page": 3,
            "content": {
              "headers": [
                "Transfer",
                "What it means"
              ],
              "rows": [
                [
                  "Mechanically",
                  "A force moves an object (work is done)"
                ],
                [
                  "Electrically",
                  "A current transfers energy through a circuit"
                ],
                [
                  "By heating",
                  "Energy moves from a hotter to a colder place (conduction, convection)"
                ],
                [
                  "By radiation",
                  "Energy is carried by waves: light and sound"
                ]
              ]
            }
          },
          {
            "block_type": "diagram",
            "page": 3,
            "content": {
              "imageUrl": "/diagrams/energy-transfers-and-efficiency/p3-fig1.png",
              "caption": "Figure 1: Energy transfers in a thrown ball and an electric kettle",
              "alt": "Figure 1: Energy transfers in a thrown ball and an electric kettle"
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 3,
            "content": {
              "items": [
                "Energy is not \"used up\". It is transferred from one store to another.",
                "Describe a transfer as \"store → store by (transfer)\", for example chemical → kinetic by mechanically.",
                "Useful energy stays in the object we want to change, for example thermal energy in the water."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 1 (falling object)",
              "body": "Gravitational energy store → kinetic energy store mechanically. On impact, kinetic → thermal\nand sound (by heating and sound waves)."
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 2 (battery torch)",
              "body": "Chemical energy store (battery) → electrically → light (radiation) and thermal (by heating)."
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 3 (power station)",
              "body": "Nuclear or chemical store → thermal → kinetic (turbine) → electrical."
            }
          },
          {
            "block_type": "exam_tip",
            "page": 3,
            "content": {
              "title": "Exam tip",
              "text": "Name both the energy stores and the way the energy is transferred. \"Energy is changed into\nheat\" does not get the mark; write \"transferred to the thermal energy store of the\nsurroundings\"."
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 2,
              "text": "3.3 Conservation of energy"
            }
          },
          {
            "block_type": "definition",
            "page": 3,
            "content": {
              "term": "Principle of conservation of energy",
              "text": "Energy cannot be created or destroyed. It can only be transferred from one store to another.\ntotal energy input = useful energy output + wasted energy output"
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 4,
            "content": {
              "items": [
                "The total energy before a change is equal to the total energy after it.",
                "Useful energy is the energy transferred in the way we want.",
                "Wasted energy is transferred in ways we do not want, usually as thermal energy to the surroundings.",
                "Wasted energy is dissipated (spreads out) and becomes less useful."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 4,
            "content": {
              "title": "Example 1 (find wasted energy)",
              "body": "A motor takes in 500 J of electrical energy and gives out 350 J of kinetic energy.\nwasted = 500 − 350 = 150 J"
            }
          },
          {
            "block_type": "worked_example",
            "page": 4,
            "content": {
              "title": "Example 2 (swinging pendulum)",
              "body": "At the top: all gravitational. At the bottom: all kinetic. Gravitational + kinetic stay constant, except\nfor small losses to thermal (air resistance and friction), so the pendulum slowly stops."
            }
          },
          {
            "block_type": "exam_tip",
            "page": 4,
            "content": {
              "title": "Exam tip",
              "text": "When asked \"where did the energy go?\", say it was transferred to the thermal store of the\nsurroundings. Do not say it was \"lost\" or \"used up\"."
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 2,
              "text": "3.4 Efficiency"
            }
          },
          {
            "block_type": "definition",
            "page": 4,
            "content": {
              "term": "Equation",
              "text": "efficiency = (useful energy output ÷ total energy output) × 100%\nThe total energy output equals the total energy input, by conservation of energy.\nRearranged: useful output = efficiency × total ÷ 100\ntotal = useful output ÷ efficiency × 100"
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 4,
            "content": {
              "items": [
                "Efficiency can never be more than 100%, because useful output is always less than total.",
                "Use power in the same way: efficiency = useful power output ÷ total power input × 100%.",
                "If you do not multiply by 100, efficiency is a decimal between 0 and 1.",
                "To improve efficiency: lubricate moving parts (less friction), add thermal insulation, use LED lamps, make shapes more streamlined."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 4,
            "content": {
              "title": "Example 1 (find efficiency)",
              "body": "A lamp transfers 100 J and gives out 20 J of light.\nefficiency = 20 ÷ 100 × 100 = 20%"
            }
          },
          {
            "block_type": "worked_example",
            "page": 4,
            "content": {
              "title": "Example 2 (find efficiency)",
              "body": "A motor gives out 60 J of useful energy for 80 J supplied.\nefficiency = 60 ÷ 80 × 100 = 75%"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 3 (find useful output)",
              "body": "A heater is 40% efficient and takes in 500 J.\nuseful = 40 ÷ 100 × 500 = 200 J"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 4 (find total energy)",
              "body": "A machine gives 150 J of useful energy and is 30% efficient.\ntotal = 150 ÷ 30 × 100 = 500 J"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 5 (power)",
              "body": "A 2000 W kettle transfers 1700 W to the water.\nefficiency = 1700 ÷ 2000 × 100 = 85%"
            }
          },
          {
            "block_type": "exam_tip",
            "page": 5,
            "content": {
              "title": "Exam tip",
              "text": "Check that useful ≤ total. An efficiency above 100% means the numbers are the wrong way\nround. Show the equation, substitution and a % sign in the answer."
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 2,
              "text": "3.5 Everyday devices and Sankey diagrams"
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Energy transfers in devices"
            }
          },
          {
            "block_type": "table",
            "page": 5,
            "content": {
              "headers": [
                "Device",
                "Input",
                "Useful output",
                "Wasted output"
              ],
              "rows": [
                [
                  "Filament lamp",
                  "electrical",
                  "light",
                  "thermal"
                ],
                [
                  "LED lamp",
                  "electrical",
                  "light",
                  "a little thermal"
                ],
                [
                  "Electric kettle",
                  "electrical",
                  "thermal (water)",
                  "sound, thermal to surroundings"
                ],
                [
                  "Electric motor",
                  "electrical",
                  "kinetic",
                  "thermal, sound"
                ],
                [
                  "Hairdryer",
                  "electrical",
                  "thermal and kinetic (air)",
                  "sound"
                ],
                [
                  "Loudspeaker",
                  "electrical",
                  "sound",
                  "thermal"
                ],
                [
                  "Petrol engine",
                  "chemical",
                  "kinetic",
                  "thermal, sound"
                ],
                [
                  "Solar cell",
                  "light (radiation)",
                  "electrical",
                  "thermal"
                ],
                [
                  "Wind turbine and generator",
                  "kinetic",
                  "electrical",
                  "thermal, sound"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 3,
              "text": "Sankey diagrams"
            }
          },
          {
            "block_type": "diagram",
            "page": 6,
            "content": {
              "imageUrl": "/diagrams/energy-transfers-and-efficiency/p6-fig2.png",
              "caption": "Figure 2: Reading a Sankey diagram (filament lamp)",
              "alt": "Figure 2: Reading a Sankey diagram (filament lamp)"
            }
          },
          {
            "block_type": "list",
            "page": 6,
            "content": {
              "items": [
                "The width of each arrow is proportional to the amount of energy (use a scale, for example 1 square = 15 J).",
                "The input arrow is on the left; the useful output continues straight on.",
                "Wasted energy branches off, usually downwards.",
                "The widths of the output arrows add up to the input arrow (conservation of energy).",
                "Label each arrow with its energy value and type."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example 1 (read a Sankey diagram)",
              "body": "Filament lamp (Figure 2): input 60 J, useful light 15 J, wasted heat 45 J.\nCheck: 15 + 45 = 60 J ✓\nefficiency = 15 ÷ 60 × 100 = 25%"
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example 2 (read a Sankey diagram)",
              "body": "Electric motor (Figure 3): input 50 J, kinetic 30 J, thermal 15 J, sound 5 J.\nCheck: 30 + 15 + 5 = 50 J ✓\nefficiency = 30 ÷ 50 × 100 = 60%"
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example 3 (draw a Sankey diagram)",
              "body": "A device takes in 200 J, and gives out 150 J useful energy and 50 J wasted as thermal energy.\nScale: 1 mm = 5 J. Input arrow 40 mm wide; useful arrow 30 mm wide; wasted arrow 10 mm wide."
            }
          },
          {
            "block_type": "diagram",
            "page": 7,
            "content": {
              "imageUrl": "/diagrams/energy-transfers-and-efficiency/p7-fig3.png",
              "caption": "Figure 3: Sankey diagrams for everyday devices (efficiencies: motor 60%, kettle 90%, petrol engine 25%, solar",
              "alt": "Figure 3: Sankey diagrams for everyday devices (efficiencies: motor 60%, kettle 90%, petrol engine 25%, solar"
            }
          },
          {
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "cell 20%)"
            }
          },
          {
            "block_type": "exam_tip",
            "page": 7,
            "content": {
              "title": "Exam tip",
              "text": "When explaining energy transfers, use the efficiency relationship: say how much is useful and\nhow much is wasted, then calculate the %. Check that arrow widths add up."
            }
          },
          {
            "block_type": "heading",
            "page": 8,
            "content": {
              "level": 2,
              "text": "Formula summary and common exam mistakes"
            }
          },
          {
            "block_type": "table",
            "page": 8,
            "content": {
              "headers": [
                "Relationship",
                "Equation"
              ],
              "rows": [
                [
                  "Conservation of energy",
                  "total input = useful output + wasted output"
                ],
                [
                  "Wasted energy",
                  "wasted = total input − useful output"
                ],
                [
                  "Efficiency",
                  "(useful energy output ÷ total energy output) × 100%"
                ],
                [
                  "Efficiency (power)",
                  "(useful power output ÷ total power input) × 100%"
                ],
                [
                  "Energy stores",
                  "chemical, kinetic, gravitational, elastic, thermal, magnetic, electrostatic, nuclear"
                ],
                [
                  "Energy transfers",
                  "mechanically, electrically, by heating, by radiation (light and sound)"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 8,
            "content": {
              "level": 3,
              "text": "Common exam mistakes"
            }
          },
          {
            "block_type": "common_mistakes",
            "page": 8,
            "content": {
              "title": "Common exam mistakes",
              "items": [
                "Saying energy is \"used up\", \"lost\" or \"made\". It is transferred or dissipated.",
                "Saying energy is \"changed into heat\". Say thermal energy store of the surroundings.",
                "Writing an efficiency above 100%, or using useful ÷ wasted.",
                "Forgetting × 100% (or giving a unit with efficiency).",
                "Confusing joules (energy) and watts (power).",
                "Drawing a Sankey diagram where arrow widths do not add up to the input.",
                "Forgetting to convert g to kg, km/h to m/s or kJ to J.",
                "Naming only the stores or only the transfers. Give both."
              ]
            }
          }
        ],
        "formulas": [
          {
            "title": "Efficiency",
            "equation_latex": "\\text{efficiency} = \\frac{\\text{useful}}{\\text{total}} \\times 100\\%",
            "equation_plain": "efficiency = (useful ÷ total) × 100%",
            "units_note": "percentage (no unit)",
            "source_page_number": 4
          }
        ],
        "numericals": [],
        "practicals": [],
        "flashcards": [
          {
            "front_text": "What does arrow width represent in a Sankey diagram?",
            "back_text": "The amount of energy; output arrow widths must add up to the input arrow width."
          }
        ],
        "questions": [
          {
            "prompt": "A 2000 W kettle transfers 1700 W to the water. What is its efficiency?",
            "explanation": "1700 ÷ 2000 × 100 = 85%.",
            "options": [
              {
                "label": "A",
                "text": "75%",
                "is_correct": false
              },
              {
                "label": "B",
                "text": "85%",
                "is_correct": true
              },
              {
                "label": "C",
                "text": "90%",
                "is_correct": false
              },
              {
                "label": "D",
                "text": "15%",
                "is_correct": false
              }
            ]
          }
        ]
      },
      {
        "topic_number": "Topic 15",
        "title": "Thermal Energy Transfer",
        "slug": "thermal-energy-transfer",
        "pdf_filename": "Topic 15 - Thermal Energy Transfer.pdf",
        "page_count": 7,
        "estimated_read_minutes": 12,
        "overview": "Conduction, convection and radiation (3.6), convection in everyday phenomena (3.7), emission and absorption (3.8), practicals (3.9), and insulation (3.10).",
        "subtopics": [
          {
            "spec_code": "3.6–3.7",
            "title": "Conduction, convection and radiation",
            "slug": "conduction-convection-radiation"
          },
          {
            "spec_code": "3.8–3.10",
            "title": "Emission, absorption and reducing unwanted transfer",
            "slug": "radiation-and-insulation"
          }
        ],
        "blocks": [
          {
            "block_type": "important_note",
            "page": 1,
            "content": {
              "title": "Contents",
              "items": [
                "Conduction, convection and radiation (3.6)",
                "Convection in everyday phenomena (3.7)",
                "Emission and absorption of radiation (3.8)",
                "Practical: investigating thermal energy transfer (3.9)",
                "Reducing unwanted energy transfer (3.10)",
                "Key facts summary and common exam mistakes"
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "3.6 Conduction, convection and radiation"
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "Thermal energy always transfers from a hotter place to a cooler place, in three ways."
            }
          },
          {
            "block_type": "diagram",
            "page": 2,
            "content": {
              "imageUrl": "/diagrams/thermal-energy-transfer/p2-fig1.png",
              "caption": "Figure 1: The three methods of thermal energy transfer",
              "alt": "Figure 1: The three methods of thermal energy transfer"
            }
          },
          {
            "block_type": "definition",
            "page": 2,
            "content": {
              "term": "Key terms",
              "text": "Conduction: transfer of thermal energy through a solid (or between touching objects) by\nvibrating particles passing on energy to their neighbours.\nConvection: transfer of thermal energy in a liquid or gas by the movement of the fluid itself, as\nhot, less dense fluid rises and cooler, denser fluid sinks.\nRadiation: transfer of thermal energy by infrared waves (electromagnetic radiation). No particles\nare needed, so it works through a vacuum."
            }
          },
          {
            "block_type": "table",
            "page": 2,
            "content": {
              "headers": [
                "Method",
                "Where it happens",
                "Particles move around?",
                "Needs a medium?"
              ],
              "rows": [
                [
                  "Conduction",
                  "Mainly solids (metals best)",
                  "No, they vibrate in place (free electrons move in metals)",
                  "Yes"
                ],
                [
                  "Convection",
                  "Liquids and gases",
                  "Yes, the fluid flows",
                  "Yes"
                ],
                [
                  "Radiation",
                  "Everywhere, including a vacuum",
                  "No",
                  "No"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 3,
              "text": "Conduction: explanation in steps"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 2,
            "content": {
              "items": [
                "The hot end of the object gains energy, so its particles vibrate more.",
                "These particles collide with neighbouring particles and pass on energy.",
                "The energy is passed along the object from the hot end to the cold end."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 2,
            "content": {
              "items": [
                "Metals are good conductors because they have free (delocalised) electrons. These gain energy, move quickly through the metal and collide with ions, passing energy on much faster.",
                "Non-metals (wood, plastic, glass) are poor conductors (insulators).",
                "Liquids and gases are poor conductors because their particles are far apart. Trapped air is a very good insulator.",
                "Convection cannot happen in solids (particles cannot flow) or a vacuum.",
                "In convection, hot fluid expands, so it becomes less dense and rises. Cooler fluid is denser and sinks to take its place, making a convection current.",
                "All objects emit infrared radiation. The hotter the object, the more it emits."
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 2,
            "content": {
              "title": "Exam tip",
              "text": "Never write \"heat rises\". Write: \"The hot fluid is less dense, so it rises.\" For conduction in\nmetals, mention free electrons as well as vibrating particles."
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 2,
              "text": "3.7 Convection in everyday phenomena"
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 3,
              "text": "Explaining convection (use these steps)"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 3,
            "content": {
              "items": [
                "The fluid is heated and its particles move faster and spread out.",
                "The fluid expands, so its density decreases.",
                "The warmer, less dense fluid rises.",
                "Cooler, denser fluid sinks to replace it, creating a convection current."
              ]
            }
          },
          {
            "block_type": "table",
            "page": 3,
            "content": {
              "headers": [
                "Example",
                "How convection explains it"
              ],
              "rows": [
                [
                  "Room heated by a radiator",
                  "Air next to the radiator warms, rises, spreads across the ceiling, cools and sinks on the far side, so the room warms"
                ],
                [
                  "Boiling water in a kettle or pan",
                  "The heater is at the bottom: hot water rises and cooler water sinks, so all the water heats"
                ],
                [
                  "Hot-water tank",
                  "The immersion heater is placed low down so that the whole tank heats by convection. Hot water is taken from the top"
                ],
                [
                  "Sea breeze (day)",
                  "Land heats faster than the sea. Air over land warms and rises; cooler air from the sea moves in as a breeze"
                ],
                [
                  "Land breeze (night)",
                  "Land cools faster, so the sea is warmer. Air over the sea rises and cool air flows out from the land"
                ],
                [
                  "Freezer or fridge cooling unit at the top",
                  "Air near the cooling unit cools, becomes denser and sinks, while warmer air rises past the food"
                ],
                [
                  "Air conditioner high on a wall",
                  "Cool air from the unit is denser and sinks, cooling the room"
                ],
                [
                  "Hot air balloon, glider thermals",
                  "Warm air is less dense than the surrounding air, so it rises and carries the balloon or glider upwards"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 3,
              "text": "Worked example"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example (sea breeze)",
              "body": "Explain why a sea breeze blows during the day.\nThe land heats up faster than the sea. The air above the land is heated, expands and becomes\nless dense, so it rises. Cooler, denser air from over the sea moves in to take its place. This is\nthe sea breeze."
            }
          },
          {
            "block_type": "exam_tip",
            "page": 3,
            "content": {
              "title": "Exam tip",
              "text": "Always use the words less dense (hot fluid rises) and more dense (cool fluid sinks). \"Hot air is\nlighter\" is not accepted."
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 2,
              "text": "3.8 Emission and absorption of radiation"
            }
          },
          {
            "block_type": "definition",
            "page": 4,
            "content": {
              "term": "Key ideas",
              "text": "All objects emit (give out) and absorb (take in) infrared radiation.\nThe hotter an object, the more radiation it emits each second.\nDull black surfaces are the best emitters and absorbers. Shiny, silver surfaces are the worst\n(they reflect radiation)."
            }
          },
          {
            "block_type": "table",
            "page": 4,
            "content": {
              "headers": [
                "Surface",
                "Absorbs radiation",
                "Emits radiation",
                "Reflects radiation"
              ],
              "rows": [
                [
                  "Matt black",
                  "Best",
                  "Best",
                  "Worst"
                ],
                [
                  "Matt white",
                  "Poor",
                  "Poor",
                  "Good"
                ],
                [
                  "Shiny silver",
                  "Worst",
                  "Worst",
                  "Best"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 4,
            "content": {
              "items": [
                "An object at a constant temperature emits radiation at the same rate that it absorbs it.",
                "If an object absorbs more than it emits, its temperature rises. If it emits more than it absorbs, it cools.",
                "A hot object in cool surroundings emits more than it absorbs, so it cools down.",
                "The Earth stays at a steady temperature because it absorbs radiation from the Sun and emits the same amount."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Applications"
            }
          },
          {
            "block_type": "table",
            "page": 4,
            "content": {
              "headers": [
                "Use",
                "Reason"
              ],
              "rows": [
                [
                  "Solar heating panels are painted matt black",
                  "Matt black is the best absorber of the Sun’s radiation"
                ],
                [
                  "Heat sinks and fridge back panels are matt black",
                  "Matt black is the best emitter, so they lose energy quickly"
                ],
                [
                  "Houses in hot countries are painted white",
                  "White surfaces reflect radiation and absorb little"
                ],
                [
                  "Emergency foil blankets and fire- fighter suits are shiny",
                  "Shiny surfaces reflect radiation and emit little"
                ],
                [
                  "Kettles and teapots are shiny",
                  "Shiny surfaces emit little, so they stay hot longer"
                ]
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 4,
            "content": {
              "title": "Exam tip",
              "text": "Remember the pair: good absorbers are good emitters, and poor absorbers are poor\nemitters. Say matt black (not just \"black\") and shiny silver (not just \"light\")."
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 2,
              "text": "3.9 Practical: investigating thermal energy transfer"
            }
          },
          {
            "block_type": "diagram",
            "page": 4,
            "content": {
              "imageUrl": "/diagrams/thermal-energy-transfer/p4-fig2.png",
              "caption": "Figure 2: Experiments for conduction, convection and radiation",
              "alt": "Figure 2: Experiments for conduction, convection and radiation"
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Conduction"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 5,
            "content": {
              "items": [
                "Fix drawing pins with wax at equal distances along rods of the same size (copper, aluminium, iron).",
                "Heat the ends of the rods together using a Bunsen burner or hot water.",
                "Record the order and time at which the pins drop off."
              ]
            }
          },
          {
            "block_type": "paragraph",
            "page": 5,
            "content": {
              "text": "Result: pins drop from copper first, so copper is the best conductor. Iron is the worst of the three. A test tube of water heated near the top shows that water is a poor conductor: an ice cube at the bottom melts very slowly."
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Convection"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 5,
            "content": {
              "items": [
                "Place a crystal of potassium permanganate at the bottom of a beaker of water.",
                "Heat the water just beside the crystal with a Bunsen burner.",
                "Observe the coloured water as it moves."
              ]
            }
          },
          {
            "block_type": "paragraph",
            "page": 5,
            "content": {
              "text": "Result: the colour rises above the heat, moves across the top and sinks at the sides, showing a convection current."
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Radiation (emission and absorption)"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 5,
            "content": {
              "items": [
                "Fill two identical cans (one matt black, one shiny silver) with the same volume of hot water at the same temperature.",
                "Record the temperature of each every minute for 10 minutes.",
                "To test absorption, place the two surfaces the same distance from a radiant heater and record the temperature rise."
              ]
            }
          },
          {
            "block_type": "paragraph",
            "page": 5,
            "content": {
              "text": "Result: the matt black can cools faster (best emitter) and warms faster (best absorber)."
            }
          },
          {
            "block_type": "table",
            "page": 5,
            "content": {
              "headers": [
                "Control variables",
                "Safety"
              ],
              "rows": [
                [
                  "Same volume and starting temperature of water; same distance; same time intervals; same size and thickness of can or rod",
                  "Hot water and Bunsen burners: wear eye protection, tie back hair, and use tongs or heat-proof mats"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 2,
              "text": "3.10 Reducing unwanted energy transfer"
            }
          },
          {
            "block_type": "paragraph",
            "page": 5,
            "content": {
              "text": "Insulation reduces unwanted thermal energy transfer. Trapped air is a poor conductor, and if it cannot move, convection is stopped as well."
            }
          },
          {
            "block_type": "table",
            "page": 5,
            "content": {
              "headers": [
                "Method",
                "Reduces",
                "How it works"
              ],
              "rows": [
                [
                  "Loft insulation (fibreglass or mineral wool)",
                  "Conduction, convection",
                  "Air is trapped in the fibres, so it cannot circulate; air is a poor conductor"
                ],
                [
                  "Cavity wall insulation (foam)",
                  "Convection, conduction",
                  "Fills the gap so air cannot circulate; foam traps tiny pockets of air"
                ],
                [
                  "Double glazing",
                  "Conduction, convection",
                  "A gap of air (or gas or vacuum) between two panes is a poor conductor and limits convection"
                ],
                [
                  "Draught excluders and curtains",
                  "Convection",
                  "Stop warm air escaping and cold air entering"
                ],
                [
                  "Carpets and underlay",
                  "Conduction",
                  "Trap air and are poor conductors"
                ],
                [
                  "Foil behind radiators",
                  "Radiation",
                  "Shiny surface reflects radiation back into the room"
                ],
                [
                  "Lagging on pipes and hot-water tanks",
                  "Conduction, convection",
                  "A thick layer of trapped air or foam gives a poor conductor round the pipe"
                ]
              ]
            }
          },
          {
            "block_type": "table",
            "page": 6,
            "content": {
              "headers": [
                "Method",
                "Reduces",
                "How it works"
              ],
              "rows": [
                [
                  "Thick clothing, fur and feathers",
                  "Conduction, convection",
                  "Trap a layer of warm air next to the body"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 3,
              "text": "Vacuum flask"
            }
          },
          {
            "block_type": "diagram",
            "page": 6,
            "content": {
              "imageUrl": "/diagrams/thermal-energy-transfer/p6-fig3.png",
              "caption": "Figure 3: A vacuum flask reduces all three types of energy transfer",
              "alt": "Figure 3: A vacuum flask reduces all three types of energy transfer"
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 6,
            "content": {
              "items": [
                "A vacuum has no particles, so there is no conduction or convection across it.",
                "Silvered surfaces reflect radiation and emit very little, so radiation is reduced.",
                "The plastic stopper is a poor conductor and stops convection and evaporation at the top.",
                "Thicker insulation, or a material that is a worse conductor, reduces energy transfer more.",
                "Insulation is cost effective if the money saved repays the cost quickly. Payback time = cost ÷ saving per year."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 3,
              "text": "Worked example"
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example (payback time)",
              "body": "Loft insulation costs £300 and saves £100 per year.\npayback time = 300 ÷ 100 = 3 years"
            }
          },
          {
            "block_type": "exam_tip",
            "page": 6,
            "content": {
              "title": "Exam tip",
              "text": "Name the type of transfer that each method reduces, and how: \"trapped air is a poor conductor\nand cannot circulate, so conduction and convection are reduced\"."
            }
          },
          {
            "block_type": "heading",
            "page": 7,
            "content": {
              "level": 2,
              "text": "Key facts summary and common exam mistakes"
            }
          },
          {
            "block_type": "table",
            "page": 7,
            "content": {
              "headers": [
                "Topic",
                "Key fact"
              ],
              "rows": [
                [
                  "Conduction",
                  "Vibrating particles (and free electrons in metals) pass on energy; mainly solids"
                ],
                [
                  "Convection",
                  "Hot fluid is less dense and rises; cool fluid sinks; liquids and gases only"
                ],
                [
                  "Radiation",
                  "Infrared waves; needs no medium; works through a vacuum"
                ],
                [
                  "Best emitters and absorbers",
                  "Matt black surfaces"
                ],
                [
                  "Poorest emitters and absorbers",
                  "Shiny, silver surfaces (best reflectors)"
                ],
                [
                  "Hotter object",
                  "Emits more radiation"
                ],
                [
                  "Insulation",
                  "Trapped air or a vacuum reduces conduction and convection"
                ],
                [
                  "Payback time",
                  "cost ÷ saving per year"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 7,
            "content": {
              "level": 3,
              "text": "Common exam mistakes"
            }
          },
          {
            "block_type": "common_mistakes",
            "page": 7,
            "content": {
              "title": "Common exam mistakes",
              "items": [
                "Writing \"heat rises\" instead of \"hot fluid is less dense, so it rises\".",
                "Saying convection can happen in solids or a vacuum.",
                "Saying cold moves from place to place. Thermal energy moves from hot to cold.",
                "Forgetting free electrons when explaining conduction in metals.",
                "Writing \"black\" instead of \"matt black\" or \"dull black\".",
                "Saying that shiny surfaces absorb radiation well (they reflect it).",
                "Saying insulation \"keeps the cold out\". It reduces energy transfer in both directions.",
                "Mixing up what a vacuum flask reduces: the vacuum stops conduction and convection, and silvering reduces radiation."
              ]
            }
          }
        ],
        "formulas": [
          {
            "title": "Payback time",
            "equation_latex": "\\text{payback time} = \\frac{\\text{cost}}{\\text{saving per year}}",
            "equation_plain": "payback time = cost ÷ saving per year",
            "units_note": "years",
            "source_page_number": 6
          }
        ],
        "numericals": [],
        "practicals": [],
        "flashcards": [
          {
            "front_text": "Why are shiny silver surfaces used inside a vacuum flask?",
            "back_text": "Shiny surfaces reflect infrared radiation and emit very little, reducing heat transfer by radiation."
          }
        ],
        "questions": [
          {
            "prompt": "Which surface is the best absorber and best emitter of infrared radiation?",
            "explanation": "Matt black surfaces are the best absorbers and best emitters.",
            "options": [
              {
                "label": "A",
                "text": "Shiny silver",
                "is_correct": false
              },
              {
                "label": "B",
                "text": "Matt white",
                "is_correct": false
              },
              {
                "label": "C",
                "text": "Matt black",
                "is_correct": true
              },
              {
                "label": "D",
                "text": "Polished copper",
                "is_correct": false
              }
            ]
          }
        ]
      },
      {
        "topic_number": "Topic 16",
        "title": "Work and Power",
        "slug": "work-and-power",
        "pdf_filename": "Topic 16 - Work and Power.pdf",
        "page_count": 8,
        "estimated_read_minutes": 13,
        "overview": "Work done W = Fd (3.11–3.12), GPE = mgh (3.13), KE = ½mv² (3.14), conservation of GPE & KE (3.15), and power P = W/t (3.16–3.17).",
        "subtopics": [
          {
            "spec_code": "3.11–3.12",
            "title": "Work done and energy transferred",
            "slug": "work-done"
          },
          {
            "spec_code": "3.13–3.15",
            "title": "GPE, KE and conservation of energy",
            "slug": "gpe-and-ke"
          },
          {
            "spec_code": "3.16–3.17",
            "title": "Power",
            "slug": "power"
          }
        ],
        "blocks": [
          {
            "block_type": "important_note",
            "page": 1,
            "content": {
              "title": "Contents",
              "items": [
                "Work done and energy transferred (3.11, 3.12)",
                "Gravitational potential energy (3.13)",
                "Kinetic energy (3.14)",
                "Conservation of energy: GPE, KE and work (3.15)",
                "Power (3.16, 3.17)",
                "Formula summary and common exam mistakes"
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "3.11, 3.12 Work done and energy transferred"
            }
          },
          {
            "block_type": "definition",
            "page": 2,
            "content": {
              "term": "Definition and equation",
              "text": "Work done is the energy transferred when a force moves an object.\nwork done = force × distance moved in the direction of the force\nW = F × d\nRearranged: F = W ÷ d and d = W ÷ F\nWork done = energy transferred (measured in joules)"
            }
          },
          {
            "block_type": "table",
            "page": 2,
            "content": {
              "headers": [
                "Symbol",
                "Meaning",
                "Unit"
              ],
              "rows": [
                [
                  "W",
                  "work done (energy transferred)",
                  "joule, J"
                ],
                [
                  "F",
                  "force",
                  "newton, N"
                ],
                [
                  "d",
                  "distance moved in the direction of the force",
                  "metre, m"
                ]
              ]
            }
          },
          {
            "block_type": "diagram",
            "page": 2,
            "content": {
              "imageUrl": "/diagrams/work-and-power/p2-fig1.png",
              "caption": "Figure 1: Work is done only when the object moves in the direction of the force",
              "alt": "Figure 1: Work is done only when the object moves in the direction of the force"
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 2,
            "content": {
              "items": [
                "1 joule = 1 newton metre (1 J = 1 N m). One joule is the work done when a force of 1 N moves an object 1 m.",
                "Work is done only if the object moves in the direction of the force. No movement, no work: pushing a wall does no work.",
                "A force at 90° to the movement does no work, for example the upward force on a bag carried horizontally.",
                "Work done = energy transferred (3.12). The work done by a force is the energy it transfers to the object.",
                "Work done against friction is transferred to the thermal energy store of the object and surroundings.",
                "Convert cm to m and kN to N before calculating."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 2,
            "content": {
              "title": "Example 1 (find work done)",
              "body": "A force of 50 N pushes a box 4 m along the floor.\nW = F × d = 50 × 4 = 200 J"
            }
          },
          {
            "block_type": "worked_example",
            "page": 2,
            "content": {
              "title": "Example 2 (find force)",
              "body": "A worker does 600 J of work moving a trolley 12 m.\nF = W ÷ d = 600 ÷ 12 = 50 N"
            }
          },
          {
            "block_type": "worked_example",
            "page": 2,
            "content": {
              "title": "Example 3 (find distance)",
              "body": "A 20 N force does 150 J of work on an object.\nd = W ÷ F = 150 ÷ 20 = 7.5 m"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 4 (energy transferred)",
              "body": "A student pulls a sledge with a force of 30 N for 40 cm.\nd = 0.40 m; W = 30 × 0.40 = 12 J\n12 J of energy is transferred to the sledge."
            }
          },
          {
            "block_type": "exam_tip",
            "page": 3,
            "content": {
              "title": "Exam tip",
              "text": "Use distance in the direction of the force only. Write \"work done = energy transferred\" in\nexplanations, and always give the unit J."
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 2,
              "text": "3.13 Gravitational potential energy (GPE)"
            }
          },
          {
            "block_type": "definition",
            "page": 3,
            "content": {
              "term": "Equation",
              "text": "gravitational potential energy = mass × gravitational field strength × height\nGPE = m × g × h\nRearranged: m = GPE ÷ (g × h) and h = GPE ÷ (m × g)"
            }
          },
          {
            "block_type": "table",
            "page": 3,
            "content": {
              "headers": [
                "Symbol",
                "Meaning",
                "Unit"
              ],
              "rows": [
                [
                  "GPE",
                  "gravitational potential energy (change in)",
                  "joule, J"
                ],
                [
                  "m",
                  "mass",
                  "kilogram, kg"
                ],
                [
                  "g",
                  "gravitational field strength",
                  "newton per kilogram, N/kg"
                ],
                [
                  "h",
                  "(change in) vertical height",
                  "metre, m"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 3,
            "content": {
              "items": [
                "On Earth, g = 10 N/kg (use the value given in the question; the Moon has 1.6 N/kg).",
                "Weight = m × g, so GPE = weight × height.",
                "GPE depends on the vertical height raised, not the path taken.",
                "The change in GPE is m × g × Δh. Lifting an object stores energy in the gravitational store.",
                "Work done lifting an object (at steady speed) = gain in GPE."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 1 (find GPE)",
              "body": "A 2 kg book is lifted 5 m. g = 10 N/kg.\nGPE = m × g × h = 2 × 10 × 5 = 100 J"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 2 (find mass)",
              "body": "An object gains 600 J of GPE when raised 3 m.\nm = GPE ÷ (g × h) = 600 ÷ (10 × 3) = 20 kg"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 3 (find height)",
              "body": "A 0.5 kg ball gains 40 J of GPE.\nh = 40 ÷ (0.5 × 10) = 8 m"
            }
          },
          {
            "block_type": "worked_example",
            "page": 4,
            "content": {
              "title": "Example 4 (on the Moon)",
              "body": "A 3 kg rock is lifted 2 m on the Moon (g = 1.6 N/kg).\nGPE = 3 × 1.6 × 2 = 9.6 J"
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 2,
              "text": "3.14 Kinetic energy (KE)"
            }
          },
          {
            "block_type": "definition",
            "page": 4,
            "content": {
              "term": "Equation",
              "text": "kinetic energy = ½ × mass × speed²\nKE = ½ × m × v²\nRearranged: m = 2 × KE ÷ v² and v² = 2 × KE ÷ m"
            }
          },
          {
            "block_type": "table",
            "page": 4,
            "content": {
              "headers": [
                "Symbol",
                "Meaning",
                "Unit"
              ],
              "rows": [
                [
                  "KE",
                  "kinetic energy",
                  "joule, J"
                ],
                [
                  "m",
                  "mass",
                  "kilogram, kg"
                ],
                [
                  "v",
                  "speed",
                  "metre per second, m/s"
                ]
              ]
            }
          },
          {
            "block_type": "diagram",
            "page": 4,
            "content": {
              "imageUrl": "/diagrams/work-and-power/p4-fig2.png",
              "caption": "Figure 2: GPE increases in direct proportion to height; KE increases with speed squared",
              "alt": "Figure 2: GPE increases in direct proportion to height; KE increases with speed squared"
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 4,
            "content": {
              "items": [
                "Square the speed first, then multiply by ½ × mass.",
                "KE is proportional to v²: double the speed gives four times the KE.",
                "A heavier or faster object has more KE, so is harder to stop.",
                "Convert km/h to m/s (÷ 3.6) and g to kg (÷ 1000) first."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 4,
            "content": {
              "title": "Example 1 (find KE)",
              "body": "A 1000 kg car travels at 20 m/s.\nKE = ½ × m × v² = 0.5 × 1000 × 20² = 0.5 × 1000 × 400 = 200 000 J (200 kJ)"
            }
          },
          {
            "block_type": "worked_example",
            "page": 4,
            "content": {
              "title": "Example 2 (find speed)",
              "body": "A 2 kg object has 100 J of KE.\nv² = 2 × KE ÷ m = 2 × 100 ÷ 2 = 100\nv = √100 = 10 m/s"
            }
          },
          {
            "block_type": "worked_example",
            "page": 4,
            "content": {
              "title": "Example 3 (find mass)",
              "body": "An object travelling at 4 m/s has 400 J of KE.\nm = 2 × KE ÷ v² = 2 × 400 ÷ 16 = 50 kg"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 4 (units)",
              "body": "A 150 g ball moves at 24 m/s.\nm = 0.15 kg; KE = 0.5 × 0.15 × 24² = 0.5 × 0.15 × 576 = 43.2 J"
            }
          },
          {
            "block_type": "exam_tip",
            "page": 5,
            "content": {
              "title": "Exam tip",
              "text": "The most common error is forgetting to square the speed, or squaring the whole product (m\nv)². Work out v² first and show the substitution."
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 2,
              "text": "3.15 Conservation of energy: GPE, KE and work"
            }
          },
          {
            "block_type": "diagram",
            "page": 5,
            "content": {
              "imageUrl": "/diagrams/work-and-power/p5-fig3.png",
              "caption": "Figure 3: GPE is transferred to KE as a ball falls; the total stays the same",
              "alt": "Figure 3: GPE is transferred to KE as a ball falls; the total stays the same"
            }
          },
          {
            "block_type": "definition",
            "page": 5,
            "content": {
              "term": "Links between GPE, KE and work",
              "text": "Energy is conserved. It transfers between stores, so the total stays constant (ignoring losses).\nFalling object: GPE lost = KE gained, so m g h = ½ m v²\nWork done by a force = energy transferred, so F × d = change in energy"
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 5,
            "content": {
              "items": [
                "A falling object loses GPE and gains KE. A rising object loses KE and gains GPE.",
                "The mass cancels in m g h = ½ m v², so v² = 2 g h, which is the same for all masses.",
                "Work done by a braking force = KE lost: F × d = ½ m v².",
                "With air resistance or friction, some energy is transferred to the thermal store and the KE gained is smaller than the GPE lost.",
                "Work done lifting an object = GPE gained."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 1 (falling ball)",
              "body": "A ball is dropped from 5 m (g = 10 N/kg, ignore air resistance). Find its speed on landing.\nGPE lost = KE gained: m g h = ½ m v²\nv² = 2 g h = 2 × 10 × 5 = 100\nv = 10 m/s"
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example 2 (thrown upwards)",
              "body": "A ball is thrown upwards at 10 m/s. Find the greatest height reached.\nKE lost = GPE gained: ½ m v² = m g h\nh = v² ÷ 2g = 100 ÷ 20 = 5 m"
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example 3 (braking distance)",
              "body": "A 1000 kg car at 20 m/s brakes with a constant force of 5000 N.\nKE = 0.5 × 1000 × 20² = 200 000 J\nWork done by brakes = KE lost: F × d = 200 000\nd = 200 000 ÷ 5000 = 40 m"
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example 4 (loss to thermal)",
              "body": "A 2 kg object falls 10 m and hits the ground at 12 m/s.\nGPE lost = 2 × 10 × 10 = 200 J; KE gained = 0.5 × 2 × 12² = 144 J\nEnergy transferred to thermal = 200 − 144 = 56 J"
            }
          },
          {
            "block_type": "exam_tip",
            "page": 6,
            "content": {
              "title": "Exam tip",
              "text": "For \"find the speed\" questions, equate the two energy stores (m g h = ½ m v²) and cancel the\nmass. Say that energy is transferred, not \"lost\"."
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 2,
              "text": "3.16, 3.17 Power"
            }
          },
          {
            "block_type": "definition",
            "page": 6,
            "content": {
              "term": "Definition and equation",
              "text": "Power is the rate of transfer of energy or the rate of doing work.\npower = work done ÷ time taken (or energy transferred ÷ time taken)\nP = W ÷ t (or P = E ÷ t)\nRearranged: W = P × t and t = W ÷ P"
            }
          },
          {
            "block_type": "table",
            "page": 6,
            "content": {
              "headers": [
                "Symbol",
                "Meaning",
                "Unit"
              ],
              "rows": [
                [
                  "P",
                  "power",
                  "watt, W"
                ],
                [
                  "W (or E)",
                  "work done (energy transferred)",
                  "joule, J"
                ],
                [
                  "t",
                  "time taken",
                  "second, s"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 6,
            "content": {
              "items": [
                "1 watt = 1 joule per second (1 W = 1 J/s).",
                "1 kW = 1000 W and 1 MW = 1 000 000 W.",
                "A more powerful machine transfers more energy each second, or does the same work faster.",
                "Convert minutes to seconds (× 60) and kW to W (× 1000).",
                "For lifting: work done = m g h, so P = m g h ÷ t."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example 1 (find power)",
              "body": "A crane does 6000 J of work in 20 s.\nP = W ÷ t = 6000 ÷ 20 = 300 W"
            }
          },
          {
            "block_type": "worked_example",
            "page": 7,
            "content": {
              "title": "Example 2 (find work done)",
              "body": "A 2 kW motor runs for 30 s.\nP = 2000 W; W = P × t = 2000 × 30 = 60 000 J"
            }
          },
          {
            "block_type": "worked_example",
            "page": 7,
            "content": {
              "title": "Example 3 (find time)",
              "body": "A 250 W heater transfers 5000 J.\nt = W ÷ P = 5000 ÷ 250 = 20 s"
            }
          },
          {
            "block_type": "worked_example",
            "page": 7,
            "content": {
              "title": "Example 4 (climbing stairs)",
              "body": "A 60 kg student climbs 3 m in 5 s. g = 10 N/kg.\nW = m g h = 60 × 10 × 3 = 1800 J\nP = W ÷ t = 1800 ÷ 5 = 360 W"
            }
          },
          {
            "block_type": "worked_example",
            "page": 7,
            "content": {
              "title": "Example 5 (comparing)",
              "body": "Motor A lifts a load using 800 J in 4 s. Motor B uses 600 J in 2 s.\nA: 800 ÷ 4 = 200 W; B: 600 ÷ 2 = 300 W\nMotor B is more powerful."
            }
          },
          {
            "block_type": "exam_tip",
            "page": 7,
            "content": {
              "title": "Exam tip",
              "text": "Power is energy ÷ time, not energy alone. Two machines can do the same work with different\npower if one takes longer. Write the unit W (not J)."
            }
          },
          {
            "block_type": "heading",
            "page": 8,
            "content": {
              "level": 2,
              "text": "Formula summary and common exam mistakes"
            }
          },
          {
            "block_type": "table",
            "page": 8,
            "content": {
              "headers": [
                "Quantity",
                "Equation",
                "Units"
              ],
              "rows": [
                [
                  "Work done",
                  "W = F × d",
                  "J = N × m"
                ],
                [
                  "Work done and energy",
                  "work done = energy transferred",
                  "J"
                ],
                [
                  "Gravitational potential energy",
                  "GPE = m × g × h",
                  "J = kg × N/kg × m"
                ],
                [
                  "Kinetic energy",
                  "KE = ½ × m × v²",
                  "J = kg × (m/s)²"
                ],
                [
                  "Falling object (no losses)",
                  "m g h = ½ m v² so v² = 2 g h",
                  "m/s"
                ],
                [
                  "Braking",
                  "F × d = ½ m v²",
                  "J"
                ],
                [
                  "Power",
                  "P = W ÷ t (or E ÷ t)",
                  "W = J/s"
                ],
                [
                  "Weight",
                  "W = m × g",
                  "N = kg × N/kg"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 8,
            "content": {
              "level": 3,
              "text": "Common exam mistakes"
            }
          },
          {
            "block_type": "common_mistakes",
            "page": 8,
            "content": {
              "title": "Common exam mistakes",
              "items": [
                "Using a distance not in the direction of the force, or counting work when there is no movement.",
                "Forgetting to square the speed, or squaring ½ m v together.",
                "Not converting g to kg, cm to m, km/h to m/s or minutes to s.",
                "Mixing up work (J) and power (W): power is work per second.",
                "Using mass instead of weight (m g) as the force in W = F × d.",
                "Writing that energy is \"used up\" or \"lost\". It is transferred (often to thermal).",
                "Missing the mass cancelling in m g h = ½ m v², or forgetting to take the square root to find v.",
                "Giving answers without units or with the wrong unit."
              ]
            }
          }
        ],
        "formulas": [
          {
            "title": "Work done",
            "equation_latex": "W = F \\times d",
            "equation_plain": "W = F × d",
            "units_note": "J = N × m",
            "source_page_number": 2
          },
          {
            "title": "Gravitational potential energy",
            "equation_latex": "\\text{GPE} = m \\times g \\times h",
            "equation_plain": "GPE = m × g × h",
            "units_note": "J",
            "source_page_number": 3
          },
          {
            "title": "Kinetic energy",
            "equation_latex": "\\text{KE} = \\frac{1}{2} m v^2",
            "equation_plain": "KE = ½ × m × v²",
            "units_note": "J",
            "source_page_number": 4
          },
          {
            "title": "Power",
            "equation_latex": "P = \\frac{W}{t}",
            "equation_plain": "P = W ÷ t",
            "units_note": "W = J ÷ s",
            "source_page_number": 6
          }
        ],
        "numericals": [
          {
            "title": "Falling ball speed from GPE = KE",
            "problem_statement": "A ball is dropped from 5 m (g = 10 N/kg, ignore air resistance). Find its speed on landing.",
            "formula_used": "mgh = ½mv² → v² = 2gh",
            "solution_steps": [
              "v² = 2 × 10 × 5 = 100",
              "v = √100 = 10 m/s"
            ],
            "final_answer": "10 m/s",
            "difficulty": "medium",
            "source_page_number": 5
          }
        ],
        "practicals": [],
        "flashcards": [
          {
            "front_text": "What is 1 watt equal to?",
            "back_text": "1 joule per second (1 W = 1 J/s)."
          }
        ],
        "questions": [
          {
            "prompt": "A 1000 kg car travels at 20 m/s. What is its kinetic energy?",
            "explanation": "KE = 0.5 × 1000 × 20² = 0.5 × 1000 × 400 = 200 000 J.",
            "options": [
              {
                "label": "A",
                "text": "20 000 J",
                "is_correct": false
              },
              {
                "label": "B",
                "text": "200 000 J",
                "is_correct": true
              },
              {
                "label": "C",
                "text": "400 000 J",
                "is_correct": false
              },
              {
                "label": "D",
                "text": "10 000 J",
                "is_correct": false
              }
            ]
          }
        ]
      },
      {
        "topic_number": "Topic 17",
        "title": "Energy Resources and Electricity Generation",
        "slug": "energy-resources-electricity-generation",
        "pdf_filename": "Topic 17 - Energy Resources and Electricity Generation.pdf",
        "page_count": 6,
        "estimated_read_minutes": 10,
        "overview": "Renewable and non-renewable resources, energy transfer chains (3.18P), and advantages & disadvantages of each resource (3.19P).",
        "subtopics": [
          {
            "spec_code": "3.18P",
            "title": "Energy transfers in generating electricity",
            "slug": "generating-electricity"
          },
          {
            "spec_code": "3.19P",
            "title": "Advantages and disadvantages of each resource",
            "slug": "advantages-disadvantages"
          }
        ],
        "blocks": [
          {
            "block_type": "important_note",
            "page": 1,
            "content": {
              "title": "Contents",
              "items": [
                "Renewable and non-renewable resources",
                "Energy transfers in generating electricity (3.18P)",
                "Advantages and disadvantages of each resource (3.19P)",
                "Key facts summary and common exam mistakes"
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "Energy resources"
            }
          },
          {
            "block_type": "definition",
            "page": 2,
            "content": {
              "term": "Key terms",
              "text": "Renewable resource: an energy resource that can be replaced as fast as it is used (it will not\nrun out). Examples: wind, water, geothermal, solar.\nNon-renewable resource: an energy resource that is used up faster than it forms and will run\nout. Examples: fossil fuels (coal, oil, gas) and nuclear fuel (uranium)."
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 2,
            "content": {
              "items": [
                "Most power stations use the same pattern: an energy source makes a turbine spin, and the turbine turns a generator that produces electricity.",
                "In a generator, a kinetic energy store is transferred to electrical energy.",
                "Solar cells are the exception: they transfer light directly to electrical energy with no turbine or generator.",
                "Electricity is generated on a large scale in power stations and sent through the National Grid."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "3.18P Energy transfers in generating electricity"
            }
          },
          {
            "block_type": "diagram",
            "page": 2,
            "content": {
              "imageUrl": "/diagrams/energy-resources-electricity-generation/p2-fig1.png",
              "caption": "Figure 1: Energy transfer chains for each energy resource",
              "alt": "Figure 1: Energy transfer chains for each energy resource"
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 3,
              "text": "Power stations that boil water (fossil fuels, nuclear, geothermal, solar"
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 3,
              "text": "heating)"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 2,
            "content": {
              "items": [
                "The energy source heats water in a boiler to make steam.",
                "The high-pressure steam spins a turbine (thermal → kinetic).",
                "The turbine turns a generator (kinetic → electrical).",
                "The steam is cooled (condensed) and the water is reused. Much of the energy is wasted as thermal energy to the surroundings."
              ]
            }
          },
          {
            "block_type": "table",
            "page": 3,
            "content": {
              "headers": [
                "Resource",
                "Energy source and how it is used",
                "Energy transfers"
              ],
              "rows": [
                [
                  "Wind",
                  "Moving air turns the blades of a wind turbine, which turn a generator",
                  "kinetic (wind) → kinetic (blades) → electrical"
                ],
                [
                  "Water: hydroelectric",
                  "Water stored behind a dam falls through pipes and spins a turbine",
                  "gravitational (reservoir) → kinetic (water) → kinetic (turbine) → electrical"
                ],
                [
                  "Water: tidal and waves",
                  "Moving water (rising and falling tides, waves) turns a turbine or generator",
                  "kinetic (moving water) → kinetic (turbine) → electrical"
                ],
                [
                  "Geothermal",
                  "Hot rocks underground heat water to make steam, which spins a turbine",
                  "thermal (hot rocks) → thermal (steam) → kinetic → electrical"
                ],
                [
                  "Solar heating systems",
                  "Mirrors focus sunlight to boil water in a solar power station. (Solar water heaters use black panels to heat water directly.)",
                  "radiation (sunlight) → thermal (steam) → kinetic → electrical"
                ],
                [
                  "Solar cells",
                  "Light falling on solar cells gives a current directly",
                  "radiation (light) → electrical"
                ],
                [
                  "Fossil fuels",
                  "Coal, oil or gas is burned to boil water in a boiler",
                  "chemical → thermal → thermal (steam) → kinetic → electrical"
                ],
                [
                  "Nuclear power",
                  "Nuclear fission of uranium (or plutonium) in a reactor releases thermal energy to boil water",
                  "nuclear → thermal → thermal (steam) → kinetic → electrical"
                ]
              ]
            }
          },
          {
            "block_type": "diagram",
            "page": 3,
            "content": {
              "imageUrl": "/diagrams/energy-resources-electricity-generation/p3-fig2.png",
              "caption": "Figure 2: A hydroelectric power station",
              "alt": "Figure 2: A hydroelectric power station"
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 3,
            "content": {
              "items": [
                "Wind and hydroelectric stations do not boil water: the moving air or water spins the turbine directly.",
                "Geothermal energy comes from hot rocks heated by radioactive decay deep inside the Earth.",
                "In pumped storage, spare electricity at night pumps water uphill (electrical → gravitational). It is released at peak demand to make electricity.",
                "A solar water heater transfers radiation to thermal energy in water; it does not generate electricity.",
                "The chemical energy in fossil fuels originally came from sunlight captured by plants millions of years ago."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Worked example"
            }
          },
          {
            "block_type": "worked_example",
            "page": 4,
            "content": {
              "title": "Example (describe the energy transfers)",
              "body": "Describe the energy transfers in a coal-fired power station.\nThe chemical energy store in the coal is transferred to the thermal store when it is burned. This\nboils water to steam, which transfers energy to the kinetic store of the turbine. The turbine drives\na generator, which transfers the energy electrically. Some energy is wasted as thermal energy\nto the surroundings."
            }
          },
          {
            "block_type": "exam_tip",
            "page": 4,
            "content": {
              "title": "Exam tip",
              "text": "Write the chain of stores in order (for example chemical → thermal → kinetic → electrical)\nand name the device at each step (boiler, turbine, generator). Do not leave out the turbine and\ngenerator."
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 2,
              "text": "3.19P Advantages and disadvantages of energy resources"
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Renewable resources"
            }
          },
          {
            "block_type": "table",
            "page": 4,
            "content": {
              "headers": [
                "Resource",
                "Advantages",
                "Disadvantages"
              ],
              "rows": [
                [
                  "Wind",
                  "Renewable; no fuel needed; no CO₂ or pollution in use; low running costs; can be built offshore",
                  "Unreliable: depends on wind speed; many turbines needed; noise and visual impact; can harm birds; high building cost"
                ],
                [
                  "Hydroelectric",
                  "Renewable; reliable; fast start-up; can store water (pumped storage); no CO₂ in use; long life",
                  "Very expensive to build; floods land, destroying habitats and homes; needs hills and high rainfall; affects rivers and ecosystems"
                ],
                [
                  "Tidal",
                  "Renewable; predictable (tides are regular); no CO₂ in use",
                  "Barrages harm estuary wildlife; expensive; few suitable sites; no output at slack tide"
                ],
                [
                  "Waves",
                  "Renewable; no CO₂ in use; no fuel costs",
                  "Unreliable; hard to build in rough seas; expensive; only suits some coasts"
                ],
                [
                  "Geothermal",
                  "Renewable; reliable, works all the time; small area; low CO₂",
                  "Only possible in certain places (volcanic areas); expensive drilling; can release harmful gases"
                ],
                [
                  "Solar cells",
                  "Renewable; no CO₂ or noise in use; no moving parts, so low maintenance; good for remote places",
                  "No output at night or in cloud; expensive to install; large area for large-scale use; low efficiency"
                ],
                [
                  "Solar heating",
                  "Renewable; free energy source; cheap to run",
                  "Needs sunshine; initial cost; only suitable for heating water or large mirrored stations"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Non-renewable resources"
            }
          },
          {
            "block_type": "table",
            "page": 5,
            "content": {
              "headers": [
                "Resource",
                "Advantages",
                "Disadvantages"
              ],
              "rows": [
                [
                  "Fossil fuels (coal, oil, gas)",
                  "Reliable: available on demand; cheap to build; established technology; a lot of energy per kg of fuel",
                  "Non-renewable (will run out); burning releases CO₂ (global warming) and sulfur dioxide (acid rain); mining and oil spills damage the environment"
                ],
                [
                  "Nuclear",
                  "No CO₂ in use; huge amount of energy from a small mass of fuel; reliable; works on a large scale",
                  "Radioactive waste stays dangerous for thousands of years; risk of accidents (radiation leak); expensive to build and decommission; uranium is non-renewable"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 5,
            "content": {
              "items": [
                "Reliability: fossil fuel and nuclear stations can run all the time. Wind, solar, wave depend on the weather.",
                "Cost: renewable stations are expensive to build but have low running costs (no fuel to buy).",
                "Pollution: fossil fuels release CO₂ (greenhouse gas) and sulfur dioxide. Nuclear releases no CO₂ but makes radioactive waste.",
                "Choose a mix of resources to supply electricity reliably while reducing pollution."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Worked example"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example (compare two resources)",
              "body": "Compare wind power with a gas-fired power station.\nWind: renewable, no CO₂ and no fuel costs, but unreliable because it depends on the wind, and\nneeds many turbines.\nGas: reliable and available on demand, but non-renewable and releases CO₂."
            }
          },
          {
            "block_type": "exam_tip",
            "page": 5,
            "content": {
              "title": "Exam tip",
              "text": "Give a specific advantage or disadvantage: \"releases CO₂\", \"depends on the weather\",\n\"produces radioactive waste\". Avoid vague answers like \"causes pollution\" or \"it is cheap\".\nAlways compare like with like when asked to compare."
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 2,
              "text": "Key facts summary and common exam mistakes"
            }
          },
          {
            "block_type": "table",
            "page": 6,
            "content": {
              "headers": [
                "Topic",
                "Key fact"
              ],
              "rows": [
                [
                  "Renewable",
                  "Wind, water, geothermal, solar: replaced as fast as used"
                ],
                [
                  "Non-renewable",
                  "Fossil fuels and nuclear fuel: will run out"
                ],
                [
                  "Fossil fuel / nuclear",
                  "Fuel → thermal → steam → turbine (kinetic) → generator → electrical"
                ],
                [
                  "Wind / hydro",
                  "Moving air or water spins the turbine directly"
                ],
                [
                  "Geothermal",
                  "Thermal energy from hot rocks boils water for a turbine"
                ],
                [
                  "Solar cells",
                  "Light → electrical directly; no turbine"
                ],
                [
                  "Solar heating",
                  "Sunlight heats water (panels) or boils water (mirror stations)"
                ],
                [
                  "Fossil fuel problem",
                  "CO₂ (global warming) and sulfur dioxide (acid rain)"
                ],
                [
                  "Nuclear problem",
                  "Radioactive waste and risk of accidents"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 3,
              "text": "Common exam mistakes"
            }
          },
          {
            "block_type": "common_mistakes",
            "page": 6,
            "content": {
              "title": "Common exam mistakes",
              "items": [
                "Saying that solar cells have a turbine or generator (they do not).",
                "Forgetting that wind and hydroelectric stations spin the turbine directly; they do not boil water.",
                "Writing that nuclear power is renewable, or that it makes CO₂ when generating.",
                "Missing a step in the chain, such as the thermal → kinetic step at the turbine.",
                "Writing \"energy is made\" or \"used up\". Energy is transferred.",
                "Giving vague answers such as \"pollution\" instead of CO₂, sulfur dioxide or radioactive waste.",
                "Saying renewable resources are free: they are expensive to build but have no fuel costs.",
                "Confusing solar heating (thermal energy) with solar cells (electricity)."
              ]
            }
          }
        ],
        "formulas": [],
        "numericals": [],
        "practicals": [],
        "flashcards": [
          {
            "front_text": "Does nuclear power release CO₂ during electricity generation?",
            "back_text": "No, it releases no CO₂ in use, but produces radioactive waste."
          }
        ],
        "questions": [
          {
            "prompt": "Which energy resource transfers radiation directly to electrical energy without a turbine or generator?",
            "explanation": "Solar cells convert light (radiation) directly into electrical energy.",
            "options": [
              {
                "label": "A",
                "text": "Geothermal",
                "is_correct": false
              },
              {
                "label": "B",
                "text": "Solar cells",
                "is_correct": true
              },
              {
                "label": "C",
                "text": "Hydroelectric",
                "is_correct": false
              },
              {
                "label": "D",
                "text": "Wind",
                "is_correct": false
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "chapter_number": 5,
    "title": "Solids, Liquids and Gases",
    "slug": "solids-liquids-and-gases",
    "summary": "Density, pressure in solids and liquids, particle model of matter, changes of state, heating curves, and specific heat capacity.",
    "topics": [
      {
        "topic_number": "Topic 18",
        "title": "Density and Pressure",
        "slug": "density-and-pressure",
        "pdf_filename": "Topic 18 - Density and Pressure.pdf",
        "page_count": 8,
        "estimated_read_minutes": 12,
        "overview": "Units (4.1–4.2P), density ρ = m/V (4.3), density practical (4.4), pressure p = F/A (4.5), pressure in fluids (4.6), and pressure difference p = hρg (4.7).",
        "subtopics": [
          {
            "spec_code": "4.1–4.4",
            "title": "Units, density and practical",
            "slug": "density"
          },
          {
            "spec_code": "4.5–4.7",
            "title": "Pressure and pressure difference in a liquid",
            "slug": "pressure"
          }
        ],
        "blocks": [
          {
            "block_type": "important_note",
            "page": 1,
            "content": {
              "title": "Contents",
              "items": [
                "Units (4.1, 4.2P)",
                "Density (4.3)",
                "Practical: investigating density (4.4)",
                "Pressure (4.5)",
                "Pressure in fluids at rest (4.6)",
                "Pressure difference in a liquid (4.7)",
                "Formula summary and common exam mistakes"
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "4.1, 4.2P Units"
            }
          },
          {
            "block_type": "table",
            "page": 2,
            "content": {
              "headers": [
                "Quantity",
                "Unit",
                "Symbol",
                "Link"
              ],
              "rows": [
                [
                  "temperature",
                  "degree Celsius",
                  "°C",
                  "K = °C + 273"
                ],
                [
                  "temperature",
                  "kelvin",
                  "K",
                  "same size as 1 °C"
                ],
                [
                  "energy",
                  "joule",
                  "J",
                  ""
                ],
                [
                  "mass",
                  "kilogram",
                  "kg",
                  "1 g = 0.001 kg"
                ],
                [
                  "density",
                  "kilogram per metre cubed",
                  "kg/m³",
                  "1 g/cm³ = 1000 kg/m³"
                ],
                [
                  "length, height, depth",
                  "metre",
                  "m",
                  "1 cm = 0.01 m"
                ],
                [
                  "area",
                  "metre squared",
                  "m²",
                  "1 cm² = 0.0001 m²"
                ],
                [
                  "volume",
                  "metre cubed",
                  "m³",
                  "1 cm³ = 0.000 001 m³"
                ],
                [
                  "speed",
                  "metre per second",
                  "m/s",
                  ""
                ],
                [
                  "acceleration",
                  "metre per second squared",
                  "m/s²",
                  ""
                ],
                [
                  "force",
                  "newton",
                  "N",
                  ""
                ],
                [
                  "pressure",
                  "pascal",
                  "Pa",
                  "1 Pa = 1 N/m²"
                ],
                [
                  "specific heat capacity (4.2P)",
                  "joule per kilogram degree Celsius",
                  "J/kg °C",
                  "energy to raise 1 kg by 1 °C"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 2,
            "content": {
              "items": [
                "Kelvin to Celsius: K = °C + 273; °C = K − 273. A change of 1 K equals a change of 1 °C.",
                "Convert cm² to m² by ÷ 10 000, and cm³ to m³ by ÷ 1 000 000.",
                "g to kg: ÷ 1000. kPa to Pa: × 1000.",
                "J/kg °C is the unit of specific heat capacity (the energy in joules needed to raise the temperature of 1 kg by 1 °C)."
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 2,
            "content": {
              "title": "Exam tip",
              "text": "Always convert to SI units (m, m², m³, kg) before substituting. This subtopic is assessed in both\nPart 1 and Part 2."
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "4.3 Density"
            }
          },
          {
            "block_type": "definition",
            "page": 2,
            "content": {
              "term": "Definition and equation",
              "text": "Density is the mass per unit volume of a material.\ndensity = mass ÷ volume\nρ = m ÷ V\nRearranged: m = ρ × V and V = m ÷ ρ"
            }
          },
          {
            "block_type": "table",
            "page": 2,
            "content": {
              "headers": [
                "Symbol",
                "Meaning",
                "Unit"
              ],
              "rows": [
                [
                  "ρ (rho)",
                  "density",
                  "kg/m³ (or g/cm³)"
                ],
                [
                  "m",
                  "mass",
                  "kg (or g)"
                ],
                [
                  "V",
                  "volume",
                  "m³ (or cm³)"
                ]
              ]
            }
          },
          {
            "block_type": "table",
            "page": 3,
            "content": {
              "headers": [
                "Material",
                "Density (kg/m³)",
                "Floats on water?"
              ],
              "rows": [
                [
                  "air",
                  "1.2",
                  "–"
                ],
                [
                  "ice",
                  "920",
                  "Yes (less dense)"
                ],
                [
                  "water",
                  "1000",
                  "–"
                ],
                [
                  "aluminium",
                  "2700",
                  "No"
                ],
                [
                  "iron",
                  "7800",
                  "No"
                ],
                [
                  "mercury",
                  "13 600",
                  "No (iron floats on it)"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 3,
            "content": {
              "items": [
                "A material floats in a fluid if it is less dense than the fluid.",
                "Same units: use kg and m³ together, or g and cm³ together. 1 g/cm³ = 1000 kg/m³.",
                "Volume of a cuboid = l × w × h; of a cylinder = π r² h.",
                "Density does not depend on the size of the object, only on the material.",
                "In a gas, particles are far apart, so the density is low. Solids and liquids have close particles, so a high density."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 1 (find density)",
              "body": "A block has a mass of 540 g and a volume of 200 cm³.\nρ = m ÷ V = 540 ÷ 200 = 2.7 g/cm³ (= 2700 kg/m³)"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 2 (find mass)",
              "body": "An aluminium block has a volume of 0.002 m³. The density of aluminium is 2700 kg/m³.\nm = ρ × V = 2700 × 0.002 = 5.4 kg"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 3 (find volume)",
              "body": "A liquid of density 800 kg/m³ has a mass of 2.4 kg.\nV = m ÷ ρ = 2.4 ÷ 800 = 0.003 m³"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 4 (unit conversion)",
              "body": "A cube has sides of 5 cm and a mass of 375 g.\nV = 5 × 5 × 5 = 125 cm³; ρ = 375 ÷ 125 = 3 g/cm³ = 3000 kg/m³"
            }
          },
          {
            "block_type": "exam_tip",
            "page": 3,
            "content": {
              "title": "Exam tip",
              "text": "Check that mass and volume use matching units, and give the answer in the unit asked for. A\ndensity below 1000 kg/m³ (1 g/cm³) means the material floats on water."
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 2,
              "text": "4.4 Practical: investigating density"
            }
          },
          {
            "block_type": "paragraph",
            "page": 4,
            "content": {
              "text": "Aim: to find the density of a regular solid, an irregular solid and a liquid by direct measurements of mass and volume."
            }
          },
          {
            "block_type": "diagram",
            "page": 4,
            "content": {
              "imageUrl": "/diagrams/density-and-pressure/p4-fig1.png",
              "caption": "Figure 1: Measuring mass and volume to find density",
              "alt": "Figure 1: Measuring mass and volume to find density"
            }
          },
          {
            "block_type": "table",
            "page": 4,
            "content": {
              "headers": [
                "Material",
                "Method"
              ],
              "rows": [
                [
                  "Regular solid (block)",
                  "Measure length, width and height with a ruler (or micrometer for small objects). Calculate V = l × w × h. Measure the mass on a balance. Calculate ρ = m ÷ V."
                ],
                [
                  "Irregular solid (stone)",
                  "Measure the mass on a balance. Put water in a measuring cylinder and record V₁. Lower the object in and record V₂. Volume = V₂ − V₁. (Or use a eureka can and measure the displaced water.)"
                ],
                [
                  "Liquid",
                  "Place a measuring cylinder on a balance and record the mass of the empty cylinder. Pour in the liquid and record the new mass. Mass of liquid = difference. Read the volume at the bottom of the meniscus."
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Improving accuracy"
            }
          },
          {
            "block_type": "list",
            "page": 4,
            "content": {
              "items": [
                "Zero (tare) the balance and check for zero errors.",
                "Read the measuring cylinder at eye level to avoid parallax.",
                "Measure each dimension more than once at different places and average.",
                "Repeat the experiment and calculate a mean density.",
                "Use a narrow measuring cylinder and small volume steps for better resolution.",
                "Use a string or thin wire to lower the object, and remove air bubbles."
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 4,
            "content": {
              "title": "Exam tip",
              "text": "For the irregular solid always state: volume = final reading − initial reading. For the liquid,\nremember to subtract the mass of the container."
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 2,
              "text": "4.5 Pressure"
            }
          },
          {
            "block_type": "definition",
            "page": 4,
            "content": {
              "term": "Definition and equation",
              "text": "Pressure is the force acting per unit area at right angles to a surface.\npressure = force ÷ area\np = F ÷ A\nRearranged: F = p × A and A = F ÷ p"
            }
          },
          {
            "block_type": "table",
            "page": 4,
            "content": {
              "headers": [
                "Symbol",
                "Meaning",
                "Unit"
              ],
              "rows": [
                [
                  "p",
                  "pressure",
                  "pascal, Pa (= N/m²)"
                ],
                [
                  "F",
                  "force (normal to the surface)",
                  "newton, N"
                ]
              ]
            }
          },
          {
            "block_type": "table",
            "page": 5,
            "content": {
              "headers": [
                "Symbol",
                "Meaning",
                "Unit"
              ],
              "rows": [
                [
                  "A",
                  "area in contact",
                  "metre squared, m²"
                ]
              ]
            }
          },
          {
            "block_type": "diagram",
            "page": 5,
            "content": {
              "imageUrl": "/diagrams/density-and-pressure/p5-fig2.png",
              "caption": "Figure 2: The same force on a smaller area gives a larger pressure",
              "alt": "Figure 2: The same force on a smaller area gives a larger pressure"
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 5,
            "content": {
              "items": [
                "1 Pa = 1 N/m².",
                "For an object resting on a surface, F = weight = m × g.",
                "Smaller area gives higher pressure: knives, nails and drawing pins have sharp points.",
                "Larger area gives lower pressure: skis, snowshoes, tractor tyres and wide foundations spread the force.",
                "Convert cm² to m² (÷ 10 000) before calculating."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 1 (find pressure)",
              "body": "A force of 600 N acts on an area of 0.03 m².\np = F ÷ A = 600 ÷ 0.03 = 20 000 Pa"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 2 (find force)",
              "body": "The pressure is 5000 Pa on an area of 0.4 m².\nF = p × A = 5000 × 0.4 = 2000 N"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 3 (find area)",
              "body": "A force of 150 N produces a pressure of 3000 Pa.\nA = F ÷ p = 150 ÷ 3000 = 0.05 m²"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 4 (weight and area)",
              "body": "A 60 kg person stands on two feet, each of area 200 cm². g = 10 N/kg.\nF = 60 × 10 = 600 N; A = 2 × 200 = 400 cm² = 0.04 m²\np = 600 ÷ 0.04 = 15 000 Pa"
            }
          },
          {
            "block_type": "exam_tip",
            "page": 5,
            "content": {
              "title": "Exam tip",
              "text": "When asked to explain a sharp knife or a wide tyre, state: same force, smaller (or larger) area,\nso greater (or smaller) pressure."
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 2,
              "text": "4.6 Pressure in fluids at rest"
            }
          },
          {
            "block_type": "diagram",
            "page": 6,
            "content": {
              "imageUrl": "/diagrams/density-and-pressure/p6-fig3.png",
              "caption": "Figure 3: Pressure in a fluid acts equally in all directions and increases with depth",
              "alt": "Figure 3: Pressure in a fluid acts equally in all directions and increases with depth"
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 6,
            "content": {
              "items": [
                "In a gas or liquid at rest, the pressure at a point acts equally in all directions.",
                "Fluid pressure acts at right angles to any surface in contact with the fluid.",
                "Gas pressure is caused by particles colliding with the container walls: many tiny forces over an area.",
                "Liquid pressure is caused by the weight of liquid above the point, so it increases with depth.",
                "At the same depth in the same liquid, the pressure is the same, whatever the shape of the container.",
                "Dam walls are thicker at the bottom because the pressure is greater at greater depth."
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 6,
            "content": {
              "title": "Exam tip",
              "text": "Gas pressure: mention particles colliding with the walls and the force per unit area. Liquid\npressure: mention the weight of liquid above and depth."
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 2,
              "text": "4.7 Pressure difference in a liquid"
            }
          },
          {
            "block_type": "definition",
            "page": 6,
            "content": {
              "term": "Equation",
              "text": "pressure difference = height × density × gravitational field strength\np = h × ρ × g\nRearranged: h = p ÷ (ρ g) and ρ = p ÷ (h g)"
            }
          },
          {
            "block_type": "table",
            "page": 6,
            "content": {
              "headers": [
                "Symbol",
                "Meaning",
                "Unit"
              ],
              "rows": [
                [
                  "p",
                  "pressure difference (due to the liquid)",
                  "pascal, Pa"
                ],
                [
                  "h",
                  "height (or depth) of the liquid column",
                  "metre, m"
                ],
                [
                  "ρ",
                  "density of the liquid",
                  "kg/m³"
                ],
                [
                  "g",
                  "gravitational field strength (10 N/kg on Earth)",
                  "N/kg"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 6,
            "content": {
              "items": [
                "p = hρg gives the extra pressure at depth h caused by the liquid.",
                "The total pressure at depth = atmospheric pressure + hρg (atmospheric pressure ≈ 100 000 Pa).",
                "The pressure depends on depth, density and g, not on the shape or width of the container."
              ]
            }
          },
          {
            "block_type": "list",
            "page": 7,
            "content": {
              "items": [
                "Double the depth doubles the pressure. A denser liquid gives a greater pressure at the same depth.",
                "Use the vertical depth h, measured from the surface of the liquid."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 7,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 7,
            "content": {
              "title": "Example 1 (find pressure)",
              "body": "Find the pressure due to water at a depth of 10 m. (ρ = 1000 kg/m³, g = 10 N/kg)\np = h × ρ × g = 10 × 1000 × 10 = 100 000 Pa"
            }
          },
          {
            "block_type": "worked_example",
            "page": 7,
            "content": {
              "title": "Example 2 (total pressure)",
              "body": "The atmospheric pressure is 100 000 Pa. Find the total pressure at 10 m depth in water.\ntotal = 100 000 + 100 000 = 200 000 Pa"
            }
          },
          {
            "block_type": "worked_example",
            "page": 7,
            "content": {
              "title": "Example 3 (find depth)",
              "body": "The pressure due to the water at a diver is 50 000 Pa.\nh = p ÷ (ρ g) = 50 000 ÷ (1000 × 10) = 5 m"
            }
          },
          {
            "block_type": "worked_example",
            "page": 7,
            "content": {
              "title": "Example 4 (find density)",
              "body": "A pressure of 8000 Pa is produced by a liquid column of height 0.5 m.\nρ = p ÷ (h g) = 8000 ÷ (0.5 × 10) = 1600 kg/m³"
            }
          },
          {
            "block_type": "exam_tip",
            "page": 7,
            "content": {
              "title": "Exam tip",
              "text": "Use vertical depth, density in kg/m³ and g in N/kg. Say whether the answer is the pressure due\nto the liquid or the total pressure (add atmospheric pressure)."
            }
          },
          {
            "block_type": "heading",
            "page": 8,
            "content": {
              "level": 2,
              "text": "Formula summary and common exam mistakes"
            }
          },
          {
            "block_type": "table",
            "page": 8,
            "content": {
              "headers": [
                "Quantity",
                "Equation",
                "Units"
              ],
              "rows": [
                [
                  "Density",
                  "ρ = m ÷ V",
                  "kg/m³ = kg ÷ m³"
                ],
                [
                  "Mass from density",
                  "m = ρ × V",
                  "kg"
                ],
                [
                  "Pressure",
                  "p = F ÷ A",
                  "Pa = N ÷ m²"
                ],
                [
                  "Force from pressure",
                  "F = p × A",
                  "N"
                ],
                [
                  "Pressure in a liquid",
                  "p = h × ρ × g",
                  "Pa = m × kg/m³ × N/kg"
                ],
                [
                  "Total pressure at depth",
                  "p = p(atmosphere) + hρg",
                  "Pa"
                ],
                [
                  "Temperature",
                  "K = °C + 273",
                  "K"
                ],
                [
                  "Volume of cuboid",
                  "V = l × w × h",
                  "m³"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 8,
            "content": {
              "level": 3,
              "text": "Common exam mistakes"
            }
          },
          {
            "block_type": "common_mistakes",
            "page": 8,
            "content": {
              "title": "Common exam mistakes",
              "items": [
                "Mixing units: g with m³, or cm² with N and not converting to m².",
                "Using diameter instead of radius, or forgetting that volume is π r² h for a cylinder.",
                "Forgetting to find volume by subtraction (V₂ − V₁) in the displacement method.",
                "Forgetting to subtract the mass of the container for a liquid.",
                "Using mass instead of weight (m g) as the force in p = F ÷ A.",
                "Forgetting that pressure in a fluid acts in all directions, not just downwards.",
                "Using the width of the container instead of the vertical depth in p = hρg.",
                "Writing Pa for density or kg/m³ for pressure."
              ]
            }
          }
        ],
        "formulas": [
          {
            "title": "Density",
            "equation_latex": "\\rho = \\frac{m}{V}",
            "equation_plain": "ρ = m ÷ V",
            "units_note": "kg/m³ (1 g/cm³ = 1000 kg/m³)",
            "source_page_number": 2
          },
          {
            "title": "Pressure",
            "equation_latex": "p = \\frac{F}{A}",
            "equation_plain": "p = F ÷ A",
            "units_note": "Pa = N/m²",
            "source_page_number": 4
          },
          {
            "title": "Liquid pressure difference",
            "equation_latex": "p = h \\times \\rho \\times g",
            "equation_plain": "p = h × ρ × g",
            "units_note": "Pa",
            "source_page_number": 6
          }
        ],
        "numericals": [
          {
            "title": "Total pressure at depth in water",
            "problem_statement": "Atmospheric pressure is 100 000 Pa. Find the total pressure at 10 m depth in water (ρ = 1000 kg/m³, g = 10 N/kg).",
            "formula_used": "p_total = p_atm + hρg",
            "solution_steps": [
              "p_water = 10 × 1000 × 10 = 100 000 Pa",
              "p_total = 100 000 + 100 000 = 200 000 Pa"
            ],
            "final_answer": "200 000 Pa",
            "difficulty": "easy",
            "source_page_number": 7
          }
        ],
        "practicals": [],
        "flashcards": [
          {
            "front_text": "How do you convert Kelvin to Celsius?",
            "back_text": "°C = K − 273 (and K = °C + 273)."
          }
        ],
        "questions": [
          {
            "prompt": "A block has mass 540 g and volume 200 cm³. What is its density in kg/m³?",
            "explanation": "ρ = 540 ÷ 200 = 2.7 g/cm³ = 2700 kg/m³.",
            "options": [
              {
                "label": "A",
                "text": "2.7 kg/m³",
                "is_correct": false
              },
              {
                "label": "B",
                "text": "2700 kg/m³",
                "is_correct": true
              },
              {
                "label": "C",
                "text": "270 kg/m³",
                "is_correct": false
              },
              {
                "label": "D",
                "text": "0.27 kg/m³",
                "is_correct": false
              }
            ]
          }
        ]
      },
      {
        "topic_number": "Topic 19",
        "title": "Change of State",
        "slug": "change-of-state",
        "pdf_filename": "Topic 19 - Change of State.pdf",
        "page_count": 9,
        "estimated_read_minutes": 13,
        "overview": "Internal energy (4.8P), melting, evaporation and boiling (4.9P), particle model (4.10P), temperature–time graph (4.11P), specific heat capacity ΔQ = mcΔT (4.12P–4.14P).",
        "subtopics": [
          {
            "spec_code": "4.8P–4.11P",
            "title": "Internal energy, particle model and heating curves",
            "slug": "particle-model-heating-curve"
          },
          {
            "spec_code": "4.12P–4.14P",
            "title": "Specific heat capacity",
            "slug": "specific-heat-capacity"
          }
        ],
        "blocks": [
          {
            "block_type": "important_note",
            "page": 1,
            "content": {
              "title": "Contents",
              "items": [
                "Heating and the energy stored in a system (4.8P)",
                "Melting, evaporation and boiling (4.9P)",
                "Particle model: solids, liquids and gases (4.10P)",
                "Practical: temperature–time graph (4.11P)",
                "Specific heat capacity (4.12P, 4.13P)",
                "Practical: specific heat capacity (4.14P)",
                "Formula summary and common exam mistakes"
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "4.8P Heating and the energy stored in a system"
            }
          },
          {
            "block_type": "definition",
            "page": 2,
            "content": {
              "term": "Key terms",
              "text": "Internal energy is the total energy stored by the particles of a system: the kinetic energy\n(movement) plus the potential energy (forces between the particles).\nTemperature is a measure of the average kinetic energy of the particles."
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 3,
              "text": "Why heating changes the stored energy"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 2,
            "content": {
              "items": [
                "Heating transfers energy to the system, so its internal energy increases.",
                "The energy either makes the particles move faster (kinetic energy up, so the temperature rises) or pulls the particles apart (potential energy up, so the state changes).",
                "During a change of state the energy goes into potential energy (breaking bonds), so the temperature stays constant."
              ]
            }
          },
          {
            "block_type": "table",
            "page": 2,
            "content": {
              "headers": [
                "Process",
                "What the energy does",
                "Temperature"
              ],
              "rows": [
                [
                  "Heating a solid, liquid or gas",
                  "Increases the kinetic energy of the particles",
                  "Rises"
                ],
                [
                  "Melting or boiling",
                  "Increases the potential energy (bonds weaken or break)",
                  "Constant"
                ],
                [
                  "Cooling",
                  "Particles lose kinetic energy",
                  "Falls"
                ],
                [
                  "Freezing or condensing",
                  "Energy is released as bonds form",
                  "Constant"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 2,
            "content": {
              "items": [
                "Energy is conserved: the energy transferred in equals the increase in internal energy (if none is lost).",
                "A hotter object has particles with more kinetic energy on average.",
                "The same energy input causes a bigger temperature rise in a smaller mass or in a material with a lower specific heat capacity."
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 2,
            "content": {
              "title": "Exam tip",
              "text": "Explain constant temperature during melting as: \"the energy supplied increases the potential\nenergy of the particles (breaking bonds), not their kinetic energy, so the temperature does\nnot rise\"."
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "4.9P Melting, evaporation and boiling"
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 3,
              "text": "Melting (solid to liquid)"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 2,
            "content": {
              "items": [
                "The solid is heated and its particles vibrate more.",
                "At the melting point, the particles have enough energy to break free from their fixed positions in the lattice.",
                "The particles can now move past each other: the substance is a liquid.",
                "The temperature stays constant while melting. The reverse change is freezing (at the same temperature)."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 3,
              "text": "Evaporation and boiling (liquid to gas)"
            }
          },
          {
            "block_type": "table",
            "page": 2,
            "content": {
              "headers": [
                "",
                "Evaporation",
                "Boiling"
              ],
              "rows": [
                [
                  "Where",
                  "Surface of the liquid only",
                  "Throughout the liquid (bubbles of vapour form)"
                ]
              ]
            }
          },
          {
            "block_type": "table",
            "page": 3,
            "content": {
              "headers": [
                "",
                "Evaporation",
                "Boiling"
              ],
              "rows": [
                [
                  "Temperature",
                  "At any temperature below the boiling point",
                  "Only at the boiling point"
                ],
                [
                  "How",
                  "The fastest particles at the surface have enough energy to escape",
                  "All particles gain enough energy to overcome the forces between them"
                ],
                [
                  "Speed",
                  "Slow",
                  "Fast"
                ],
                [
                  "Effect",
                  "The liquid cools (fastest particles leave)",
                  "Temperature is constant at the boiling point"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 3,
            "content": {
              "items": [
                "Evaporation is faster with a higher temperature, a larger surface area, moving air (wind) and dry air.",
                "The average kinetic energy of the particles left behind decreases, so evaporation causes cooling (for example sweating).",
                "Condensing is gas to liquid; freezing is liquid to solid.",
                "A gas particle at a surface can escape only if it moves upwards fast enough to overcome the attractive forces."
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 3,
            "content": {
              "title": "Exam tip",
              "text": "To explain evaporation: \"the most energetic particles at the surface escape, so the average\nkinetic energy of the remaining particles falls, and the liquid cools\". Do not say all the water\n\"boils\" at the surface."
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 2,
              "text": "4.10P Particle model: solids, liquids and gases"
            }
          },
          {
            "block_type": "diagram",
            "page": 3,
            "content": {
              "imageUrl": "/diagrams/change-of-state/p3-fig1.png",
              "caption": "Figure 1: Arrangement and motion of particles in solids, liquids and gases",
              "alt": "Figure 1: Arrangement and motion of particles in solids, liquids and gases"
            }
          },
          {
            "block_type": "table",
            "page": 3,
            "content": {
              "headers": [
                "",
                "Solid",
                "Liquid",
                "Gas"
              ],
              "rows": [
                [
                  "Arrangement",
                  "Regular pattern (lattice), touching",
                  "Irregular, mostly touching",
                  "Random, far apart"
                ],
                [
                  "Motion",
                  "Vibrate about fixed positions",
                  "Move around and slide past each other",
                  "Move quickly in random directions"
                ],
                [
                  "Forces between particles",
                  "Strong",
                  "Weaker",
                  "Almost none (except in collisions)"
                ],
                [
                  "Shape",
                  "Fixed",
                  "Takes the shape of the container",
                  "Fills the container"
                ],
                [
                  "Volume",
                  "Fixed",
                  "Fixed",
                  "Fills the whole container"
                ],
                [
                  "Compressible?",
                  "No",
                  "No (almost)",
                  "Yes"
                ],
                [
                  "Density",
                  "High",
                  "High (slightly lower)",
                  "Low"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 4,
            "content": {
              "items": [
                "Gas pressure is caused by particles colliding with the container walls.",
                "Heating a gas makes the particles move faster, so they collide harder and more often.",
                "A gas is easily compressed because there is a lot of space between particles.",
                "Solids, liquids and gases are the three states of matter of the same substance (for example ice, water and steam)."
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 4,
            "content": {
              "title": "Exam tip",
              "text": "Always describe both arrangement and motion. For a liquid, say \"close together but able to\nmove past each other\". For a gas, say \"far apart, moving randomly at high speed\"."
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 2,
              "text": "4.11P Practical: temperature–time graph for a change of"
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 2,
              "text": "state"
            }
          },
          {
            "block_type": "paragraph",
            "page": 4,
            "content": {
              "text": "Aim: to obtain a temperature–time graph showing the constant temperature during a change of state."
            }
          },
          {
            "block_type": "diagram",
            "page": 4,
            "content": {
              "imageUrl": "/diagrams/change-of-state/p4-fig2.png",
              "caption": "Figure 2: Apparatus (left) for the heating curve and (right) for specific heat capacity of a solid",
              "alt": "Figure 2: Apparatus (left) for the heating curve and (right) for specific heat capacity of a solid"
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Method"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 4,
            "content": {
              "items": [
                "Place crushed ice in a beaker with a thermometer.",
                "Heat the beaker with a Bunsen burner (or a heater with a constant power).",
                "Stir continuously so that the temperature is the same throughout.",
                "Record the temperature every 30 seconds until the water boils.",
                "Plot a graph of temperature (y-axis) against time (x-axis)."
              ]
            }
          },
          {
            "block_type": "diagram",
            "page": 5,
            "content": {
              "imageUrl": "/diagrams/change-of-state/p5-fig3.png",
              "caption": "Figure 3: A temperature–time graph for heating ice to steam",
              "alt": "Figure 3: A temperature–time graph for heating ice to steam"
            }
          },
          {
            "block_type": "table",
            "page": 5,
            "content": {
              "headers": [
                "Part of the graph",
                "What is happening"
              ],
              "rows": [
                [
                  "A: slope up",
                  "Solid warms. Energy increases the kinetic energy of the particles"
                ],
                [
                  "B: flat at 0 °C",
                  "Melting. Energy increases potential energy (bonds break), so the temperature is constant"
                ],
                [
                  "C: slope up",
                  "Liquid warms. Kinetic energy increases"
                ],
                [
                  "D: flat at 100 °C",
                  "Boiling. Energy overcomes the forces between particles (potential energy increases)"
                ],
                [
                  "E: slope up",
                  "Gas warms. Kinetic energy increases"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 5,
            "content": {
              "items": [
                "The flat sections are at the melting point and boiling point of the substance.",
                "The steeper the slope, the faster the temperature rises for the same power.",
                "The gas section is usually steeper than the liquid section because steam has a lower specific heat capacity and the sample may have lost mass.",
                "On cooling, the graph shows flat sections at the same temperatures as the substance freezes or condenses."
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 5,
            "content": {
              "title": "Exam tip",
              "text": "Say that thermal energy is still being supplied during the flat sections, but it is used to change\nthe state, not to raise the temperature."
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 2,
              "text": "4.12P, 4.13P Specific heat capacity"
            }
          },
          {
            "block_type": "definition",
            "page": 5,
            "content": {
              "term": "Definition",
              "text": "Specific heat capacity (c) is the energy required to change the temperature of an object by 1\n°C per kilogram of mass.\nUnit: joule per kilogram degree Celsius (J/kg °C)"
            }
          },
          {
            "block_type": "definition",
            "page": 5,
            "content": {
              "term": "Equation",
              "text": "change in thermal energy = mass × specific heat capacity × change in temperature\nΔQ = m × c × ΔT\nRearranged: c = ΔQ ÷ (m ΔT), m = ΔQ ÷ (c ΔT), ΔT = ΔQ ÷ (m c)"
            }
          },
          {
            "block_type": "table",
            "page": 6,
            "content": {
              "headers": [
                "Symbol",
                "Meaning",
                "Unit"
              ],
              "rows": [
                [
                  "ΔQ",
                  "change in thermal energy",
                  "joule, J"
                ],
                [
                  "m",
                  "mass",
                  "kilogram, kg"
                ],
                [
                  "c",
                  "specific heat capacity",
                  "J/kg °C"
                ],
                [
                  "ΔT",
                  "change in temperature (final − initial)",
                  "degree Celsius, °C"
                ]
              ]
            }
          },
          {
            "block_type": "table",
            "page": 6,
            "content": {
              "headers": [
                "Material",
                "Specific heat capacity (J/kg °C)",
                "Heats up"
              ],
              "rows": [
                [
                  "water",
                  "4200",
                  "slowest (stores a lot of energy)"
                ],
                [
                  "ice",
                  "2100",
                  "slowly"
                ],
                [
                  "aluminium",
                  "900",
                  "quite quickly"
                ],
                [
                  "iron",
                  "450",
                  "quickly"
                ],
                [
                  "copper",
                  "390",
                  "quickly"
                ],
                [
                  "lead",
                  "130",
                  "fastest"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 6,
            "content": {
              "items": [
                "Water has a very high specific heat capacity, so it takes a lot of energy to heat and releases a lot when it cools.",
                "Water is used in central heating and car cooling systems to carry energy efficiently.",
                "A large body of water (the sea) warms and cools slowly, so coastal climates are milder.",
                "ΔT = final temperature − initial temperature. A change of 1 K equals 1 °C.",
                "Convert g to kg and kJ to J before calculating."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example 1 (find energy)",
              "body": "How much energy is needed to heat 2 kg of water from 20 °C to 70 °C? (c = 4200 J/kg °C)\nΔT = 70 − 20 = 50 °C\nΔQ = m c ΔT = 2 × 4200 × 50 = 420 000 J"
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example 2 (find specific heat capacity)",
              "body": "18 000 J heats 0.5 kg of a metal from 20 °C to 60 °C.\nc = ΔQ ÷ (m ΔT) = 18 000 ÷ (0.5 × 40) = 900 J/kg °C (aluminium)"
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example 3 (find temperature change)",
              "body": "A 1.5 kg block of copper (c = 390) receives 11 700 J.\nΔT = 11 700 ÷ (1.5 × 390) = 20 °C"
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example 4 (find mass)",
              "body": "An 840 J supply raises the temperature of a liquid (c = 4200 J/kg °C) by 2 °C.\nm = 840 ÷ (4200 × 2) = 0.1 kg"
            }
          },
          {
            "block_type": "worked_example",
            "page": 7,
            "content": {
              "title": "Example 5 (using power)",
              "body": "A 2000 W kettle heats 1.5 kg of water from 20 °C to 100 °C. Find the time (ignore losses).\nΔQ = 1.5 × 4200 × 80 = 504 000 J\nt = ΔQ ÷ P = 504 000 ÷ 2000 = 252 s"
            }
          },
          {
            "block_type": "exam_tip",
            "page": 7,
            "content": {
              "title": "Exam tip",
              "text": "Write ΔT as final − initial, convert to kg, and show the substitution. If a kettle or heater is used,\nlink to E = P × t."
            }
          },
          {
            "block_type": "heading",
            "page": 7,
            "content": {
              "level": 2,
              "text": "4.14P Practical: investigating specific heat capacity"
            }
          },
          {
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "Aim: to find the specific heat capacity of a solid (metal block) and of water, using electrical heating."
            }
          },
          {
            "block_type": "heading",
            "page": 7,
            "content": {
              "level": 3,
              "text": "Method (metal block)"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 7,
            "content": {
              "items": [
                "Measure the mass m of the block on a balance.",
                "Place an electric heater and a thermometer (in a drop of oil) in the holes of the block. Wrap the block in insulation.",
                "Record the starting temperature.",
                "Switch on the heater for a time t, and record the current I and voltage V.",
                "After switching off, record the highest temperature reached. Calculate ΔT.",
                "Calculate the energy: E = V × I × t, then c = E ÷ (m ΔT)."
              ]
            }
          },
          {
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "For water, use an insulated container (calorimeter) with a lid, an immersion heater and a stirrer. Use the same equations."
            }
          },
          {
            "block_type": "table",
            "page": 7,
            "content": {
              "headers": [
                "Source of error",
                "Improvement"
              ],
              "rows": [
                [
                  "Energy lost to the surroundings (measured c is too high)",
                  "Use insulation (lagging) and a lid"
                ],
                [
                  "Temperature keeps rising after the heater is off",
                  "Record the highest temperature reached"
                ],
                [
                  "Poor thermal contact with the thermometer",
                  "Put a drop of oil in the thermometer hole"
                ],
                [
                  "Temperature not uniform in water",
                  "Stir the water"
                ],
                [
                  "Random errors",
                  "Repeat and calculate a mean; plot temperature against energy (gradient = 1 ÷ (m c))"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 7,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 7,
            "content": {
              "items": [
                "Energy supplied electrically: E = V × I × t (or P × t).",
                "If the energy loss is large, the experiment gives a c value higher than the true value.",
                "A graph of temperature against energy is a straight line through the origin if heat losses are small; gradient = 1 ÷ (m c).",
                "Use a joulemeter (if available) to measure the energy directly."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 8,
            "content": {
              "level": 3,
              "text": "Worked example"
            }
          },
          {
            "block_type": "worked_example",
            "page": 8,
            "content": {
              "title": "Example (results from the practical)",
              "body": "A 1.0 kg aluminium block is heated with a 50 W heater for 3 minutes. The temperature rises from\n20 °C to 38.5 °C.\nE = P × t = 50 × 180 = 9000 J; ΔT = 18.5 °C\nc = E ÷ (m ΔT) = 9000 ÷ (1.0 × 18.5) = 486 J/kg °C\nThis is lower than the book value (900 J/kg °C), so not all the energy raised the block's\ntemperature, or the reading was taken too early: improve with insulation and the highest\ntemperature."
            }
          },
          {
            "block_type": "exam_tip",
            "page": 8,
            "content": {
              "title": "Exam tip",
              "text": "In this experiment, energy lost to the surroundings is the main error. State the improvement\n(insulation, lid, stirring) and its effect on the result."
            }
          },
          {
            "block_type": "heading",
            "page": 9,
            "content": {
              "level": 2,
              "text": "Formula summary and common exam mistakes"
            }
          },
          {
            "block_type": "table",
            "page": 9,
            "content": {
              "headers": [
                "Relationship",
                "Equation",
                "Units"
              ],
              "rows": [
                [
                  "Change in thermal energy",
                  "ΔQ = m × c × ΔT",
                  "J = kg × J/kg °C × °C"
                ],
                [
                  "Specific heat capacity",
                  "c = ΔQ ÷ (m × ΔT)",
                  "J/kg °C"
                ],
                [
                  "Temperature change",
                  "ΔT = final − initial",
                  "°C or K"
                ],
                [
                  "Electrical energy",
                  "E = V × I × t (or P × t)",
                  "J"
                ],
                [
                  "Kelvin and Celsius",
                  "K = °C + 273",
                  "K"
                ],
                [
                  "Heating curve (flat parts)",
                  "potential energy increases, kinetic energy constant",
                  "temperature constant"
                ],
                [
                  "Heating curve (sloped parts)",
                  "kinetic energy increases",
                  "temperature rises"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 9,
            "content": {
              "level": 3,
              "text": "Common exam mistakes"
            }
          },
          {
            "block_type": "common_mistakes",
            "page": 9,
            "content": {
              "title": "Common exam mistakes",
              "items": [
                "Saying the temperature stays constant because no energy is supplied. Energy is supplied; it increases potential energy.",
                "Writing \"the particles get bigger\" when heated. Particles move faster or move further apart.",
                "Mixing up evaporation (at the surface, any temperature) and boiling (throughout, at the boiling point).",
                "Describing particles in a liquid as not touching or in a fixed pattern.",
                "Using the wrong ΔT (initial − final) or not converting g to kg.",
                "Forgetting the unit J/kg °C for specific heat capacity.",
                "Saying a high specific heat capacity means it heats up quickly. It heats up slowly.",
                "Not stating improvements (insulation, lid, stirring, oil in the thermometer hole) in the practical."
              ]
            }
          }
        ],
        "formulas": [
          {
            "title": "Specific heat capacity",
            "equation_latex": "\\Delta Q = m \\times c \\times \\Delta T",
            "equation_plain": "ΔQ = m × c × ΔT",
            "units_note": "J = kg × J/kg °C × °C",
            "source_page_number": 5
          }
        ],
        "numericals": [
          {
            "title": "Heating water",
            "problem_statement": "How much energy is needed to heat 2 kg of water from 20 °C to 70 °C? (c = 4200 J/kg °C)",
            "formula_used": "ΔQ = m c ΔT",
            "solution_steps": [
              "ΔT = 70 - 20 = 50 °C",
              "ΔQ = 2 × 4200 × 50 = 420 000 J"
            ],
            "final_answer": "420 000 J",
            "difficulty": "easy",
            "source_page_number": 6
          }
        ],
        "practicals": [],
        "flashcards": [
          {
            "front_text": "Why does evaporation cause cooling?",
            "back_text": "The most energetic particles at the surface escape, so the average kinetic energy of the remaining particles falls."
          }
        ],
        "questions": [
          {
            "prompt": "During the flat section of a heating curve at 0 °C (melting), what happens to the internal energy?",
            "explanation": "Potential energy increases (bonds break) while kinetic energy stays constant, so temperature stays constant.",
            "options": [
              {
                "label": "A",
                "text": "Kinetic energy increases, potential energy constant",
                "is_correct": false
              },
              {
                "label": "B",
                "text": "Potential energy increases, kinetic energy constant",
                "is_correct": true
              },
              {
                "label": "C",
                "text": "No energy is supplied",
                "is_correct": false
              },
              {
                "label": "D",
                "text": "Both kinetic and potential energy decrease",
                "is_correct": false
              }
            ]
          }
        ]
      }
    ]
  }
];
