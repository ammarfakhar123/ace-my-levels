// Complete verbatim extraction from Zain Ul Qamar's IGCSE Physics Lecture PDFs (Chapters 1 & 2)

export const CHAPTERS_PART_1 = [
  {
    "chapter_number": 1,
    "title": "Forces and Motion",
    "slug": "forces-and-motion",
    "summary": "SI units, distance-time and velocity-time graphs, acceleration, forces, Hooke’s law, stopping distance, terminal velocity, momentum, Newton’s third law, and moments.",
    "topics": [
      {
        "topic_number": "Topic 1",
        "title": "Units, Movement and Position",
        "slug": "units-movement-and-position",
        "pdf_filename": "Topic 1 - Units, Movement and Position.pdf",
        "page_count": 19,
        "estimated_read_minutes": 18,
        "overview": "SI units (1.1, 1.2P), distance–time graphs (1.3), average speed (1.4), practical motion investigation (1.5), acceleration (1.6), velocity–time graphs (1.7–1.9), and v² = u² + 2as (1.10).",
        "subtopics": [
          {
            "spec_code": "1.1, 1.2P",
            "title": "Units",
            "slug": "units"
          },
          {
            "spec_code": "1.3",
            "title": "Plot and explain distance–time graphs",
            "slug": "distance-time-graphs"
          },
          {
            "spec_code": "1.4",
            "title": "Average speed",
            "slug": "average-speed"
          },
          {
            "spec_code": "1.5",
            "title": "Practical: Investigate the motion of everyday objects",
            "slug": "practical-motion"
          },
          {
            "spec_code": "1.6",
            "title": "Acceleration",
            "slug": "acceleration"
          },
          {
            "spec_code": "1.7",
            "title": "Plot and explain velocity–time graphs",
            "slug": "velocity-time-graphs"
          },
          {
            "spec_code": "1.8",
            "title": "Determine acceleration from the gradient of a v–t graph",
            "slug": "acceleration-gradient"
          },
          {
            "spec_code": "1.9",
            "title": "Determine distance travelled from the area under a v–t graph",
            "slug": "distance-area-vt"
          },
          {
            "spec_code": "1.10",
            "title": "Equation: v² = u² + 2as",
            "slug": "equation-v2-u2-2as"
          }
        ],
        "blocks": [
          {
            "block_type": "important_note",
            "page": 1,
            "content": {
              "title": "Contents",
              "items": [
                "Units",
                "Distance–time graphs",
                "Average speed",
                "Practical: motion of everyday objects",
                "Acceleration",
                "Velocity–time graphs",
                "Acceleration from the gradient",
                "Distance from the area under a v–t graph",
                "Equation v² = u² + 2as",
                "Formula summary and common exam mistakes"
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "1.1 and 1.2P Units"
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 3,
              "text": "SI units to know"
            }
          },
          {
            "block_type": "table",
            "page": 2,
            "content": {
              "headers": [
                "Quantity",
                "Unit name",
                "Symbol"
              ],
              "rows": [
                [
                  "Mass",
                  "kilogram",
                  "kg"
                ],
                [
                  "Distance / length / displacement",
                  "metre",
                  "m"
                ],
                [
                  "Time",
                  "second",
                  "s"
                ],
                [
                  "Speed / velocity",
                  "metre per second",
                  "m/s"
                ],
                [
                  "Acceleration",
                  "metre per second squared",
                  "m/s²"
                ],
                [
                  "Force / weight",
                  "newton",
                  "N"
                ],
                [
                  "Gravitational field strength",
                  "newton per kilogram",
                  "N/kg"
                ],
                [
                  "Moment of a force (1.2P)",
                  "newton metre",
                  "Nm"
                ],
                [
                  "Momentum (1.2P)",
                  "kilogram metre per second",
                  "kg m/s"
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
                "The newton is the force that gives a 1 kg mass an acceleration of 1 m/s². So 1 N = 1 kg m/s².",
                "m/s² means “change in speed (m/s) every second”.",
                "N/kg is the force on each kilogram of mass. On Earth, g ≈ 10 N/kg (also written 9.8 N/kg).",
                "Nm is force × perpendicular distance from the pivot (moment = F × d).",
                "kg m/s is mass × velocity (momentum = m × v)."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 3,
              "text": "Unit conversions (common exam trap)"
            }
          },
          {
            "block_type": "table",
            "page": 2,
            "content": {
              "headers": [
                "Convert",
                "Rule"
              ],
              "rows": [
                [
                  "km → m",
                  "× 1000"
                ],
                [
                  "m → km",
                  "÷ 1000"
                ],
                [
                  "minutes → s",
                  "× 60"
                ],
                [
                  "hours → s",
                  "× 3600"
                ],
                [
                  "km/h → m/s",
                  "÷ 3.6"
                ],
                [
                  "m/s → km/h",
                  "× 3.6"
                ],
                [
                  "cm → m",
                  "÷ 100"
                ],
                [
                  "g → kg",
                  "÷ 1000"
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
              "title": "Example 1",
              "body": "Convert 72 km/h to m/s.\n72 ÷ 3.6 = 20 m/s"
            }
          },
          {
            "block_type": "worked_example",
            "page": 2,
            "content": {
              "title": "Example 2",
              "body": "Convert 15 m/s to km/h.\n15 × 3.6 = 54 km/h"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 3",
              "body": "A student walks for 25 minutes. Time in seconds = 25 × 60 = 1500 s"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 4",
              "body": "A 350 g trolley has mass 350 ÷ 1000 = 0.35 kg"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 5 (Nm)",
              "body": "A 20 N force acts 0.5 m from a pivot.\nMoment = 20 × 0.5 = 10 Nm"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 6 (kg m/s)",
              "body": "A 1200 kg car travels at 15 m/s.\nMomentum = 1200 × 15 = 18 000 kg m/s"
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 2,
              "text": "1.3 Plot and explain distance–time graphs"
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "How to plot"
            }
          },
          {
            "block_type": "list",
            "page": 4,
            "content": {
              "items": [
                "Time on the x-axis (independent variable), distance on the y-axis.",
                "Choose a scale that uses more than half of the grid. Label both axes with units.",
                "Plot points with a sharp pencil (small crosses), then draw a ruler line for straight sections or a smooth curve where the points show one."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "How to read the graph"
            }
          },
          {
            "block_type": "diagram",
            "page": 4,
            "content": {
              "imageUrl": "/diagrams/units-movement-and-position/p4-fig1.png",
              "caption": "Figure 1: Shapes of distance–time graphs",
              "alt": "Figure 1: Shapes of distance–time graphs"
            }
          },
          {
            "block_type": "table",
            "page": 4,
            "content": {
              "headers": [
                "Shape of line",
                "Meaning"
              ],
              "rows": [
                [
                  "Straight line sloping up",
                  "Constant speed"
                ],
                [
                  "Steeper straight line",
                  "Higher speed"
                ],
                [
                  "Horizontal line",
                  "Stationary (speed = 0)"
                ],
                [
                  "Curve getting steeper",
                  "Accelerating"
                ],
                [
                  "Curve getting flatter",
                  "Decelerating"
                ],
                [
                  "Line sloping down",
                  "Moving back toward the start"
                ]
              ]
            }
          },
          {
            "block_type": "definition",
            "page": 4,
            "content": {
              "term": "Gradient = speed",
              "text": "speed = gradient = change in distance ÷ change in time"
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Finding a gradient"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 4,
            "content": {
              "items": [
                "Draw a large right-angled triangle on the line.",
                "Read the vertical side (Δd) and the horizontal side (Δt).",
                "Divide: speed = Δd ÷ Δt."
              ]
            }
          },
          {
            "block_type": "paragraph",
            "page": 4,
            "content": {
              "text": "For a curve, draw a tangent at the point and find the gradient of the tangent. This gives the speed at that instant."
            }
          },
          {
            "block_type": "diagram",
            "page": 5,
            "content": {
              "imageUrl": "/diagrams/units-movement-and-position/p5-fig2.png",
              "caption": "Figure 2: Finding speed from the gradient",
              "alt": "Figure 2: Finding speed from the gradient"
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
              "title": "Example 1 (constant speed)",
              "body": "A line goes from (0 s, 0 m) to (8 s, 40 m).\nSpeed = 40 ÷ 8 = 5 m/s"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 2 (multi-stage journey)",
              "body": "A student's journey:\n0–20 s: moves from 0 m to 30 m. Speed = 30 ÷ 20 = 1.5 m/s\n20–50 s: stays at 30 m. Stationary (0 m/s)\n50–80 s: returns from 30 m to 0 m. Speed = 30 ÷ 30 = 1 m/s back to the start\nTotal distance travelled = 30 + 30 = 60 m. Final displacement = 0 m."
            }
          },
          {
            "block_type": "diagram",
            "page": 5,
            "content": {
              "imageUrl": "/diagrams/units-movement-and-position/p5-fig3.png",
              "caption": "Figure 3: Student's journey (Example 2)",
              "alt": "Figure 3: Student's journey (Example 2)"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 3 (comparing two objects)",
              "body": "Line A reaches 60 m in 10 s. Line B reaches 60 m in 20 s.\nA: 60 ÷ 10 = 6 m/s. B: 60 ÷ 20 = 3 m/s. A is steeper, so A is twice as fast."
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 4 (explain a curve)",
              "body": "The line gets steeper over time, so the gradient (speed) is increasing, which means the\nobject is accelerating."
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 2,
              "text": "1.4 Average speed"
            }
          },
          {
            "block_type": "definition",
            "page": 6,
            "content": {
              "term": "Equation",
              "text": "average speed = distance moved ÷ time taken\nv = s ÷ t Rearranged: s = v × t and t = s ÷ v"
            }
          },
          {
            "block_type": "diagram",
            "page": 6,
            "content": {
              "imageUrl": "/diagrams/units-movement-and-position/p6-fig4.png",
              "caption": "Figure 4: Speed–distance–time triangle",
              "alt": "Figure 4: Speed–distance–time triangle"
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
                "Average speed uses the total distance and the total time.",
                "Speed is a scalar (size only). Velocity is a vector (size and direction).",
                "Always convert to m and s before substituting."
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
              "title": "Example 1 (find speed)",
              "body": "A car travels 150 m in 12 s.\nv = 150 ÷ 12 = 12.5 m/s"
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example 2 (find distance)",
              "body": "A cyclist rides at 6 m/s for 5 minutes.\nt = 5 × 60 = 300 s. s = 6 × 300 = 1800 m"
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example 3 (find time)",
              "body": "Sound travels 1020 m at 340 m/s.\nt = 1020 ÷ 340 = 3 s"
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example 4 (whole journey)",
              "body": "A runner covers 400 m in 50 s, then 600 m in 100 s.\nTotal distance = 1000 m. Total time = 150 s.\nAverage speed = 1000 ÷ 150 = 6.67 m/s\nDo not average 8 m/s and 6 m/s."
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example 5 (unit conversion)",
              "body": "A train travels 90 km in 1.5 hours.\ns = 90 000 m, t = 5400 s. v = 90 000 ÷ 5400 = 16.7 m/s (or 60 km/h)"
            }
          },
          {
            "block_type": "worked_example",
            "page": 7,
            "content": {
              "title": "Example 6 (journey with a stop)",
              "body": "A bus travels 3 km in 10 minutes, waits 5 minutes, then travels 2 km in 5 minutes.\nTotal distance = 5000 m. Total time = 20 min = 1200 s.\nAverage speed = 5000 ÷ 1200 = 4.17 m/s\nThe waiting time counts in the total time."
            }
          },
          {
            "block_type": "heading",
            "page": 8,
            "content": {
              "level": 2,
              "text": "1.5 Practical: Investigate the motion of everyday objects"
            }
          },
          {
            "block_type": "heading",
            "page": 8,
            "content": {
              "level": 3,
              "text": "Investigation A: toy car on a ramp"
            }
          },
          {
            "block_type": "paragraph",
            "page": 8,
            "content": {
              "text": "Aim: Find how the average speed of a toy car depends on the height (slope) of a ramp."
            }
          },
          {
            "block_type": "paragraph",
            "page": 8,
            "content": {
              "text": "Apparatus: ramp, toy car, books or clamp stand, metre rule, stopwatch (or light gates and data logger), masking tape."
            }
          },
          {
            "block_type": "diagram",
            "page": 8,
            "content": {
              "imageUrl": "/diagrams/units-movement-and-position/p8-fig5.png",
              "caption": "Figure 5: Practical set-up",
              "alt": "Figure 5: Practical set-up"
            }
          },
          {
            "block_type": "heading",
            "page": 8,
            "content": {
              "level": 3,
              "text": "Variables"
            }
          },
          {
            "block_type": "table",
            "page": 8,
            "content": {
              "headers": [
                "Type",
                "Variable"
              ],
              "rows": [
                [
                  "Independent",
                  "Height of the ramp"
                ],
                [
                  "Dependent",
                  "Average speed of the car"
                ],
                [
                  "Control",
                  "Same car, same ramp surface, same start line, same release method, same distance"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 8,
            "content": {
              "level": 3,
              "text": "Method"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 8,
            "content": {
              "items": [
                "Set the ramp at a fixed height. Mark a start line and a finish line with masking tape.",
                "Measure the distance between the lines with the metre rule.",
                "Release the car (do not push) from the start line and start the stopwatch.",
                "Stop the stopwatch when the front of the car crosses the finish line.",
                "Repeat 3 times and calculate the mean time.",
                "Calculate average speed = distance ÷ mean time.",
                "Increase the ramp height and repeat."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 8,
            "content": {
              "level": 3,
              "text": "Sample results (distance = 1.00 m)"
            }
          },
          {
            "block_type": "table",
            "page": 8,
            "content": {
              "headers": [
                "Height (cm)",
                "t₁ (s)",
                "t₂ (s)",
                "t₃ (s)",
                "Mean t (s)",
                "Speed (m/s)"
              ],
              "rows": [
                [
                  "5",
                  "2.10",
                  "2.04",
                  "2.06",
                  "2.07",
                  "0.48"
                ],
                [
                  "10",
                  "1.52",
                  "1.48",
                  "1.50",
                  "1.50",
                  "0.67"
                ],
                [
                  "15",
                  "1.21",
                  "1.19",
                  "1.20",
                  "1.20",
                  "0.83"
                ]
              ]
            }
          },
          {
            "block_type": "paragraph",
            "page": 8,
            "content": {
              "text": "Conclusion: A higher ramp gives a greater average speed."
            }
          },
          {
            "block_type": "heading",
            "page": 9,
            "content": {
              "level": 3,
              "text": "Investigation B: tennis ball dropped from a height"
            }
          },
          {
            "block_type": "diagram",
            "page": 9,
            "content": {
              "imageUrl": "/diagrams/units-movement-and-position/p9-fig6.png",
              "caption": "Figure 6: Tennis ball drop",
              "alt": "Figure 6: Tennis ball drop"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 9,
            "content": {
              "items": [
                "Fix a metre rule vertically against a wall. Drop the ball from a measured height (for example 2.0 m).",
                "Time the fall with a stopwatch, repeat 3 times and find the mean.",
                "Average speed = height ÷ mean time. For a 2.0 m drop taking 0.64 s: 2.0 ÷ 0.64 = 3.1 m/s.",
                "The ball's speed increases throughout the fall, so it is accelerating. Average speed is not the same as the speed on impact."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 9,
            "content": {
              "level": 3,
              "text": "Sources of error and improvements"
            }
          },
          {
            "block_type": "table",
            "page": 9,
            "content": {
              "headers": [
                "Problem",
                "Improvement"
              ],
              "rows": [
                [
                  "Human reaction time (about 0.2 s)",
                  "Use light gates and a data logger"
                ],
                [
                  "Short distance makes reaction time a large percentage",
                  "Use a longer distance"
                ],
                [
                  "Random errors",
                  "Repeat and take a mean, ignore anomalies"
                ],
                [
                  "Parallax when reading the rule",
                  "Read at eye level"
                ],
                [
                  "Car veers off the track",
                  "Use a guide rail or a straight channel"
                ],
                [
                  "Different release each time",
                  "Release using a ruler held at the start line"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 9,
            "content": {
              "level": 3,
              "text": "Safety"
            }
          },
          {
            "block_type": "list",
            "page": 9,
            "content": {
              "items": [
                "Keep the floor clear so no one trips on falling objects.",
                "Do not stand under the dropping ball."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 10,
            "content": {
              "level": 2,
              "text": "1.6 Acceleration"
            }
          },
          {
            "block_type": "paragraph",
            "page": 10,
            "content": {
              "text": "Acceleration is the rate of change of velocity."
            }
          },
          {
            "block_type": "definition",
            "page": 10,
            "content": {
              "term": "Equation",
              "text": "acceleration = change in velocity ÷ time taken\na = (v − u) ÷ t\nRearranged: v = u + at t = (v − u) ÷ a"
            }
          },
          {
            "block_type": "table",
            "page": 10,
            "content": {
              "headers": [
                "Symbol",
                "Meaning",
                "Unit"
              ],
              "rows": [
                [
                  "a",
                  "acceleration",
                  "m/s²"
                ],
                [
                  "v",
                  "final velocity",
                  "m/s"
                ],
                [
                  "u",
                  "initial velocity",
                  "m/s"
                ],
                [
                  "t",
                  "time taken",
                  "s"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 10,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 10,
            "content": {
              "items": [
                "Positive a: speeding up. Negative a: slowing down (deceleration).",
                "a = 0 means constant velocity (not necessarily at rest).",
                "An acceleration of 3 m/s² means the velocity increases by 3 m/s every second.",
                "A change of direction at constant speed is also an acceleration, because velocity changes."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 10,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 10,
            "content": {
              "title": "Example 1 (speeding up)",
              "body": "A car goes from 5 m/s to 25 m/s in 8 s.\na = (25 − 5) ÷ 8 = 2.5 m/s²"
            }
          },
          {
            "block_type": "worked_example",
            "page": 10,
            "content": {
              "title": "Example 2 (from rest)",
              "body": "A sprinter reaches 9 m/s from rest in 3 s.\na = (9 − 0) ÷ 3 = 3 m/s²"
            }
          },
          {
            "block_type": "worked_example",
            "page": 10,
            "content": {
              "title": "Example 3 (braking)",
              "body": "A car slows from 30 m/s to rest in 6 s.\na = (0 − 30) ÷ 6 = −5 m/s² (a deceleration of 5 m/s²)"
            }
          },
          {
            "block_type": "worked_example",
            "page": 10,
            "content": {
              "title": "Example 4 (find final velocity)",
              "body": "A cyclist at 4 m/s accelerates at 1.5 m/s² for 6 s.\nv = u + at = 4 + (1.5 × 6) = 13 m/s"
            }
          },
          {
            "block_type": "worked_example",
            "page": 10,
            "content": {
              "title": "Example 5 (find time)",
              "body": "A rocket accelerates from 100 m/s to 400 m/s at 50 m/s².\nt = (400 − 100) ÷ 50 = 6 s"
            }
          },
          {
            "block_type": "worked_example",
            "page": 11,
            "content": {
              "title": "Example 6 (unit conversion)",
              "body": "A train accelerates from 0 to 72 km/h in 40 s.\n72 km/h = 20 m/s. a = 20 ÷ 40 = 0.5 m/s²"
            }
          },
          {
            "block_type": "worked_example",
            "page": 11,
            "content": {
              "title": "Example 7 (free fall)",
              "body": "A stone dropped from rest falls with a = 10 m/s².\nAfter 3 s: v = 0 + 10 × 3 = 30 m/s"
            }
          },
          {
            "block_type": "heading",
            "page": 12,
            "content": {
              "level": 2,
              "text": "1.7 Plot and explain velocity–time graphs"
            }
          },
          {
            "block_type": "heading",
            "page": 12,
            "content": {
              "level": 3,
              "text": "How to plot"
            }
          },
          {
            "block_type": "list",
            "page": 12,
            "content": {
              "items": [
                "Time on the x-axis, velocity on the y-axis, with units on both.",
                "Plot points, then join with straight lines (constant acceleration) or a smooth curve (changing acceleration)."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 12,
            "content": {
              "level": 3,
              "text": "How to read the graph"
            }
          },
          {
            "block_type": "diagram",
            "page": 12,
            "content": {
              "imageUrl": "/diagrams/units-movement-and-position/p12-fig7.png",
              "caption": "Figure 7: Shapes of velocity–time graphs",
              "alt": "Figure 7: Shapes of velocity–time graphs"
            }
          },
          {
            "block_type": "table",
            "page": 12,
            "content": {
              "headers": [
                "Shape of line",
                "Meaning"
              ],
              "rows": [
                [
                  "Horizontal line above the axis",
                  "Constant velocity, a = 0"
                ],
                [
                  "Straight line sloping up",
                  "Constant acceleration"
                ],
                [
                  "Straight line sloping down",
                  "Constant deceleration"
                ],
                [
                  "Line along the time axis (v = 0)",
                  "Stationary"
                ],
                [
                  "Line crossing below the axis",
                  "Moving in the opposite direction"
                ],
                [
                  "Steeper line",
                  "Larger acceleration"
                ],
                [
                  "Curve getting steeper",
                  "Acceleration is increasing"
                ],
                [
                  "Curve getting flatter",
                  "Acceleration is decreasing"
                ]
              ]
            }
          },
          {
            "block_type": "worked_example",
            "page": 12,
            "content": {
              "title": "Example (explain a graph)",
              "body": "A car's v–t graph:\n0–10 s: straight line from 0 to 20 m/s: constant acceleration\n10–30 s: horizontal at 20 m/s: constant velocity\n30–40 s: straight line from 20 m/s to 0: constant deceleration to a stop"
            }
          },
          {
            "block_type": "common_mistakes",
            "page": 13,
            "content": {
              "title": "Common mistake",
              "text": "A horizontal line on a v–t graph means constant velocity, not “stationary”. On a d–t graph\na horizontal line means stationary."
            }
          },
          {
            "block_type": "heading",
            "page": 13,
            "content": {
              "level": 3,
              "text": "Comparison of the two graphs"
            }
          },
          {
            "block_type": "table",
            "page": 13,
            "content": {
              "headers": [
                "Feature",
                "Distance–time",
                "Velocity–time"
              ],
              "rows": [
                [
                  "Gradient",
                  "speed",
                  "acceleration"
                ],
                [
                  "Area under line",
                  "not used",
                  "distance"
                ],
                [
                  "Horizontal line",
                  "stationary",
                  "constant velocity"
                ],
                [
                  "Straight sloping line",
                  "constant speed",
                  "constant acceleration"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 14,
            "content": {
              "level": 2,
              "text": "1.8 Determine acceleration from the gradient of a v–t"
            }
          },
          {
            "block_type": "heading",
            "page": 14,
            "content": {
              "level": 2,
              "text": "graph"
            }
          },
          {
            "block_type": "definition",
            "page": 14,
            "content": {
              "term": "Equation",
              "text": "acceleration = gradient = change in velocity ÷ change in time = Δv ÷ Δt"
            }
          },
          {
            "block_type": "heading",
            "page": 14,
            "content": {
              "level": 3,
              "text": "Method"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 14,
            "content": {
              "items": [
                "Choose two points far apart on the straight line.",
                "Draw a right-angled triangle.",
                "Read Δv (vertical) and Δt (horizontal).",
                "Divide Δv by Δt and give the unit m/s²."
              ]
            }
          },
          {
            "block_type": "paragraph",
            "page": 14,
            "content": {
              "text": "For a curve, draw a tangent at the required time and find the gradient of the tangent."
            }
          },
          {
            "block_type": "diagram",
            "page": 14,
            "content": {
              "imageUrl": "/diagrams/units-movement-and-position/p14-fig8.png",
              "caption": "Figure 8: Acceleration from the gradient (Example 2)",
              "alt": "Figure 8: Acceleration from the gradient (Example 2)"
            }
          },
          {
            "block_type": "heading",
            "page": 14,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 14,
            "content": {
              "title": "Example 1",
              "body": "The line goes from (0 s, 0 m/s) to (4 s, 12 m/s).\na = 12 ÷ 4 = 3 m/s²"
            }
          },
          {
            "block_type": "worked_example",
            "page": 14,
            "content": {
              "title": "Example 2 (not starting from zero)",
              "body": "The line goes from (2 s, 6 m/s) to (8 s, 24 m/s).\na = (24 − 6) ÷ (8 − 2) = 18 ÷ 6 = 3 m/s²"
            }
          },
          {
            "block_type": "worked_example",
            "page": 14,
            "content": {
              "title": "Example 3 (deceleration)",
              "body": "The line goes from (0 s, 20 m/s) to (5 s, 0 m/s).\na = (0 − 20) ÷ 5 = −4 m/s² (a deceleration of 4 m/s²)"
            }
          },
          {
            "block_type": "worked_example",
            "page": 14,
            "content": {
              "title": "Example 4 (comparing)",
              "body": "Line P goes 0 to 10 m/s in 5 s (a = 2 m/s²). Line Q goes 0 to 10 m/s in 2 s (a = 5 m/s²).\nQ is steeper and has the larger acceleration."
            }
          },
          {
            "block_type": "heading",
            "page": 15,
            "content": {
              "level": 2,
              "text": "1.9 Determine distance travelled from the area under a v–t"
            }
          },
          {
            "block_type": "heading",
            "page": 15,
            "content": {
              "level": 2,
              "text": "graph"
            }
          },
          {
            "block_type": "definition",
            "page": 15,
            "content": {
              "term": "Rule",
              "text": "distance travelled = area between the line and the time axis"
            }
          },
          {
            "block_type": "diagram",
            "page": 15,
            "content": {
              "imageUrl": "/diagrams/units-movement-and-position/p15-fig9.png",
              "caption": "Figure 9: Area formulae",
              "alt": "Figure 9: Area formulae"
            }
          },
          {
            "block_type": "paragraph",
            "page": 15,
            "content": {
              "text": "Split the graph into simple shapes, find each area, then add. On grid graphs you can count squares and multiply by the value of one square."
            }
          },
          {
            "block_type": "heading",
            "page": 15,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 15,
            "content": {
              "title": "Example 1 (rectangle)",
              "body": "A car travels at 15 m/s for 20 s.\nDistance = 15 × 20 = 300 m"
            }
          },
          {
            "block_type": "worked_example",
            "page": 15,
            "content": {
              "title": "Example 2 (triangle)",
              "body": "A car accelerates from rest to 12 m/s in 6 s.\nDistance = ½ × 6 × 12 = 36 m"
            }
          },
          {
            "block_type": "worked_example",
            "page": 15,
            "content": {
              "title": "Example 3 (train journey)",
              "body": "A train accelerates from 0 to 10 m/s in 5 s, travels at 10 m/s for 10 s, then slows to rest in\n5 s.\nTriangle A: ½ × 5 × 10 = 25 m\nRectangle B: 10 × 10 = 100 m\nTriangle C: ½ × 5 × 10 = 25 m\nTotal = 150 m"
            }
          },
          {
            "block_type": "diagram",
            "page": 16,
            "content": {
              "imageUrl": "/diagrams/units-movement-and-position/p16-fig10.png",
              "caption": "Figure 10: Area under a v–t graph (Example 3)",
              "alt": "Figure 10: Area under a v–t graph (Example 3)"
            }
          },
          {
            "block_type": "worked_example",
            "page": 16,
            "content": {
              "title": "Example 4 (trapezium)",
              "body": "A car's speed rises from 4 m/s to 10 m/s in 5 s.\nDistance = ½ × (4 + 10) × 5 = 35 m"
            }
          },
          {
            "block_type": "worked_example",
            "page": 16,
            "content": {
              "title": "Example 5 (full problem)",
              "body": "A cyclist's v–t graph: 0–4 s rises 0 to 8 m/s; 4–10 s constant at 8 m/s; 10–12 s falls to 0.\nAcceleration 0–4 s: 8 ÷ 4 = 2 m/s²\nDistance 0–4 s: ½ × 4 × 8 = 16 m\nDistance 4–10 s: 8 × 6 = 48 m\nDistance 10–12 s: ½ × 2 × 8 = 8 m\nTotal distance = 72 m\nAverage speed = 72 ÷ 12 = 6 m/s"
            }
          },
          {
            "block_type": "diagram",
            "page": 16,
            "content": {
              "imageUrl": "/diagrams/units-movement-and-position/p16-fig11.png",
              "caption": "Figure 11: Cyclist (Example 5)",
              "alt": "Figure 11: Cyclist (Example 5)"
            }
          },
          {
            "block_type": "heading",
            "page": 17,
            "content": {
              "level": 2,
              "text": "1.10 Equation: v² = u² + 2as"
            }
          },
          {
            "block_type": "definition",
            "page": 17,
            "content": {
              "term": "Equation",
              "text": "(final speed)² = (initial speed)² + (2 × acceleration × distance moved)\nv² = u² + 2as"
            }
          },
          {
            "block_type": "table",
            "page": 17,
            "content": {
              "headers": [
                "Symbol",
                "Meaning",
                "Unit"
              ],
              "rows": [
                [
                  "v",
                  "final speed",
                  "m/s"
                ],
                [
                  "u",
                  "initial speed",
                  "m/s"
                ],
                [
                  "a",
                  "acceleration",
                  "m/s²"
                ],
                [
                  "s",
                  "distance moved",
                  "m"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 17,
            "content": {
              "level": 3,
              "text": "When to use it"
            }
          },
          {
            "block_type": "paragraph",
            "page": 17,
            "content": {
              "text": "Use it when the time is not given or not needed."
            }
          },
          {
            "block_type": "heading",
            "page": 17,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 17,
            "content": {
              "items": [
                "Starting from rest: u = 0. Coming to a stop: v = 0.",
                "For deceleration, a is negative.",
                "After finding v², take the square root. Do not forget this step.",
                "Rearranged: a = (v² − u²) ÷ 2s and s = (v² − u²) ÷ 2a"
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 17,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 17,
            "content": {
              "title": "Example 1 (from rest)",
              "body": "A car accelerates at 3 m/s² over 24 m from rest.\nv² = 0² + 2 × 3 × 24 = 144\nv = √144 = 12 m/s"
            }
          },
          {
            "block_type": "worked_example",
            "page": 17,
            "content": {
              "title": "Example 2 (braking distance)",
              "body": "A car at 20 m/s brakes with a deceleration of 5 m/s² until it stops.\n0² = 20² + 2 × (−5) × s\n0 = 400 − 10s\ns = 40 m"
            }
          },
          {
            "block_type": "worked_example",
            "page": 17,
            "content": {
              "title": "Example 3 (find acceleration)",
              "body": "A cyclist goes from 4 m/s to 10 m/s over 21 m.\n10² = 4² + 2 × a × 21\n100 = 16 + 42a\na = 84 ÷ 42 = 2 m/s²"
            }
          },
          {
            "block_type": "worked_example",
            "page": 17,
            "content": {
              "title": "Example 4 (free fall)",
              "body": "A ball dropped from rest falls 20 m (a = 10 m/s²).\nv² = 0 + 2 × 10 × 20 = 400\nv = 20 m/s"
            }
          },
          {
            "block_type": "worked_example",
            "page": 18,
            "content": {
              "title": "Example 5 (stopping distance and speed)",
              "body": "Doubling the speed of a car. At 10 m/s with a = −5 m/s²: s = 100 ÷ 10 = 10 m.\nAt 20 m/s: s = 400 ÷ 10 = 40 m.\nDoubling the speed makes the braking distance four times greater, because s ∝ v²."
            }
          },
          {
            "block_type": "diagram",
            "page": 18,
            "content": {
              "imageUrl": "/diagrams/units-movement-and-position/p18-fig12.png",
              "caption": "Figure 12: Braking distance against initial speed",
              "alt": "Figure 12: Braking distance against initial speed"
            }
          },
          {
            "block_type": "worked_example",
            "page": 18,
            "content": {
              "title": "Example 6 (launch)",
              "body": "A rocket sled reaches 80 m/s from rest over 400 m.\n80² = 0 + 2 × a × 400\n6400 = 800a\na = 8 m/s²"
            }
          },
          {
            "block_type": "heading",
            "page": 19,
            "content": {
              "level": 2,
              "text": "Formula summary and common exam mistakes"
            }
          },
          {
            "block_type": "table",
            "page": 19,
            "content": {
              "headers": [
                "Relationship",
                "Equation"
              ],
              "rows": [
                [
                  "Average speed",
                  "v = s ÷ t"
                ],
                [
                  "Acceleration",
                  "a = (v − u) ÷ t"
                ],
                [
                  "Motion equation",
                  "v² = u² + 2as"
                ],
                [
                  "Moment",
                  "M = F × d (Nm)"
                ],
                [
                  "Momentum",
                  "p = m × v (kg m/s)"
                ],
                [
                  "d–t graph gradient",
                  "speed"
                ],
                [
                  "v–t graph gradient",
                  "acceleration"
                ],
                [
                  "v–t graph area",
                  "distance"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 19,
            "content": {
              "level": 3,
              "text": "Common exam mistakes"
            }
          },
          {
            "block_type": "common_mistakes",
            "page": 19,
            "content": {
              "title": "Common exam mistakes",
              "items": [
                "Not converting km/h, minutes or grams before calculating.",
                "Averaging two speeds instead of using total distance ÷ total time.",
                "Writing a deceleration as a positive value in v² = u² + 2as.",
                "Forgetting the square root after finding v².",
                "Confusing a horizontal line on a d–t graph (stationary) with a v–t graph (constant velocity).",
                "Missing units or giving the wrong unit (m/s instead of m/s²)."
              ]
            }
          }
        ],
        "formulas": [
          {
            "title": "Average speed",
            "equation_latex": "v = \\frac{s}{t}",
            "equation_plain": "v = s ÷ t",
            "units_note": "m/s = m ÷ s",
            "source_page_number": 6
          },
          {
            "title": "Acceleration",
            "equation_latex": "a = \\frac{v - u}{t}",
            "equation_plain": "a = (v - u) ÷ t",
            "units_note": "m/s²",
            "source_page_number": 10
          },
          {
            "title": "Motion equation (no time)",
            "equation_latex": "v^2 = u^2 + 2as",
            "equation_plain": "v² = u² + 2as",
            "units_note": "v, u in m/s; a in m/s²; s in m",
            "source_page_number": 17
          }
        ],
        "numericals": [
          {
            "title": "Braking distance with deceleration",
            "problem_statement": "A car at 20 m/s brakes with a deceleration of 5 m/s² until it stops. Calculate the braking distance.",
            "formula_used": "v² = u² + 2as",
            "solution_steps": [
              "u = 20 m/s, v = 0 m/s, a = -5 m/s²",
              "0² = 20² + 2 × (-5) × s",
              "0 = 400 - 10s",
              "s = 400 ÷ 10 = 40 m"
            ],
            "final_answer": "40 m",
            "difficulty": "medium",
            "source_page_number": 17
          }
        ],
        "practicals": [
          {
            "title": "1.5 Practical: Investigate the motion of everyday objects",
            "aim": "Investigation A: Find how the average speed of a toy car depends on the height (slope) of a ramp. Investigation B: Tennis ball dropped from a height.",
            "apparatus": [
              "ramp",
              "toy car",
              "books or clamp stand",
              "metre rule",
              "stopwatch (or light gates and data logger)",
              "masking tape"
            ],
            "variables_json": {
              "independent": "Height of the ramp",
              "dependent": "Average speed of the car",
              "control": "Same car, same ramp surface, same start line, same release method, same distance"
            },
            "method_steps": [
              "Set the ramp at a fixed height. Mark a start line and a finish line with masking tape.",
              "Measure the distance between the lines with the metre rule.",
              "Release the car (do not push) from the start line and start the stopwatch.",
              "Stop the stopwatch when the front of the car crosses the finish line.",
              "Repeat 3 times and calculate the mean time.",
              "Calculate average speed = distance ÷ mean time.",
              "Increase the ramp height and repeat."
            ],
            "errors_improvements": [
              {
                "problem": "Human reaction time (about 0.2 s)",
                "improvement": "Use light gates and a data logger"
              },
              {
                "problem": "Parallax when reading the rule",
                "improvement": "Read at eye level"
              },
              {
                "problem": "Car veers off the track",
                "improvement": "Use a guide rail or a straight channel"
              }
            ],
            "safety_notes": [
              "Keep the floor clear so no one trips on falling objects.",
              "Do not stand under the dropping ball."
            ],
            "source_page_number": 8
          }
        ],
        "flashcards": [
          {
            "front_text": "What does the gradient of a distance–time graph represent?",
            "back_text": "Speed (change in distance ÷ change in time)."
          },
          {
            "front_text": "What does the area under a velocity–time graph represent?",
            "back_text": "Distance travelled."
          },
          {
            "front_text": "How do you convert km/h to m/s?",
            "back_text": "Divide by 3.6 (e.g. 72 km/h ÷ 3.6 = 20 m/s)."
          }
        ],
        "questions": [
          {
            "prompt": "A horizontal line above the time axis on a velocity–time graph represents:",
            "explanation": "On a v–t graph, a horizontal line above zero means constant velocity (a = 0). On a d–t graph it means stationary.",
            "options": [
              {
                "label": "A",
                "text": "Stationary object",
                "is_correct": false
              },
              {
                "label": "B",
                "text": "Constant velocity (a = 0)",
                "is_correct": true
              },
              {
                "label": "C",
                "text": "Constant acceleration",
                "is_correct": false
              },
              {
                "label": "D",
                "text": "Deceleration",
                "is_correct": false
              }
            ]
          },
          {
            "prompt": "A car accelerates from rest at 3 m/s² over 24 m. What is its final speed?",
            "explanation": "v² = u² + 2as = 0 + 2 × 3 × 24 = 144, so v = √144 = 12 m/s.",
            "options": [
              {
                "label": "A",
                "text": "144 m/s",
                "is_correct": false
              },
              {
                "label": "B",
                "text": "12 m/s",
                "is_correct": true
              },
              {
                "label": "C",
                "text": "72 m/s",
                "is_correct": false
              },
              {
                "label": "D",
                "text": "6 m/s",
                "is_correct": false
              }
            ]
          }
        ]
      },
      {
        "topic_number": "Topic 1(c)",
        "title": "Forces, and Shape",
        "slug": "forces-and-shape",
        "pdf_filename": "Topic 1(c) - Forces, and Shape.pdf",
        "page_count": 22,
        "estimated_read_minutes": 20,
        "overview": "Effects of forces (1.11), contact and non-contact forces (1.12), scalars and vectors (1.13–1.14), resultant force (1.15), friction (1.16), Hooke’s law practical (1.17–1.18), and elastic behaviour (1.19).",
        "subtopics": [
          {
            "spec_code": "1.11",
            "title": "Effects of forces",
            "slug": "effects-of-forces"
          },
          {
            "spec_code": "1.12",
            "title": "Types of force",
            "slug": "types-of-force"
          },
          {
            "spec_code": "1.13",
            "title": "Vector and scalar quantities",
            "slug": "vector-and-scalar"
          },
          {
            "spec_code": "1.14",
            "title": "Force is a vector quantity",
            "slug": "force-is-a-vector"
          },
          {
            "spec_code": "1.15",
            "title": "Resultant force of forces acting along a line",
            "slug": "resultant-force"
          },
          {
            "spec_code": "1.16",
            "title": "Friction",
            "slug": "friction"
          },
          {
            "spec_code": "1.17",
            "title": "Practical: extension and applied force",
            "slug": "practical-extension-force"
          },
          {
            "spec_code": "1.18",
            "title": "Hooke’s law",
            "slug": "hookes-law"
          },
          {
            "spec_code": "1.19",
            "title": "Elastic behaviour",
            "slug": "elastic-behaviour"
          }
        ],
        "blocks": [
          {
            "block_type": "important_note",
            "page": 1,
            "content": {
              "title": "Contents",
              "items": [
                "Effects of forces",
                "Types of force",
                "Vector and scalar quantities",
                "Force is a vector quantity",
                "Resultant force along a line",
                "Friction",
                "Practical: extension and applied force",
                "Hooke's law",
                "Elastic behaviour",
                "Summary and common exam mistakes"
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "1.11 Effects of forces"
            }
          },
          {
            "block_type": "definition",
            "page": 2,
            "content": {
              "term": "Definition",
              "text": "A force is a push or a pull that acts on a body because of an interaction with another\nbody.\nForce is measured in newtons (N) using a newtonmeter (force meter)."
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 3,
              "text": "What a force can do"
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "A force can cause three effects. More than one can happen at the same time."
            }
          },
          {
            "block_type": "diagram",
            "page": 2,
            "content": {
              "imageUrl": "/diagrams/forces-and-shape/p2-fig1.png",
              "caption": "Figure 1: Effects of a force",
              "alt": "Figure 1: Effects of a force"
            }
          },
          {
            "block_type": "table",
            "page": 2,
            "content": {
              "headers": [
                "Effect",
                "Explanation",
                "Everyday example"
              ],
              "rows": [
                [
                  "Change of speed",
                  "A body speeds up (accelerates) or slows down (decelerates). A stationary body starts moving, or a moving body stops.",
                  "A footballer kicks a ball at rest. A car's brakes slow it down."
                ],
                [
                  "Change of shape",
                  "A body is stretched, compressed, bent or twisted.",
                  "Stretching a spring, squashing a sponge, bending a ruler, twisting a towel."
                ],
                [
                  "Change of direction",
                  "A moving body turns or bounces off in a new direction.",
                  "A ball bounces off a wall. A cricket bat changes the path of the ball."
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
                "Forces always act between two bodies. The body feeling the force is acted on by the other body.",
                "A bigger force gives a bigger effect on the same body.",
                "A force does not always change motion. If the forces on a body are balanced, its speed and direction stay the same (see 1.15).",
                "Some materials return to their original shape when the force is removed (elastic). Others stay deformed (plastic)."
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
              "title": "Example 1",
              "body": "A tennis racket hits a tennis ball that is moving towards it. State two effects of the force on\nthe ball.\nThe ball changes direction and changes speed (it also changes shape briefly)."
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 2",
              "body": "A student pushes a trolley from rest. Which effect does the force have?\nA change of speed: the trolley starts moving, so it accelerates."
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 3",
              "body": "A cyclist squeezes the brake levers. What is the effect on the bicycle?\nThe friction force from the brake pads causes a change of speed (the bicycle slows\ndown)."
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 4",
              "body": "A footballer stands on a sponge mat and the mat is pressed flat. Which effect is this?\nA change of shape (the weight of the footballer compresses the sponge)."
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 5",
              "body": "A ball moving at constant speed in a straight line is hit by a bat and moves away\nsideways at the same speed. What has the force changed?\nOnly the direction. The speed did not change."
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 2,
              "text": "1.12 Types of force"
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Contact and non-contact forces"
            }
          },
          {
            "block_type": "table",
            "page": 4,
            "content": {
              "headers": [
                "Type",
                "Description",
                "Examples"
              ],
              "rows": [
                [
                  "Contact forces",
                  "Act only when the bodies are touching.",
                  "Friction, air resistance, tension, normal reaction, upthrust, push and pull"
                ],
                [
                  "Non-contact forces",
                  "Act at a distance, with no touching.",
                  "Gravitational, electrostatic, magnetic"
                ]
              ]
            }
          },
          {
            "block_type": "diagram",
            "page": 4,
            "content": {
              "imageUrl": "/diagrams/forces-and-shape/p4-fig2.png",
              "caption": "Figure 2: Non-contact forces",
              "alt": "Figure 2: Non-contact forces"
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Types of force to know"
            }
          },
          {
            "block_type": "table",
            "page": 4,
            "content": {
              "headers": [
                "Force",
                "Description"
              ],
              "rows": [
                [
                  "Gravitational force",
                  "The force of attraction between any two masses. It is only noticeable when one mass is very large, such as a planet. The gravitational force on an object is its weight. It acts towards the centre of the Earth."
                ],
                [
                  "Electrostatic force",
                  "The force between charged objects. Like charges repel and unlike charges attract. For example a rubbed balloon sticks to a wall."
                ],
                [
                  "Magnetic force",
                  "The force between magnets, or between a magnet and a magnetic material (iron, steel, nickel, cobalt). Like poles repel, unlike poles attract."
                ],
                [
                  "Friction",
                  "A contact force that opposes motion between surfaces (see 1.16)."
                ],
                [
                  "Air resistance (drag)",
                  "A frictional force from air (or water) that opposes motion through it. It increases with speed."
                ],
                [
                  "Upthrust",
                  "The upward force from a liquid or gas on a body in it. It makes things float."
                ],
                [
                  "Tension",
                  "The pulling force in a stretched rope, string or spring."
                ],
                [
                  "Normal (reaction) force",
                  "The upward push from a surface on an object resting on it. It acts at right angles to the surface."
                ],
                [
                  "Thrust / driving force",
                  "The forward force from an engine, rocket or a person's push."
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Weight and mass"
            }
          },
          {
            "block_type": "table",
            "page": 4,
            "content": {
              "headers": [
                "",
                "Mass",
                "Weight"
              ],
              "rows": [
                [
                  "Definition",
                  "Amount of matter in an object",
                  "Gravitational force acting on an object"
                ],
                [
                  "Unit",
                  "kilogram (kg)",
                  "newton (N)"
                ]
              ]
            }
          },
          {
            "block_type": "table",
            "page": 5,
            "content": {
              "headers": [
                "",
                "Mass",
                "Weight"
              ],
              "rows": [
                [
                  "Type of quantity",
                  "Scalar",
                  "Vector (acts downwards)"
                ],
                [
                  "Changes with place?",
                  "No",
                  "Yes (depends on g)"
                ],
                [
                  "Measured with",
                  "Balance",
                  "Newtonmeter"
                ]
              ]
            }
          },
          {
            "block_type": "definition",
            "page": 5,
            "content": {
              "term": "Weight equation",
              "text": "weight = mass × gravitational field strength\nW = m × g (g is in N/kg; on Earth g ≈ 10 N/kg)"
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
              "title": "Example 1 (weight on Earth)",
              "body": "A student has a mass of 60 kg. g = 10 N/kg.\nW = 60 × 10 = 600 N"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 2 (weight on the Moon)",
              "body": "The same student on the Moon, where g = 1.6 N/kg.\nW = 60 × 1.6 = 96 N\nThe mass is still 60 kg. Only the weight changes."
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 3 (find mass)",
              "body": "An object weighs 250 N on Earth (g = 10 N/kg).\nm = W ÷ g = 250 ÷ 10 = 25 kg"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 4 (identify the force)",
              "body": "Name the type of force in each case:\nA balloon rubbed on hair sticks to a wall: electrostatic.\nA fridge magnet holds a note: magnetic.\nAn apple falls from a tree: gravitational (weight).\nA person hangs from a rope: tension in the rope (and weight on the person).\nA boat floats on water: upthrust."
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 5 (explain a force)",
              "body": "Explain why a book on a table does not fall.\nThe book's weight acts downwards. The table pushes upwards with an equal normal\nreaction force. The forces are balanced, so the book stays at rest."
            }
          },
          {
            "block_type": "diagram",
            "page": 6,
            "content": {
              "imageUrl": "/diagrams/forces-and-shape/p6-fig3.png",
              "caption": "Figure 3: Forces on a book and on a car",
              "alt": "Figure 3: Forces on a book and on a car"
            }
          },
          {
            "block_type": "heading",
            "page": 7,
            "content": {
              "level": 2,
              "text": "1.13 Vector and scalar quantities"
            }
          },
          {
            "block_type": "definition",
            "page": 7,
            "content": {
              "term": "Definitions",
              "text": "A scalar quantity has size (magnitude) only.\nA vector quantity has size (magnitude) and direction."
            }
          },
          {
            "block_type": "table",
            "page": 7,
            "content": {
              "headers": [
                "Scalars",
                "Vectors"
              ],
              "rows": [
                [
                  "distance",
                  "displacement"
                ],
                [
                  "speed",
                  "velocity"
                ],
                [
                  "mass",
                  "force (including weight)"
                ],
                [
                  "time",
                  "acceleration"
                ],
                [
                  "energy",
                  "momentum"
                ],
                [
                  "temperature",
                  "gravitational field strength"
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
                "Distance is the total length of the path travelled. Displacement is the straight-line distance from the start to the finish, in a stated direction.",
                "Speed has no direction. Velocity is speed in a given direction.",
                "A vector can be positive or negative to show direction (for example +5 m/s east, −5 m/s west).",
                "Scalars are added by ordinary addition. Vectors must take direction into account."
              ]
            }
          },
          {
            "block_type": "diagram",
            "page": 7,
            "content": {
              "imageUrl": "/diagrams/forces-and-shape/p7-fig4.png",
              "caption": "Figure 4: Distance and displacement",
              "alt": "Figure 4: Distance and displacement"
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
              "title": "Example 1 (classify)",
              "body": "Classify as scalar or vector: 30 s, 12 N upwards, 5 kg, 20 m/s north, 100 J.\n30 s: scalar. 12 N upwards: vector. 5 kg: scalar. 20 m/s north: vector. 100 J:\nscalar."
            }
          },
          {
            "block_type": "worked_example",
            "page": 8,
            "content": {
              "title": "Example 2 (distance and displacement)",
              "body": "A student walks 3 m east then 4 m north.\nDistance = 3 + 4 = 7 m\nDisplacement = 5 m (straight line from start to finish, towards the north-east)\n(The 3, 4, 5 right-angled triangle gives the 5 m.)"
            }
          },
          {
            "block_type": "worked_example",
            "page": 8,
            "content": {
              "title": "Example 3 (round trip)",
              "body": "A runner completes one lap of a 400 m track.\nDistance = 400 m. Displacement = 0 m (back at the start)."
            }
          },
          {
            "block_type": "worked_example",
            "page": 8,
            "content": {
              "title": "Example 4 (speed and velocity)",
              "body": "Two cars each travel at 20 m/s. Car A goes north and car B goes south.\nTheir speeds are the same (20 m/s). Their velocities are different (20 m/s north and 20\nm/s south)."
            }
          },
          {
            "block_type": "worked_example",
            "page": 8,
            "content": {
              "title": "Example 5 (circular motion)",
              "body": "A car goes round a roundabout at a constant 10 m/s.\nSpeed is constant, but the direction keeps changing, so the velocity changes."
            }
          },
          {
            "block_type": "worked_example",
            "page": 8,
            "content": {
              "title": "Example 6 (displacement along a line)",
              "body": "A person walks 8 m east and then 3 m west.\nDistance = 8 + 3 = 11 m. Displacement = 8 − 3 = 5 m east."
            }
          },
          {
            "block_type": "heading",
            "page": 9,
            "content": {
              "level": 2,
              "text": "1.14 Force is a vector quantity"
            }
          },
          {
            "block_type": "paragraph",
            "page": 9,
            "content": {
              "text": "A force has a size (in newtons) and a direction. To describe a force fully, both must be stated."
            }
          },
          {
            "block_type": "heading",
            "page": 9,
            "content": {
              "level": 3,
              "text": "Describing a force"
            }
          },
          {
            "block_type": "list",
            "page": 9,
            "content": {
              "items": [
                "Correct: “a force of 20 N to the right”, “a push of 5 N upwards”.",
                "Incomplete: “a force of 20 N” (direction missing).",
                "Two forces of the same size but in opposite directions are different forces and have opposite effects."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 9,
            "content": {
              "level": 3,
              "text": "Drawing forces as arrows"
            }
          },
          {
            "block_type": "diagram",
            "page": 9,
            "content": {
              "imageUrl": "/diagrams/forces-and-shape/p9-fig5.png",
              "caption": "Figure 5: Force arrows drawn to scale",
              "alt": "Figure 5: Force arrows drawn to scale"
            }
          },
          {
            "block_type": "definition",
            "page": 9,
            "content": {
              "term": "Drawing rules",
              "text": "The arrow starts on the body where the force acts.\nThe arrow points in the direction of the force.\nThe length of the arrow is proportional to the size of the force.\nChoose a scale (for example 1 cm = 5 N) and label each arrow with its size."
            }
          },
          {
            "block_type": "heading",
            "page": 9,
            "content": {
              "level": 3,
              "text": "Using signs"
            }
          },
          {
            "block_type": "paragraph",
            "page": 9,
            "content": {
              "text": "To do calculations, choose one direction as positive and the opposite as negative. For example right = +, left = −. A force of 8 N to the left is written −8 N."
            }
          },
          {
            "block_type": "heading",
            "page": 9,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 9,
            "content": {
              "title": "Example 1 (arrow length)",
              "body": "Scale: 1 cm = 5 N. How long is the arrow for a 20 N force?\nLength = 20 ÷ 5 = 4 cm"
            }
          },
          {
            "block_type": "worked_example",
            "page": 9,
            "content": {
              "title": "Example 2 (find the size from an arrow)",
              "body": "An arrow is 3.5 cm long. Scale: 1 cm = 10 N.\nForce = 3.5 × 10 = 35 N (in the direction of the arrow)"
            }
          },
          {
            "block_type": "worked_example",
            "page": 10,
            "content": {
              "title": "Example 3 (state fully)",
              "body": "A boy pushes a door with 30 N towards the east.\nFull description: 30 N, east. Stating only “30 N” is not enough because force is a vector."
            }
          },
          {
            "block_type": "worked_example",
            "page": 10,
            "content": {
              "title": "Example 4 (compare)",
              "body": "Force A is 10 N to the right. Force B is 10 N to the left.\nThe sizes are equal but the directions are opposite, so they are not the same force."
            }
          },
          {
            "block_type": "worked_example",
            "page": 10,
            "content": {
              "title": "Example 5 (weight as a vector)",
              "body": "A 2 kg book has a weight of 20 N (g = 10 N/kg).\nThe weight force is 20 N downwards, towards the centre of the Earth."
            }
          },
          {
            "block_type": "heading",
            "page": 11,
            "content": {
              "level": 2,
              "text": "1.15 Resultant force of forces acting along a line"
            }
          },
          {
            "block_type": "definition",
            "page": 11,
            "content": {
              "term": "Definition",
              "text": "The resultant force is the single force that has the same effect as all the forces acting on\nthe body together."
            }
          },
          {
            "block_type": "heading",
            "page": 11,
            "content": {
              "level": 3,
              "text": "Rules for forces along a line"
            }
          },
          {
            "block_type": "table",
            "page": 11,
            "content": {
              "headers": [
                "Situation",
                "Rule"
              ],
              "rows": [
                [
                  "Forces in the same direction",
                  "Add the forces. The resultant acts in that direction."
                ],
                [
                  "Forces in opposite directions",
                  "Subtract the smaller from the larger. The resultant acts in the direction of the larger force."
                ],
                [
                  "Equal forces in opposite directions",
                  "Resultant = 0 N. The forces are balanced."
                ],
                [
                  "Several forces",
                  "Add all forces in one direction, add all forces in the opposite direction, then subtract."
                ]
              ]
            }
          },
          {
            "block_type": "diagram",
            "page": 11,
            "content": {
              "imageUrl": "/diagrams/forces-and-shape/p11-fig6.png",
              "caption": "Figure 6: Finding the resultant force",
              "alt": "Figure 6: Finding the resultant force"
            }
          },
          {
            "block_type": "heading",
            "page": 11,
            "content": {
              "level": 3,
              "text": "Balanced and unbalanced forces"
            }
          },
          {
            "block_type": "table",
            "page": 11,
            "content": {
              "headers": [
                "",
                "Balanced forces",
                "Unbalanced forces"
              ],
              "rows": [
                [
                  "Resultant force",
                  "Zero",
                  "Not zero"
                ],
                [
                  "Effect on a stationary body",
                  "Stays at rest",
                  "Starts to move (accelerates) in the direction of the resultant"
                ],
                [
                  "Effect on a moving body",
                  "Continues at constant speed in a straight line",
                  "Speeds up, slows down or changes direction"
                ]
              ]
            }
          },
          {
            "block_type": "paragraph",
            "page": 11,
            "content": {
              "text": "A resultant force causes acceleration. A bigger resultant force on the same body gives a bigger acceleration."
            }
          },
          {
            "block_type": "heading",
            "page": 12,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 12,
            "content": {
              "title": "Example 1 (same direction)",
              "body": "Two students push a box to the right with forces of 8 N and 5 N.\nResultant = 8 + 5 = 13 N to the right"
            }
          },
          {
            "block_type": "worked_example",
            "page": 12,
            "content": {
              "title": "Example 2 (opposite directions)",
              "body": "A box is pulled to the left with 20 N and to the right with 12 N.\nResultant = 20 − 12 = 8 N to the left"
            }
          },
          {
            "block_type": "worked_example",
            "page": 12,
            "content": {
              "title": "Example 3 (balanced)",
              "body": "A tug-of-war team on each side pulls with 500 N.\nResultant = 500 − 500 = 0 N. The rope does not move."
            }
          },
          {
            "block_type": "worked_example",
            "page": 12,
            "content": {
              "title": "Example 4 (car)",
              "body": "A car's engine gives a driving force of 1500 N forward. Friction and air resistance total\n600 N backwards.\nResultant = 1500 − 600 = 900 N forward. The car accelerates."
            }
          },
          {
            "block_type": "worked_example",
            "page": 12,
            "content": {
              "title": "Example 5 (constant speed)",
              "body": "A car travels at constant speed. The driving force is 2000 N. What is the total resistive\nforce?\nConstant speed means the resultant is zero, so the resistive force = 2000 N backwards."
            }
          },
          {
            "block_type": "worked_example",
            "page": 12,
            "content": {
              "title": "Example 6 (three forces)",
              "body": "A box has forces of 10 N and 4 N to the right and 18 N to the left.\nRight = 10 + 4 = 14 N. Left = 18 N.\nResultant = 18 − 14 = 4 N to the left"
            }
          },
          {
            "block_type": "worked_example",
            "page": 12,
            "content": {
              "title": "Example 7 (vertical forces)",
              "body": "A 50 N weight hangs from a rope. The tension is 50 N upwards.\nResultant = 50 − 50 = 0 N. The weight hangs at rest."
            }
          },
          {
            "block_type": "worked_example",
            "page": 12,
            "content": {
              "title": "Example 8 (find an unknown force)",
              "body": "A box is pushed to the right with 30 N. The resultant is 12 N to the right. Find the friction\nforce.\nFriction = 30 − 12 = 18 N to the left"
            }
          },
          {
            "block_type": "worked_example",
            "page": 12,
            "content": {
              "title": "Example 9 (using signs)",
              "body": "Take right as positive. Forces: +25 N, −10 N, −5 N.\nResultant = 25 − 10 − 5 = +10 N, which is 10 N to the right."
            }
          },
          {
            "block_type": "worked_example",
            "page": 13,
            "content": {
              "title": "Example 10 (skydiver)",
              "body": "A skydiver has a weight of 800 N.\nAt the start of the jump air resistance is 0 N: resultant = 800 N down.\nWith air resistance of 300 N: resultant = 800 − 300 = 500 N down.\nWith air resistance of 800 N: resultant = 0 N. The skydiver falls at a constant speed\n(terminal velocity)."
            }
          },
          {
            "block_type": "diagram",
            "page": 13,
            "content": {
              "imageUrl": "/diagrams/forces-and-shape/p13-fig7.png",
              "caption": "Figure 7: Skydiver",
              "alt": "Figure 7: Skydiver"
            }
          },
          {
            "block_type": "heading",
            "page": 14,
            "content": {
              "level": 2,
              "text": "1.16 Friction"
            }
          },
          {
            "block_type": "definition",
            "page": 14,
            "content": {
              "term": "Definition",
              "text": "Friction is a force that opposes motion (or attempted motion) between two surfaces in\ncontact.\nIt acts in the direction opposite to the motion."
            }
          },
          {
            "block_type": "diagram",
            "page": 14,
            "content": {
              "imageUrl": "/diagrams/forces-and-shape/p14-fig8.png",
              "caption": "Figure 8: Friction opposes motion",
              "alt": "Figure 8: Friction opposes motion"
            }
          },
          {
            "block_type": "heading",
            "page": 14,
            "content": {
              "level": 3,
              "text": "Why friction happens"
            }
          },
          {
            "block_type": "list",
            "page": 14,
            "content": {
              "items": [
                "Even smooth-looking surfaces have tiny bumps and hollows.",
                "The bumps catch on each other when one surface slides over the other.",
                "This produces a force that acts against the motion."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 14,
            "content": {
              "level": 3,
              "text": "Factors affecting friction"
            }
          },
          {
            "block_type": "list",
            "page": 14,
            "content": {
              "items": [
                "The roughness of the surfaces: rougher surfaces give more friction.",
                "The force pressing the surfaces together (usually the weight): a heavier object gives more friction."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 14,
            "content": {
              "level": 3,
              "text": "Effects of friction"
            }
          },
          {
            "block_type": "list",
            "page": 14,
            "content": {
              "items": [
                "It slows down moving objects.",
                "It causes wear on surfaces.",
                "It transfers kinetic energy into heat (rubbing your hands, brakes getting hot)."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 14,
            "content": {
              "level": 3,
              "text": "Useful and unwanted friction"
            }
          },
          {
            "block_type": "table",
            "page": 14,
            "content": {
              "headers": [
                "Useful friction",
                "Unwanted friction"
              ],
              "rows": [
                [
                  "Grip between tyres and the road",
                  "Wear in engine parts and machinery"
                ],
                [
                  "Brake pads on a wheel",
                  "Wasted energy as heat"
                ],
                [
                  "Walking without slipping (shoes on the ground)",
                  "Slows cars, bikes and other vehicles"
                ],
                [
                  "Holding objects in the hand",
                  "Air resistance on fast vehicles"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 14,
            "content": {
              "level": 3,
              "text": "Reducing friction"
            }
          },
          {
            "block_type": "list",
            "page": 14,
            "content": {
              "items": [
                "Use lubricants such as oil or grease.",
                "Use ball bearings or wheels instead of sliding.",
                "Polish or smooth the surfaces.",
                "Streamline the shape to reduce air resistance."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 15,
            "content": {
              "level": 3,
              "text": "Increasing friction"
            }
          },
          {
            "block_type": "list",
            "page": 15,
            "content": {
              "items": [
                "Use rough surfaces, such as treaded tyres and rubber soles.",
                "Press the surfaces together harder."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 15,
            "content": {
              "level": 3,
              "text": "Air resistance (drag)"
            }
          },
          {
            "block_type": "paragraph",
            "page": 15,
            "content": {
              "text": "Air and water resistance are frictional forces that act on objects moving through a fluid. They oppose the motion and increase as the speed increases. A streamlined shape reduces them."
            }
          },
          {
            "block_type": "heading",
            "page": 15,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 15,
            "content": {
              "title": "Example 1 (resultant with friction)",
              "body": "A box is pushed with 10 N. Friction is 6 N.\nResultant = 10 − 6 = 4 N in the direction of the push. The box accelerates."
            }
          },
          {
            "block_type": "worked_example",
            "page": 15,
            "content": {
              "title": "Example 2 (constant speed)",
              "body": "A box is pushed across the floor at constant speed with a force of 40 N.\nThe resultant is zero, so friction = 40 N (opposite to the push)."
            }
          },
          {
            "block_type": "worked_example",
            "page": 15,
            "content": {
              "title": "Example 3 (starting to move)",
              "body": "A box needs a push of 25 N before it starts to slide. A 15 N push is applied.\nThe friction is only 15 N and it matches the push, so the resultant is 0 N and the box stays\nat rest. Friction can only be as big as the force trying to move the object."
            }
          },
          {
            "block_type": "worked_example",
            "page": 15,
            "content": {
              "title": "Example 4 (explain)",
              "body": "Explain why a car stops when the driver takes their foot off the accelerator.\nThere is no driving force, so friction and air resistance are the only horizontal forces.\nThe resultant acts backwards, so the car decelerates."
            }
          },
          {
            "block_type": "worked_example",
            "page": 15,
            "content": {
              "title": "Example 5 (explain)",
              "body": "Explain why oil helps a bicycle chain run smoothly.\nOil forms a thin layer between the metal surfaces, so the bumps do not catch on each\nother. This reduces friction and wear."
            }
          },
          {
            "block_type": "worked_example",
            "page": 15,
            "content": {
              "title": "Example 6 (explain)",
              "body": "Why do racing cyclists wear tight clothing and a pointed helmet?\nIt gives a streamlined shape, which reduces air resistance, so they can go faster for the\nsame effort."
            }
          },
          {
            "block_type": "heading",
            "page": 16,
            "content": {
              "level": 2,
              "text": "1.17 Practical: extension and applied force"
            }
          },
          {
            "block_type": "paragraph",
            "page": 16,
            "content": {
              "text": "Aim: Investigate how the extension of a helical spring, a metal wire and a rubber band varies with the force applied."
            }
          },
          {
            "block_type": "definition",
            "page": 16,
            "content": {
              "term": "Extension",
              "text": "extension = stretched length − original (natural) length"
            }
          },
          {
            "block_type": "heading",
            "page": 16,
            "content": {
              "level": 3,
              "text": "Apparatus"
            }
          },
          {
            "block_type": "paragraph",
            "page": 16,
            "content": {
              "text": "Clamp stand with boss and clamp, helical spring (or wire, or rubber band), slotted masses and mass hanger (each 100 g mass has a weight of 1 N), metre rule, set square or pointer, safety goggles."
            }
          },
          {
            "block_type": "diagram",
            "page": 16,
            "content": {
              "imageUrl": "/diagrams/forces-and-shape/p16-fig9.png",
              "caption": "Figure 9: Set-up for the spring",
              "alt": "Figure 9: Set-up for the spring"
            }
          },
          {
            "block_type": "heading",
            "page": 16,
            "content": {
              "level": 3,
              "text": "Variables"
            }
          },
          {
            "block_type": "table",
            "page": 16,
            "content": {
              "headers": [
                "Type",
                "Variable"
              ],
              "rows": [
                [
                  "Independent",
                  "Force applied (the weight of the masses added)"
                ],
                [
                  "Dependent",
                  "Extension of the spring, wire or rubber band"
                ],
                [
                  "Control",
                  "Same spring, same ruler, same starting position, same time waiting before reading"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 16,
            "content": {
              "level": 3,
              "text": "Method"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 16,
            "content": {
              "items": [
                "Hang the spring from the clamp. Place the metre rule vertically next to it.",
                "Measure the original length of the spring with no load (add the mass hanger only if it is part of the load).",
                "Add a 100 g mass (force 1 N). Wait until the spring is still, then read the new length, with your eye level with the pointer.",
                "Calculate the extension = new length − original length.",
                "Add masses one at a time and repeat, until the extension stops being proportional or the maximum safe load is reached.",
                "Remove the masses one at a time and record the lengths again to see whether the spring returns to its original length.",
                "Plot a graph of force (y-axis) against extension (x-axis)."
              ]
            }
          },
          {
            "block_type": "paragraph",
            "page": 17,
            "content": {
              "text": "For a wire: fix a long thin wire at the top and attach the masses at the bottom. Use a marker and a ruler near the wire. Extensions are very small, so use a long wire and small loads."
            }
          },
          {
            "block_type": "paragraph",
            "page": 17,
            "content": {
              "text": "For a rubber band: hang the band from a hook and repeat the method. Do not exceed the safe load."
            }
          },
          {
            "block_type": "heading",
            "page": 17,
            "content": {
              "level": 3,
              "text": "Sample results for a spring (original length 10.0 cm)"
            }
          },
          {
            "block_type": "table",
            "page": 17,
            "content": {
              "headers": [
                "Force (N)",
                "Length (cm)",
                "Extension (cm)"
              ],
              "rows": [
                [
                  "0",
                  "10.0",
                  "0"
                ],
                [
                  "1",
                  "12.0",
                  "2.0"
                ],
                [
                  "2",
                  "14.0",
                  "4.0"
                ],
                [
                  "3",
                  "16.1",
                  "6.1"
                ],
                [
                  "4",
                  "18.0",
                  "8.0"
                ],
                [
                  "5",
                  "20.1",
                  "10.1"
                ],
                [
                  "6",
                  "23.0",
                  "13.0"
                ],
                [
                  "7",
                  "27.5",
                  "17.5"
                ],
                [
                  "8",
                  "34.0",
                  "24.0"
                ]
              ]
            }
          },
          {
            "block_type": "diagram",
            "page": 17,
            "content": {
              "imageUrl": "/diagrams/forces-and-shape/p17-fig10.png",
              "caption": "Figure 10: Force–extension graph from the sample results",
              "alt": "Figure 10: Force–extension graph from the sample results"
            }
          },
          {
            "block_type": "heading",
            "page": 17,
            "content": {
              "level": 3,
              "text": "Results for the three materials"
            }
          },
          {
            "block_type": "diagram",
            "page": 17,
            "content": {
              "imageUrl": "/diagrams/forces-and-shape/p17-fig11.png",
              "caption": "Figure 11: Typical force–extension graphs",
              "alt": "Figure 11: Typical force–extension graphs"
            }
          },
          {
            "block_type": "table",
            "page": 17,
            "content": {
              "headers": [
                "Material",
                "Behaviour"
              ],
              "rows": [
                [
                  "Helical spring",
                  "Straight line through the origin at first (extension proportional to force), then the line curves. Returns to its original length if not overloaded."
                ]
              ]
            }
          },
          {
            "block_type": "table",
            "page": 18,
            "content": {
              "headers": [
                "Material",
                "Behaviour"
              ],
              "rows": [
                [
                  "Rubber band",
                  "Does not give a straight line. The unloading line is below the loading line. It is stretched easily at first, then more difficult."
                ],
                [
                  "Metal wire",
                  "Very steep straight line (it stretches very little). Beyond a point it suddenly stretches much more and may break."
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 18,
            "content": {
              "level": 3,
              "text": "Improving accuracy and safety"
            }
          },
          {
            "block_type": "list",
            "page": 18,
            "content": {
              "items": [
                "Read the pointer at eye level to avoid parallax error. Use a set square to read the ruler.",
                "Wait for the spring to stop moving before each reading.",
                "Use smaller mass steps and repeat the experiment, then average.",
                "Wear safety goggles: a wire or spring can snap and fly up.",
                "Put a tray or a box of soft material under the masses so they do not fall onto feet.",
                "Do not overload the spring or wire."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 19,
            "content": {
              "level": 2,
              "text": "1.18 Hooke's law"
            }
          },
          {
            "block_type": "definition",
            "page": 19,
            "content": {
              "term": "Hooke's law",
              "text": "The extension of a spring is directly proportional to the force applied, provided the\nlimit of proportionality is not exceeded.\nF = k × x (F = force in N, x = extension, k = spring constant)"
            }
          },
          {
            "block_type": "heading",
            "page": 19,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 19,
            "content": {
              "items": [
                "The initial straight-line part of a force–extension graph (through the origin) shows Hooke's law.",
                "Doubling the force doubles the extension.",
                "The limit of proportionality is the point where the line stops being straight. Beyond it Hooke's law is no longer obeyed.",
                "The graph must be a straight line and pass through the origin to show direct proportionality.",
                "Extension is the change in length, not the total length."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 20,
            "content": {
              "level": 2,
              "text": "1.19 Elastic behaviour"
            }
          },
          {
            "block_type": "definition",
            "page": 20,
            "content": {
              "term": "Definition",
              "text": "Elastic behaviour is the ability of a material to recover its original shape after the\nforces causing the deformation have been removed."
            }
          },
          {
            "block_type": "diagram",
            "page": 20,
            "content": {
              "imageUrl": "/diagrams/forces-and-shape/p20-fig12.png",
              "caption": "Figure 12: Elastic and permanent (plastic) deformation",
              "alt": "Figure 12: Elastic and permanent (plastic) deformation"
            }
          },
          {
            "block_type": "table",
            "page": 20,
            "content": {
              "headers": [
                "",
                "Elastic",
                "Plastic"
              ],
              "rows": [
                [
                  "What happens when the force is removed",
                  "Returns to its original shape and length",
                  "Stays deformed (permanent change)"
                ],
                [
                  "Examples",
                  "Spring (within its limit), rubber band, springy steel ruler, trampoline",
                  "Plasticine, clay, a paper clip bent too far, a spring stretched too far"
                ],
                [
                  "On the force–extension graph",
                  "Unloading follows the same line as loading",
                  "Unloading line is lower, leaving a permanent extension"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 20,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 20,
            "content": {
              "items": [
                "The elastic limit is the maximum force that can be applied so that the material still returns to its original length.",
                "Beyond the elastic limit the material is permanently deformed (plastic behaviour).",
                "The elastic limit and the limit of proportionality are often close together, but they are not the same thing.",
                "A material can be elastic without obeying Hooke's law (for example, a rubber band).",
                "Test for elasticity: remove the load. If the length returns to the original value, the material was behaving elastically."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 20,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 20,
            "content": {
              "title": "Example 1 (elastic)",
              "body": "A spring has an original length of 10.0 cm. After a 4 N load is added and removed its\nlength is 10.0 cm again.\nIt has returned to its original shape, so it behaved elastically."
            }
          },
          {
            "block_type": "worked_example",
            "page": 21,
            "content": {
              "title": "Example 2 (beyond the limit)",
              "body": "The same spring is stretched by an 8 N load and then the load is removed. Its length is\nnow 10.6 cm.\nIt does not return to 10.0 cm, so the elastic limit was passed. The permanent extension\nis 0.6 cm."
            }
          },
          {
            "block_type": "worked_example",
            "page": 21,
            "content": {
              "title": "Example 3 (identify)",
              "body": "State whether each is elastic or plastic: a stretched rubber band that springs back, a lump\nof modelling clay that has been squashed, a bent paper clip.\nRubber band: elastic. Clay: plastic. Paper clip bent too far: plastic."
            }
          },
          {
            "block_type": "worked_example",
            "page": 21,
            "content": {
              "title": "Example 4 (graph)",
              "body": "On a force–extension graph, the line on unloading ends at 1.6 cm on the extension axis,\nnot at zero.\nThe material has a permanent extension of 1.6 cm, so it was stretched beyond its\nelastic limit."
            }
          },
          {
            "block_type": "worked_example",
            "page": 21,
            "content": {
              "title": "Example 5 (explain)",
              "body": "Explain why a spring that has been overstretched no longer works properly.\nIt was stretched beyond its elastic limit, so it is permanently deformed. It is longer than\nbefore and no longer returns to its original length."
            }
          },
          {
            "block_type": "heading",
            "page": 22,
            "content": {
              "level": 2,
              "text": "Summary and common exam mistakes"
            }
          },
          {
            "block_type": "table",
            "page": 22,
            "content": {
              "headers": [
                "Spec point",
                "Key idea"
              ],
              "rows": [
                [
                  "1.11",
                  "Forces can change speed, shape or direction"
                ],
                [
                  "1.12",
                  "Gravitational, electrostatic, magnetic, friction, air resistance, upthrust, tension, reaction; W = m × g"
                ],
                [
                  "1.13",
                  "Scalars: size only. Vectors: size and direction"
                ],
                [
                  "1.14",
                  "Force is a vector. Draw as an arrow: length = size, arrow = direction"
                ],
                [
                  "1.15",
                  "Same direction: add. Opposite directions: subtract. Balanced: 0 N"
                ],
                [
                  "1.16",
                  "Friction opposes motion; reduced by lubricants, streamlining, bearings"
                ],
                [
                  "1.17",
                  "Extension = new length − original length; plot force against extension"
                ],
                [
                  "1.18",
                  "Hooke's law: extension ∝ force up to the limit of proportionality; gradient = k"
                ],
                [
                  "1.19",
                  "Elastic: returns to original shape when the force is removed"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 22,
            "content": {
              "level": 3,
              "text": "Common exam mistakes"
            }
          },
          {
            "block_type": "common_mistakes",
            "page": 22,
            "content": {
              "title": "Common exam mistakes",
              "items": [
                "Giving a force without a direction (for example “10 N” instead of “10 N to the left”).",
                "Adding forces that act in opposite directions instead of subtracting.",
                "Confusing mass (kg, scalar) with weight (N, vector).",
                "Writing that zero resultant force means “no forces”. It means the forces are balanced.",
                "Saying that friction always acts backwards. It acts opposite to the motion (or attempted motion).",
                "Writing that balanced forces mean the object is stationary. It could also be moving at constant speed in a straight line.",
                "Confusing distance (scalar) with displacement (vector).",
                "Using the total length of the spring instead of the extension in Hooke's law calculations.",
                "Confusing the limit of proportionality (the end of the straight line) with the point where the spring breaks."
              ]
            }
          }
        ],
        "formulas": [
          {
            "title": "Hooke’s law",
            "equation_latex": "F = k \\times x",
            "equation_plain": "F = k × x",
            "units_note": "F in N, x = extension (m or cm), k in N/m or N/cm",
            "source_page_number": 19
          }
        ],
        "numericals": [
          {
            "title": "Spring extension & permanent deformation",
            "problem_statement": "A spring has an original length of 10.0 cm. After an 8 N load is added and removed, its length is 10.6 cm. State the permanent extension and explain what happened.",
            "formula_used": "extension = new length - original length",
            "solution_steps": [
              "Permanent extension = 10.6 - 10.0 = 0.6 cm",
              "It does not return to 10.0 cm, so the elastic limit was passed (plastic behaviour)."
            ],
            "final_answer": "0.6 cm permanent extension",
            "difficulty": "easy",
            "source_page_number": 21
          }
        ],
        "practicals": [
          {
            "title": "1.17 Practical: extension and applied force",
            "aim": "Investigate how the extension of a helical spring, a metal wire and a rubber band varies with the force applied.",
            "apparatus": [
              "Clamp stand with boss and clamp",
              "helical spring (or wire, or rubber band)",
              "slotted masses and mass hanger (100 g = 1 N)",
              "metre rule",
              "set square or pointer",
              "safety goggles"
            ],
            "variables_json": {
              "independent": "Force applied (weight of masses added)",
              "dependent": "Extension of the spring, wire or rubber band",
              "control": "Same spring, same ruler, same starting position"
            },
            "method_steps": [
              "Hang the spring from the clamp and place the metre rule vertically next to it.",
              "Measure the original length of the spring with no load.",
              "Add a 100 g mass (1 N), wait until still, and read the new length at eye level.",
              "Calculate extension = new length − original length.",
              "Repeat by adding masses one at a time, then remove masses to check if it returns to original length.",
              "Plot force (y-axis) against extension (x-axis)."
            ],
            "errors_improvements": [
              {
                "problem": "Parallax error",
                "improvement": "Read the pointer at eye level using a set square"
              },
              {
                "problem": "Spring oscillating",
                "improvement": "Wait for the spring to stop moving before each reading"
              }
            ],
            "safety_notes": [
              "Wear safety goggles: a wire or spring can snap and fly up.",
              "Put a tray of soft material under the masses."
            ],
            "source_page_number": 16
          }
        ],
        "flashcards": [
          {
            "front_text": "State Hooke’s law.",
            "back_text": "The extension of a spring is directly proportional to the force applied, provided the limit of proportionality is not exceeded (F = k × x)."
          },
          {
            "front_text": "What is the difference between elastic and plastic deformation?",
            "back_text": "Elastic: returns to original shape when force is removed. Plastic: stays permanently deformed."
          }
        ],
        "questions": [
          {
            "prompt": "Which list contains only vector quantities?",
            "explanation": "Displacement, velocity, force, acceleration, momentum and gravitational field strength are vectors.",
            "options": [
              {
                "label": "A",
                "text": "Mass, speed, energy",
                "is_correct": false
              },
              {
                "label": "B",
                "text": "Displacement, velocity, force",
                "is_correct": true
              },
              {
                "label": "C",
                "text": "Distance, acceleration, time",
                "is_correct": false
              },
              {
                "label": "D",
                "text": "Temperature, weight, mass",
                "is_correct": false
              }
            ]
          }
        ]
      },
      {
        "topic_number": "Topic 1(c) cont.",
        "title": "Forces and Motion",
        "slug": "forces-and-motion",
        "pdf_filename": "Topic 1(c) continued - Forces and Motion.pdf",
        "page_count": 13,
        "estimated_read_minutes": 15,
        "overview": "Newton’s second law F = ma (1.20), weight W = mg (1.21), stopping distance (1.22), factors affecting stopping distance (1.23), and falling objects / terminal velocity (1.24).",
        "subtopics": [
          {
            "spec_code": "1.20",
            "title": "Force, mass and acceleration (F = ma)",
            "slug": "force-mass-acceleration"
          },
          {
            "spec_code": "1.21",
            "title": "Weight, mass and gravitational field strength (W = mg)",
            "slug": "weight-mass-g"
          },
          {
            "spec_code": "1.22",
            "title": "Stopping distance",
            "slug": "stopping-distance"
          },
          {
            "spec_code": "1.23",
            "title": "Factors affecting stopping distance",
            "slug": "factors-stopping-distance"
          },
          {
            "spec_code": "1.24",
            "title": "Falling objects and terminal velocity",
            "slug": "terminal-velocity"
          }
        ],
        "blocks": [
          {
            "block_type": "important_note",
            "page": 1,
            "content": {
              "title": "Contents",
              "items": [
                "Force, mass and acceleration (F = ma)",
                "Weight, mass and gravitational field strength (W = mg)",
                "Stopping distance",
                "Factors affecting stopping distance",
                "Falling objects and terminal velocity",
                "Summary and common exam mistakes"
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "1.20 Force, mass and acceleration"
            }
          },
          {
            "block_type": "definition",
            "page": 2,
            "content": {
              "term": "Equation",
              "text": "unbalanced (resultant) force = mass × acceleration\nF = m × a\nRearranged: a = F ÷ m m = F ÷ a"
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
                  "F",
                  "resultant (unbalanced) force",
                  "newton (N)"
                ],
                [
                  "m",
                  "mass",
                  "kilogram (kg)"
                ],
                [
                  "a",
                  "acceleration",
                  "metre per second squared (m/s²)"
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
                "F is the resultant force. If several forces act, find the resultant first (see 1.15).",
                "1 N is the force that gives a mass of 1 kg an acceleration of 1 m/s². So 1 N = 1 kg m/s².",
                "The acceleration is in the same direction as the resultant force.",
                "For the same mass, a bigger force gives a bigger acceleration (a ∝ F).",
                "For the same force, a bigger mass gives a smaller acceleration (a ∝ 1/m).",
                "If the resultant force is zero, the acceleration is zero: the body stays at rest or moves at constant velocity.",
                "A negative answer means the resultant force acts against the motion (deceleration)."
              ]
            }
          },
          {
            "block_type": "diagram",
            "page": 2,
            "content": {
              "imageUrl": "/diagrams/forces-and-motion/p2-fig1.png",
              "caption": "Figure 1: Acceleration against force and against mass",
              "alt": "Figure 1: Acceleration against force and against mass"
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
              "title": "Example 1 (find force)",
              "body": "A car of mass 1200 kg accelerates at 2.5 m/s².\nF = m × a = 1200 × 2.5 = 3000 N"
            }
          },
          {
            "block_type": "worked_example",
            "page": 2,
            "content": {
              "title": "Example 2 (find acceleration)",
              "body": "A 20 N resultant force acts on a 4 kg trolley.\na = F ÷ m = 20 ÷ 4 = 5 m/s²"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 3 (find mass)",
              "body": "A resultant force of 300 N gives an acceleration of 1.5 m/s².\nm = F ÷ a = 300 ÷ 1.5 = 200 kg"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 4 (resultant first)",
              "body": "A 1500 kg car has a driving force of 2400 N. The resistive forces total 900 N.\nResultant = 2400 − 900 = 1500 N\na = 1500 ÷ 1500 = 1 m/s²"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 5 (deceleration)",
              "body": "A 800 kg car brakes with a force of 4000 N.\na = 4000 ÷ 800 = 5 m/s², so the acceleration is −5 m/s² (a deceleration of 5 m/s²)."
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 6 (using a = (v − u) ÷ t)",
              "body": "A cyclist and bicycle have a total mass of 70 kg. They accelerate from rest to 8 m/s in 4 s.\na = (8 − 0) ÷ 4 = 2 m/s²\nF = 70 × 2 = 140 N"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 7 (using v² = u² + 2as)",
              "body": "A 1000 kg car travelling at 20 m/s brakes with a constant force of 5000 N.\na = 5000 ÷ 1000 = 5 m/s² (deceleration)\n0 = 20² + 2 × (−5) × s, so 0 = 400 − 10s\ns = 40 m"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 8 (compare masses)",
              "body": "The same 12 N force acts on a 2 kg trolley and on a 6 kg trolley.\n2 kg: a = 12 ÷ 2 = 6 m/s². 6 kg: a = 12 ÷ 6 = 2 m/s².\nThree times the mass gives one third of the acceleration."
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 9 (weight included)",
              "body": "A rocket of mass 2000 kg has an upward thrust of 50 000 N. g = 10 N/kg.\nWeight = 2000 × 10 = 20 000 N down\nResultant = 50 000 − 20 000 = 30 000 N up\na = 30 000 ÷ 2000 = 15 m/s² upwards"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 10 (zero resultant)",
              "body": "A car travels at a constant 25 m/s. The driving force is 1800 N.\nConstant velocity means a = 0, so the resultant force is 0 N.\nThe resistive force is 1800 N backwards."
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 2,
              "text": "1.21 Weight, mass and gravitational field strength"
            }
          },
          {
            "block_type": "definition",
            "page": 4,
            "content": {
              "term": "Equation",
              "text": "weight = mass × gravitational field strength\nW = m × g\nRearranged: m = W ÷ g g = W ÷ m"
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
                  "W",
                  "weight (a force)",
                  "newton (N)"
                ],
                [
                  "m",
                  "mass",
                  "kilogram (kg)"
                ],
                [
                  "g",
                  "gravitational field strength",
                  "newton per kilogram (N/kg)"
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
                "Weight is the force of gravity on an object. It acts downwards, towards the centre of the Earth.",
                "Mass is the amount of matter in an object. It is the same everywhere.",
                "g is the force per kilogram. On Earth g ≈ 10 N/kg. It is different on other planets and moons.",
                "Weight is a vector (force). Mass is a scalar.",
                "The unit N/kg is the same as m/s². In free fall (no air resistance) the acceleration equals g."
              ]
            }
          },
          {
            "block_type": "diagram",
            "page": 4,
            "content": {
              "imageUrl": "/diagrams/forces-and-motion/p4-fig2.png",
              "caption": "Figure 2: Weight of a 60 kg person on different bodies (approximate g values)",
              "alt": "Figure 2: Weight of a 60 kg person on different bodies (approximate g values)"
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
              "title": "Example 1 (weight on Earth)",
              "body": "A student has a mass of 55 kg. g = 10 N/kg.\nW = 55 × 10 = 550 N"
            }
          },
          {
            "block_type": "worked_example",
            "page": 4,
            "content": {
              "title": "Example 2 (weight on the Moon)",
              "body": "The same student on the Moon, where g = 1.6 N/kg.\nW = 55 × 1.6 = 88 N. The mass is still 55 kg."
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 3 (find mass)",
              "body": "An object weighs 450 N on Earth.\nm = W ÷ g = 450 ÷ 10 = 45 kg"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 4 (find g)",
              "body": "A 4 kg mass weighs 14.8 N on Mars.\ng = W ÷ m = 14.8 ÷ 4 = 3.7 N/kg"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 5 (another planet)",
              "body": "On Jupiter g = 25 N/kg. Find the weight of a 2 kg object.\nW = 2 × 25 = 50 N"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 6 (acceleration of free fall)",
              "body": "Show that all objects in free fall have the same acceleration (g = 10 N/kg).\n2 kg: W = 2 × 10 = 20 N. a = F ÷ m = 20 ÷ 2 = 10 m/s².\n5 kg: W = 5 × 10 = 50 N. a = 50 ÷ 5 = 10 m/s².\nThe mass cancels, so the acceleration is the same."
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 7 (explain)",
              "body": "An astronaut takes a 10 kg toolbox to the Moon. State its mass and weight there (g = 1.6\nN/kg).\nMass = 10 kg (unchanged). Weight = 10 × 1.6 = 16 N (less than 100 N on Earth)."
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 2,
              "text": "1.22 Stopping distance"
            }
          },
          {
            "block_type": "definition",
            "page": 6,
            "content": {
              "term": "Equation",
              "text": "stopping distance = thinking distance + braking distance"
            }
          },
          {
            "block_type": "table",
            "page": 6,
            "content": {
              "headers": [
                "Term",
                "Meaning"
              ],
              "rows": [
                [
                  "Thinking distance",
                  "The distance the car travels while the driver reacts, from seeing the hazard to pressing the brake. The car keeps moving at constant speed."
                ],
                [
                  "Braking distance",
                  "The distance the car travels after the brakes are applied, until it stops."
                ],
                [
                  "Stopping distance",
                  "The total distance from seeing the hazard to coming to rest."
                ]
              ]
            }
          },
          {
            "block_type": "diagram",
            "page": 6,
            "content": {
              "imageUrl": "/diagrams/forces-and-motion/p6-fig3.png",
              "caption": "Figure 3: Stopping distance",
              "alt": "Figure 3: Stopping distance"
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 3,
              "text": "Calculating each part"
            }
          },
          {
            "block_type": "list",
            "page": 6,
            "content": {
              "items": [
                "Thinking distance = speed × reaction time (constant speed, so s = v × t).",
                "Braking distance can be found using v² = u² + 2as (with a negative), or from the area under a velocity–time graph.",
                "The deceleration is found from a = F ÷ m, where F is the braking force."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 3,
              "text": "Typical values (reaction time 0.7 s, deceleration 5 m/s²)"
            }
          },
          {
            "block_type": "table",
            "page": 6,
            "content": {
              "headers": [
                "Speed (m/s)",
                "Thinking distance (m)",
                "Braking distance (m)",
                "Stopping distance (m)"
              ],
              "rows": [
                [
                  "10",
                  "7",
                  "10",
                  "17"
                ],
                [
                  "20",
                  "14",
                  "40",
                  "54"
                ],
                [
                  "30",
                  "21",
                  "90",
                  "111"
                ]
              ]
            }
          },
          {
            "block_type": "diagram",
            "page": 6,
            "content": {
              "imageUrl": "/diagrams/forces-and-motion/p6-fig4.png",
              "caption": "Figure 4: Stopping distances at 10, 20 and 30 m/s",
              "alt": "Figure 4: Stopping distances at 10, 20 and 30 m/s"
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
              "title": "Example 1 (thinking distance)",
              "body": "A driver travelling at 20 m/s has a reaction time of 0.7 s.\nThinking distance = 20 × 0.7 = 14 m"
            }
          },
          {
            "block_type": "worked_example",
            "page": 7,
            "content": {
              "title": "Example 2 (stopping distance)",
              "body": "The braking distance in Example 1 is 40 m.\nStopping distance = 14 + 40 = 54 m"
            }
          },
          {
            "block_type": "worked_example",
            "page": 7,
            "content": {
              "title": "Example 3 (find the reaction time)",
              "body": "A car at 15 m/s travels 12 m before the driver applies the brakes.\nt = s ÷ v = 12 ÷ 15 = 0.8 s"
            }
          },
          {
            "block_type": "worked_example",
            "page": 7,
            "content": {
              "title": "Example 4 (full calculation)",
              "body": "An 800 kg car travels at 25 m/s. The driver's reaction time is 0.6 s and the braking force is\n5000 N.\nThinking distance = 25 × 0.6 = 15 m\nDeceleration a = 5000 ÷ 800 = 6.25 m/s²\n0 = 25² + 2 × (−6.25) × s, so 625 = 12.5 s and braking distance s = 50 m\nStopping distance = 15 + 50 = 65 m"
            }
          },
          {
            "block_type": "worked_example",
            "page": 7,
            "content": {
              "title": "Example 5 (will it stop in time?)",
              "body": "In Example 4 an obstacle is 60 m ahead when the driver sees it.\nThe stopping distance is 65 m, which is more than 60 m. The car hits the obstacle (it\nwould have stopped 5 m beyond it)."
            }
          },
          {
            "block_type": "worked_example",
            "page": 7,
            "content": {
              "title": "Example 6 (from a velocity–time graph)",
              "body": "A car travels at 20 m/s. The reaction time is 0.8 s, then it decelerates uniformly to rest in 4\ns.\nThinking distance = 20 × 0.8 = 16 m (rectangle)\nBraking distance = ½ × 4 × 20 = 40 m (triangle)\nStopping distance = 56 m\nDeceleration = 20 ÷ 4 = 5 m/s²"
            }
          },
          {
            "block_type": "diagram",
            "page": 8,
            "content": {
              "imageUrl": "/diagrams/forces-and-motion/p8-fig5.png",
              "caption": "Figure 5: Velocity–time graph for a stopping car",
              "alt": "Figure 5: Velocity–time graph for a stopping car"
            }
          },
          {
            "block_type": "heading",
            "page": 9,
            "content": {
              "level": 2,
              "text": "1.23 Factors affecting stopping distance"
            }
          },
          {
            "block_type": "paragraph",
            "page": 9,
            "content": {
              "text": "Some factors change the thinking distance. Others change the braking distance. Some affect both."
            }
          },
          {
            "block_type": "table",
            "page": 9,
            "content": {
              "headers": [
                "Factor",
                "Effect",
                "Explanation"
              ],
              "rows": [
                [
                  "Speed",
                  "Increases both thinking and braking distance",
                  "The car covers more distance in the reaction time. Braking distance increases with the square of the speed (v² = u² + 2as): double the speed gives four times the braking distance."
                ],
                [
                  "Reaction time",
                  "Increases thinking distance only",
                  "A longer reaction time means more distance at constant speed. Reaction time is increased by tiredness, alcohol, drugs, some medicines, and distractions such as a mobile phone."
                ],
                [
                  "Mass of the vehicle",
                  "Increases braking distance only",
                  "For the same braking force, a larger mass gives a smaller deceleration (a = F ÷ m), so the car takes longer to stop."
                ],
                [
                  "Road condition",
                  "Increases braking distance only",
                  "Wet, icy or loose surfaces give less friction between the tyres and the road, so the braking force and deceleration are smaller."
                ],
                [
                  "Condition of tyres",
                  "Increases braking distance only",
                  "Worn tyres with little tread give less grip, especially on wet roads."
                ],
                [
                  "Condition of brakes",
                  "Increases braking distance only",
                  "Worn or badly adjusted brakes give a smaller braking force."
                ],
                [
                  "Slope of the road",
                  "Downhill increases braking distance",
                  "Part of the car's weight acts down the slope and helps to keep it moving."
                ]
              ]
            }
          },
          {
            "block_type": "diagram",
            "page": 9,
            "content": {
              "imageUrl": "/diagrams/forces-and-motion/p9-fig6.png",
              "caption": "Figure 6: Thinking and braking distance against speed",
              "alt": "Figure 6: Thinking and braking distance against speed"
            }
          },
          {
            "block_type": "heading",
            "page": 9,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 9,
            "content": {
              "title": "Example 1 (effect of speed)",
              "body": "Speed increases from 10 m/s to 20 m/s (reaction time 0.7 s, a = −5 m/s²).\nThinking distance: 7 m → 14 m (doubles).\nBraking distance: 10 m → 40 m (four times greater)."
            }
          },
          {
            "block_type": "worked_example",
            "page": 10,
            "content": {
              "title": "Example 2 (effect of reaction time)",
              "body": "A driver at 20 m/s has a normal reaction time of 0.7 s. When tired it is 1.4 s.\nThinking distance: 20 × 0.7 = 14 m, and 20 × 1.4 = 28 m.\nThe thinking distance doubles. The braking distance is unchanged."
            }
          },
          {
            "block_type": "worked_example",
            "page": 10,
            "content": {
              "title": "Example 3 (road condition)",
              "body": "A 1000 kg car at 20 m/s. The braking force is 8000 N on a dry road and 4000 N on a wet\nroad.\nDry: a = 8000 ÷ 1000 = 8 m/s²; 400 = 2 × 8 × s, so s = 25 m.\nWet: a = 4000 ÷ 1000 = 4 m/s²; 400 = 2 × 4 × s, so s = 50 m.\nHalf the braking force doubles the braking distance."
            }
          },
          {
            "block_type": "worked_example",
            "page": 10,
            "content": {
              "title": "Example 4 (effect of mass)",
              "body": "A lorry of mass 2000 kg travels at 20 m/s and has the same braking force (8000 N) as the\n1000 kg car in Example 3.\na = 8000 ÷ 2000 = 4 m/s²; 400 = 2 × 4 × s, so s = 50 m.\nDouble the mass gives double the braking distance (thinking distance is not affected by\nmass)."
            }
          },
          {
            "block_type": "worked_example",
            "page": 10,
            "content": {
              "title": "Example 5 (explain)",
              "body": "Explain why using a mobile phone while driving increases the stopping distance.\nThe driver is distracted, so the reaction time increases. The car travels further at\nconstant speed before the brakes are applied, so the thinking distance (and the\nstopping distance) increases."
            }
          },
          {
            "block_type": "worked_example",
            "page": 10,
            "content": {
              "title": "Example 6 (explain)",
              "body": "Explain why the stopping distance in rain is greater than on a dry day.\nThere is less friction between the tyres and the wet road, so the braking force is\nsmaller. The deceleration is smaller, so the braking distance is greater."
            }
          },
          {
            "block_type": "heading",
            "page": 11,
            "content": {
              "level": 2,
              "text": "1.24 Falling objects and terminal velocity"
            }
          },
          {
            "block_type": "heading",
            "page": 11,
            "content": {
              "level": 3,
              "text": "Forces on a falling object"
            }
          },
          {
            "block_type": "list",
            "page": 11,
            "content": {
              "items": [
                "Weight (W = mg) acts downwards. It stays constant.",
                "Air resistance (drag) acts upwards, opposing the motion. It increases with speed."
              ]
            }
          },
          {
            "block_type": "paragraph",
            "page": 11,
            "content": {
              "text": "Without air resistance (in a vacuum) the only force is weight, so every object accelerates at g, whatever its mass."
            }
          },
          {
            "block_type": "heading",
            "page": 11,
            "content": {
              "level": 3,
              "text": "Why a falling object reaches terminal velocity"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 11,
            "content": {
              "items": [
                "At the start the object is at rest, so air resistance is zero. The resultant force is the weight and the acceleration is g (10 m/s²).",
                "The object speeds up, so air resistance increases.",
                "The resultant force (weight − air resistance) gets smaller, so the acceleration decreases. The object is still speeding up.",
                "Eventually air resistance equals the weight. The forces are balanced and the resultant force is zero.",
                "The acceleration is zero, so the object falls at a constant speed. This is the terminal velocity."
              ]
            }
          },
          {
            "block_type": "definition",
            "page": 11,
            "content": {
              "term": "Terminal velocity",
              "text": "At terminal velocity: air resistance = weight, resultant force = 0 N, acceleration = 0 m/s²."
            }
          },
          {
            "block_type": "diagram",
            "page": 11,
            "content": {
              "imageUrl": "/diagrams/forces-and-motion/p11-fig7.png",
              "caption": "Figure 7: Velocity–time graphs for falling objects",
              "alt": "Figure 7: Velocity–time graphs for falling objects"
            }
          },
          {
            "block_type": "heading",
            "page": 11,
            "content": {
              "level": 3,
              "text": "Skydiver with a parachute"
            }
          },
          {
            "block_type": "diagram",
            "page": 11,
            "content": {
              "imageUrl": "/diagrams/forces-and-motion/p11-fig8.png",
              "caption": "Figure 8: Forces during a skydive",
              "alt": "Figure 8: Forces during a skydive"
            }
          },
          {
            "block_type": "list",
            "page": 12,
            "content": {
              "items": [
                "When the parachute opens the area is much bigger, so the air resistance suddenly becomes larger than the weight.",
                "The resultant force acts upwards, so the skydiver decelerates.",
                "As the speed falls, air resistance decreases until it again equals the weight. The skydiver then falls at a new, lower terminal velocity.",
                "Terminal velocity is greater for a heavier object, and smaller for an object with a larger area or a less streamlined shape."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 12,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 12,
            "content": {
              "title": "Example 1 (start of the fall)",
              "body": "A skydiver of mass 80 kg (weight 800 N) leaves the plane. Air resistance is 0 N.\nResultant = 800 N down. a = 800 ÷ 80 = 10 m/s²"
            }
          },
          {
            "block_type": "worked_example",
            "page": 12,
            "content": {
              "title": "Example 2 (speeding up)",
              "body": "Later, air resistance is 500 N.\nResultant = 800 − 500 = 300 N down. a = 300 ÷ 80 = 3.75 m/s²"
            }
          },
          {
            "block_type": "worked_example",
            "page": 12,
            "content": {
              "title": "Example 3 (terminal velocity)",
              "body": "The air resistance reaches 800 N.\nResultant = 800 − 800 = 0 N. The acceleration is zero, so the speed is constant."
            }
          },
          {
            "block_type": "worked_example",
            "page": 12,
            "content": {
              "title": "Example 4 (parachute opens)",
              "body": "The parachute opens and the air resistance becomes 3200 N.\nResultant = 3200 − 800 = 2400 N upwards. a = 2400 ÷ 80 = 30 m/s² upwards (a\ndeceleration)."
            }
          },
          {
            "block_type": "worked_example",
            "page": 12,
            "content": {
              "title": "Example 5 (new terminal velocity)",
              "body": "With the parachute open the skydiver slows until the air resistance is again 800 N.\nResultant = 0 N, so the skydiver falls at a constant, lower speed, safe for landing."
            }
          },
          {
            "block_type": "worked_example",
            "page": 12,
            "content": {
              "title": "Example 6 (no air)",
              "body": "On the Moon an astronaut drops a hammer and a feather. There is no air.\nThere is no air resistance, so both have a = g = 1.6 m/s² and land at the same time."
            }
          },
          {
            "block_type": "worked_example",
            "page": 12,
            "content": {
              "title": "Example 7 (explain)",
              "body": "Explain why a sheet of paper falls more slowly than a coin of the same mass.\nThe paper has a larger area, so it has more air resistance at the same speed. Air\nresistance equals the weight at a lower speed, so its terminal velocity is lower."
            }
          },
          {
            "block_type": "heading",
            "page": 13,
            "content": {
              "level": 2,
              "text": "Summary and common exam mistakes"
            }
          },
          {
            "block_type": "table",
            "page": 13,
            "content": {
              "headers": [
                "Spec point",
                "Key idea"
              ],
              "rows": [
                [
                  "1.20",
                  "F = m × a (resultant force). 1 N = 1 kg m/s²"
                ],
                [
                  "1.21",
                  "W = m × g, g = 10 N/kg on Earth. Mass in kg, weight in N"
                ],
                [
                  "1.22",
                  "Stopping distance = thinking distance + braking distance; thinking distance = speed × reaction time"
                ],
                [
                  "1.23",
                  "Speed, reaction time, mass, road condition, tyres and brakes all affect stopping distance"
                ],
                [
                  "1.24",
                  "Terminal velocity: air resistance = weight, resultant force = 0"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 13,
            "content": {
              "level": 3,
              "text": "Common exam mistakes"
            }
          },
          {
            "block_type": "common_mistakes",
            "page": 13,
            "content": {
              "title": "Common exam mistakes",
              "items": [
                "Using a single force in F = ma instead of the resultant force.",
                "Mixing up mass (kg) and weight (N), or writing the weight of a 5 kg object as 5 N.",
                "Saying that heavier objects always fall faster. In a vacuum all fall at the same rate; in air, terminal velocity depends on weight and area.",
                "Saying that at terminal velocity “there are no forces”. There are two forces and they are balanced.",
                "Saying that the car stops at once when the brakes are applied. The thinking distance is travelled first.",
                "Saying that doubling the speed doubles the braking distance. It makes it four times greater.",
                "Missing units, or writing N instead of N/kg for g, or m/s instead of m/s² for acceleration."
              ]
            }
          }
        ],
        "formulas": [
          {
            "title": "Resultant force",
            "equation_latex": "F = m \\times a",
            "equation_plain": "F = m × a",
            "units_note": "N = kg × m/s²",
            "source_page_number": 2
          },
          {
            "title": "Weight",
            "equation_latex": "W = m \\times g",
            "equation_plain": "W = m × g",
            "units_note": "N = kg × N/kg",
            "source_page_number": 4
          }
        ],
        "numericals": [
          {
            "title": "Rocket upward acceleration with weight",
            "problem_statement": "A rocket of mass 2000 kg has an upward thrust of 50 000 N (g = 10 N/kg). Calculate its upward acceleration.",
            "formula_used": "W = mg; a = F_resultant ÷ m",
            "solution_steps": [
              "Weight = 2000 × 10 = 20 000 N down",
              "Resultant = 50 000 − 20 000 = 30 000 N up",
              "a = 30 000 ÷ 2000 = 15 m/s² upwards"
            ],
            "final_answer": "15 m/s² upwards",
            "difficulty": "medium",
            "source_page_number": 3
          }
        ],
        "practicals": [],
        "flashcards": [
          {
            "front_text": "What happens to braking distance if speed doubles?",
            "back_text": "Braking distance becomes four times greater (s ∝ v²)."
          },
          {
            "front_text": "Why does a skydiver reach terminal velocity?",
            "back_text": "Air resistance increases with speed until it equals weight; resultant force is 0 N so acceleration is 0."
          }
        ],
        "questions": [
          {
            "prompt": "Which factor increases ONLY the thinking distance?",
            "explanation": "Reaction time (e.g. tiredness, alcohol, distractions) increases thinking distance only.",
            "options": [
              {
                "label": "A",
                "text": "Icy road surface",
                "is_correct": false
              },
              {
                "label": "B",
                "text": "Worn brake pads",
                "is_correct": false
              },
              {
                "label": "C",
                "text": "Driver tiredness",
                "is_correct": true
              },
              {
                "label": "D",
                "text": "Greater vehicle mass",
                "is_correct": false
              }
            ]
          }
        ]
      },
      {
        "topic_number": "Topic 4",
        "title": "Momentum and Newton’s Third Law",
        "slug": "momentum-and-newtons-third-law",
        "pdf_filename": "Topic 4 - Momentum and Newtons Third Law.pdf",
        "page_count": 15,
        "estimated_read_minutes": 16,
        "overview": "Momentum p = mv (1.25P), momentum and safety features (1.26P), conservation of momentum (1.27P), force and change in momentum (1.28P), and Newton’s third law (1.29P).",
        "subtopics": [
          {
            "spec_code": "1.25P",
            "title": "Momentum",
            "slug": "momentum"
          },
          {
            "spec_code": "1.26P",
            "title": "Use the idea of momentum to explain safety features",
            "slug": "momentum-safety-features"
          },
          {
            "spec_code": "1.27P",
            "title": "Conservation of momentum",
            "slug": "conservation-of-momentum"
          },
          {
            "spec_code": "1.28P",
            "title": "Force and change in momentum",
            "slug": "force-change-in-momentum"
          },
          {
            "spec_code": "1.29P",
            "title": "Newton’s third law",
            "slug": "newtons-third-law"
          }
        ],
        "blocks": [
          {
            "block_type": "important_note",
            "page": 1,
            "content": {
              "title": "Contents",
              "items": [
                "Momentum",
                "Momentum and safety features",
                "Conservation of momentum",
                "Force and change in momentum",
                "Newton’s third law",
                "Practical: demonstrating Newton’s third law",
                "Formula summary and common exam mistakes"
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "1.25P Momentum"
            }
          },
          {
            "block_type": "definition",
            "page": 2,
            "content": {
              "term": "Equation",
              "text": "momentum = mass × velocity\np = m × v Rearranged: m = p ÷ v and v = p ÷ m"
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
                  "p",
                  "momentum",
                  "kg m/s"
                ],
                [
                  "m",
                  "mass",
                  "kg"
                ],
                [
                  "v",
                  "velocity",
                  "m/s"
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
                "Momentum measures how hard it is to stop a moving object. It depends on both its mass and its velocity.",
                "Momentum is a vector: it has size and direction. Its direction is the same as the direction of the velocity.",
                "Choose one direction as positive (for example right = +). Momentum in the opposite direction is negative.",
                "A stationary object has zero momentum, whatever its mass.",
                "Always convert to kg and m/s before substituting (g ÷ 1000, km/h ÷ 3.6).",
                "The unit is kg m/s. It is also equal to N s."
              ]
            }
          },
          {
            "block_type": "diagram",
            "page": 2,
            "content": {
              "imageUrl": "/diagrams/momentum-and-newtons-third-law/p2-fig1.png",
              "caption": "Figure 1: Momentum of everyday moving objects",
              "alt": "Figure 1: Momentum of everyday moving objects"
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
              "title": "Example 1 (find momentum)",
              "body": "A car of mass 1000 kg travels at 20 m/s.\np = m × v = 1000 × 20 = 20 000 kg m/s"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 2 (unit conversion: grams)",
              "body": "A 150 g cricket ball moves at 24 m/s.\nm = 150 ÷ 1000 = 0.15 kg\np = 0.15 × 24 = 3.6 kg m/s"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 3 (unit conversion: km/h)",
              "body": "A 800 kg car travels at 72 km/h.\nv = 72 ÷ 3.6 = 20 m/s\np = 800 × 20 = 16 000 kg m/s"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 4 (find velocity)",
              "body": "A 60 kg runner has momentum 300 kg m/s.\nv = p ÷ m = 300 ÷ 60 = 5 m/s"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 5 (find mass)",
              "body": "An object moving at 12 m/s has momentum 2400 kg m/s.\nm = p ÷ v = 2400 ÷ 12 = 200 kg"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 6 (comparing)",
              "body": "A lorry (8000 kg) moves at 5 m/s. A car (1000 kg) moves at 30 m/s.\nLorry: 8000 × 5 = 40 000 kg m/s. Car: 1000 × 30 = 30 000 kg m/s.\nThe lorry has the greater momentum, even though it is slower."
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 7 (direction)",
              "body": "A 2 kg trolley moves right at 3 m/s. A 3 kg trolley moves left at 2 m/s. Right is positive.\nTrolley 1: p = 2 × 3 = +6 kg m/s\nTrolley 2: p = 3 × (−2) = −6 kg m/s\nTotal momentum = 6 + (−6) = 0 kg m/s"
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 2,
              "text": "1.26P Use the idea of momentum to explain safety features"
            }
          },
          {
            "block_type": "paragraph",
            "page": 4,
            "content": {
              "text": "When a moving object is brought to rest, its momentum falls to zero. The change in momentum is fixed by its mass and velocity. The force depends on how long the change takes."
            }
          },
          {
            "block_type": "definition",
            "page": 4,
            "content": {
              "term": "Idea",
              "text": "force = change in momentum ÷ time taken\nF = Δp ÷ t\nSame Δp, longer time → smaller force."
            }
          },
          {
            "block_type": "diagram",
            "page": 4,
            "content": {
              "imageUrl": "/diagrams/momentum-and-newtons-third-law/p4-fig2.png",
              "caption": "Figure 2: A crumple zone increases the collision time and reduces the force",
              "alt": "Figure 2: A crumple zone increases the collision time and reduces the force"
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Safety features and how they work"
            }
          },
          {
            "block_type": "table",
            "page": 4,
            "content": {
              "headers": [
                "Safety feature",
                "How it uses momentum"
              ],
              "rows": [
                [
                  "Crumple zone (car)",
                  "Front and rear crumple, so the car takes longer to stop. The force on the car and passengers is smaller."
                ],
                [
                  "Seat belt",
                  "Stretches slightly, so the passenger stops over a longer time. It also stops the passenger hitting the windscreen."
                ],
                [
                  "Air bag",
                  "Inflates and compresses, so the head and chest slow down over a longer time. It also spreads the force over a larger area."
                ],
                [
                  "Cycle helmet",
                  "The foam lining crushes, so the head takes longer to stop."
                ],
                [
                  "Crash mat / playground surface",
                  "Soft material compresses, increasing the stopping time."
                ],
                [
                  "Bending the knees when landing",
                  "The body slows down over a longer time, so the force on the legs is smaller."
                ],
                [
                  "Pulling the hands back when catching a ball",
                  "Increases the time to stop the ball, so the force on the hands is smaller."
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
                "Safety features do not reduce the change in momentum. They increase the time of the collision.",
                "A longer time means a smaller force, so less risk of injury."
              ]
            }
          },
          {
            "block_type": "list",
            "page": 5,
            "content": {
              "items": [
                "Many features also spread the force over a larger area, which reduces the pressure on the body."
              ]
            }
          },
          {
            "block_type": "definition",
            "page": 5,
            "content": {
              "term": "How to answer an “explain” question",
              "text": "1. The passenger's momentum changes from mp to zero (the change is the same).\n2. The feature increases the time taken to stop.\n3. Using F = Δp ÷ t, a longer time gives a smaller force on the passenger."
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
              "title": "Example 1 (crumple zone)",
              "body": "A 1000 kg car at 20 m/s stops in a crash.\nΔp = 1000 × 20 = 20 000 kg m/s\nStopping in 0.1 s: F = 20 000 ÷ 0.1 = 200 000 N\nWith a crumple zone, stopping in 0.4 s: F = 20 000 ÷ 0.4 = 50 000 N"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 2 (seat belt)",
              "body": "A 70 kg passenger travels at 15 m/s. Δp = 70 × 15 = 1050 kg m/s.\nWith a seat belt (0.5 s): F = 1050 ÷ 0.5 = 2100 N\nHitting the dashboard (0.05 s): F = 1050 ÷ 0.05 = 21 000 N\nThe seat belt gives a force ten times smaller."
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 3 (catching a ball)",
              "body": "A 0.16 kg ball at 25 m/s is caught. Δp = 0.16 × 25 = 4 kg m/s.\nHands fixed (0.02 s): F = 4 ÷ 0.02 = 200 N\nHands move back (0.10 s): F = 4 ÷ 0.10 = 40 N"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 4 (explain: air bag)",
              "body": "An air bag inflates in a crash.\nThe driver's momentum must fall to zero. The air bag compresses, so the time to stop is\nlonger. Since F = Δp ÷ t, the force on the driver is smaller. The bag also spreads the\nforce over a larger area."
            }
          },
          {
            "block_type": "common_mistakes",
            "page": 5,
            "content": {
              "title": "Common mistake",
              "text": "Do not say safety features “reduce the momentum” or “reduce the change in momentum”.\nThe change in momentum is the same. They increase the time, which reduces the\nforce."
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 2,
              "text": "1.27P Conservation of momentum"
            }
          },
          {
            "block_type": "definition",
            "page": 6,
            "content": {
              "term": "Rule",
              "text": "In a closed system (no external forces), the total momentum before an event = the\ntotal momentum after.\ntotal momentum before = total momentum after"
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 3,
              "text": "Method"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 6,
            "content": {
              "items": [
                "Choose a positive direction (usually the direction of the first object).",
                "Calculate the total momentum before (use negative values for the opposite direction).",
                "Write the total momentum after, using the unknown.",
                "Make the two totals equal and solve.",
                "Check the sign: a negative answer means motion in the negative direction."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 3,
              "text": "Types of event"
            }
          },
          {
            "block_type": "table",
            "page": 6,
            "content": {
              "headers": [
                "Event",
                "Equation"
              ],
              "rows": [
                [
                  "Objects collide and stick together",
                  "m₁u₁ + m₂u₂ = (m₁ + m₂)v"
                ],
                [
                  "Objects collide and bounce apart",
                  "m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂"
                ],
                [
                  "Explosion or push-off from rest",
                  "0 = m₁v₁ + m₂v₂ (the two momenta are equal and opposite)"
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
                "Momentum is conserved in all collisions and explosions if no external force acts.",
                "In an explosion from rest, the total momentum stays zero. The objects move in opposite directions with equal and opposite momentum.",
                "The lighter object moves away with the greater speed.",
                "When objects stick together, add their masses after the collision."
              ]
            }
          },
          {
            "block_type": "diagram",
            "page": 6,
            "content": {
              "imageUrl": "/diagrams/momentum-and-newtons-third-law/p6-fig3.png",
              "caption": "Figure 3: Collision where the trolleys stick together (Example 1)",
              "alt": "Figure 3: Collision where the trolleys stick together (Example 1)"
            }
          },
          {
            "block_type": "diagram",
            "page": 7,
            "content": {
              "imageUrl": "/diagrams/momentum-and-newtons-third-law/p7-fig4.png",
              "caption": "Figure 4: Explosion from rest (Example 3)",
              "alt": "Figure 4: Explosion from rest (Example 3)"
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
              "title": "Example 1 (stick together)",
              "body": "A 2 kg trolley at 3 m/s hits a 1 kg trolley at rest. They stick together.\nBefore: 2 × 3 + 1 × 0 = 6 kg m/s\nAfter: (2 + 1) × v = 3v\n3v = 6, so v = 2 m/s"
            }
          },
          {
            "block_type": "worked_example",
            "page": 7,
            "content": {
              "title": "Example 2 (bounce apart)",
              "body": "A 3 kg trolley at 4 m/s hits a 1 kg trolley at rest. The 3 kg trolley continues at 2 m/s.\nBefore: 3 × 4 = 12 kg m/s\nAfter: 3 × 2 + 1 × v = 6 + v\n6 + v = 12, so v = 6 m/s"
            }
          },
          {
            "block_type": "worked_example",
            "page": 7,
            "content": {
              "title": "Example 3 (explosion)",
              "body": "Trolley A (2 kg) and trolley B (1 kg) are at rest. A spring pushes them apart. B moves right\nat 4 m/s.\nBefore: total = 0\nAfter: 2 × v + 1 × 4 = 0, so 2v = −4\nv = −2 m/s (A moves left at 2 m/s)"
            }
          },
          {
            "block_type": "worked_example",
            "page": 7,
            "content": {
              "title": "Example 4 (opposite directions)",
              "body": "A 4 kg trolley at 5 m/s (right) hits a 6 kg trolley moving at 3 m/s (left). They stick together.\nBefore: 4 × 5 + 6 × (−3) = 20 − 18 = 2 kg m/s\nAfter: 10v = 2\nv = +0.2 m/s (to the right)"
            }
          },
          {
            "block_type": "worked_example",
            "page": 8,
            "content": {
              "title": "Example 5 (find a mass)",
              "body": "A 1200 kg car at 10 m/s hits a stationary car. They stick together and move at 4 m/s.\nBefore: 1200 × 10 = 12 000 kg m/s\nAfter: (1200 + m) × 4 = 12 000\n1200 + m = 3000, so m = 1800 kg"
            }
          },
          {
            "block_type": "worked_example",
            "page": 8,
            "content": {
              "title": "Example 6 (recoil)",
              "body": "A 4 kg rifle fires a 0.02 kg bullet at 400 m/s.\nBullet momentum = 0.02 × 400 = 8 kg m/s\nRifle momentum = −8 kg m/s\nv = −8 ÷ 4 = −2 m/s (the rifle recoils at 2 m/s)"
            }
          },
          {
            "block_type": "heading",
            "page": 9,
            "content": {
              "level": 2,
              "text": "1.28P Force and change in momentum"
            }
          },
          {
            "block_type": "definition",
            "page": 9,
            "content": {
              "term": "Equation",
              "text": "force = change in momentum ÷ time taken\nF = (mv − mu) ÷ t\nRearranged: t = (mv − mu) ÷ F and mv − mu = F × t"
            }
          },
          {
            "block_type": "table",
            "page": 9,
            "content": {
              "headers": [
                "Symbol",
                "Meaning",
                "Unit"
              ],
              "rows": [
                [
                  "F",
                  "resultant force",
                  "N"
                ],
                [
                  "m",
                  "mass",
                  "kg"
                ],
                [
                  "v",
                  "final velocity",
                  "m/s"
                ],
                [
                  "u",
                  "initial velocity",
                  "m/s"
                ],
                [
                  "mv − mu",
                  "change in momentum (Δp)",
                  "kg m/s"
                ],
                [
                  "t",
                  "time taken",
                  "s"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 9,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 9,
            "content": {
              "items": [
                "Force is the rate of change of momentum.",
                "Starting from rest: u = 0. Coming to a stop: v = 0.",
                "If the velocity reverses (a rebound), v and u have opposite signs. Be careful with the signs.",
                "A negative force acts in the negative direction (opposite to the motion).",
                "Link to F = ma: if m is constant, F = m(v − u) ÷ t = m × a.",
                "1 N = 1 kg m/s²."
              ]
            }
          },
          {
            "block_type": "diagram",
            "page": 9,
            "content": {
              "imageUrl": "/diagrams/momentum-and-newtons-third-law/p9-fig5.png",
              "caption": "Figure 5: Ball rebounding from a wall (Example 4)",
              "alt": "Figure 5: Ball rebounding from a wall (Example 4)"
            }
          },
          {
            "block_type": "heading",
            "page": 9,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 9,
            "content": {
              "title": "Example 1 (speeding up)",
              "body": "A 1000 kg car speeds up from 10 m/s to 25 m/s in 5 s.\nΔp = 1000 × 25 − 1000 × 10 = 15 000 kg m/s\nF = 15 000 ÷ 5 = 3000 N"
            }
          },
          {
            "block_type": "worked_example",
            "page": 10,
            "content": {
              "title": "Example 2 (from rest)",
              "body": "A 0.06 kg tennis ball is hit from rest to 40 m/s. The racket is in contact for 0.01 s.\nΔp = 0.06 × 40 − 0 = 2.4 kg m/s\nF = 2.4 ÷ 0.01 = 240 N"
            }
          },
          {
            "block_type": "worked_example",
            "page": 10,
            "content": {
              "title": "Example 3 (braking)",
              "body": "An 800 kg car slows from 25 m/s to rest in 4 s.\nΔp = 0 − 800 × 25 = −20 000 kg m/s\nF = −20 000 ÷ 4 = −5000 N (5000 N opposite to the motion)"
            }
          },
          {
            "block_type": "worked_example",
            "page": 10,
            "content": {
              "title": "Example 4 (rebound)",
              "body": "A 0.5 kg ball hits a wall at 10 m/s and rebounds at 6 m/s. Contact time = 0.02 s. Towards\nthe wall is positive.\nΔp = 0.5 × (−6) − 0.5 × 10 = −3 − 5 = −8 kg m/s\nF = −8 ÷ 0.02 = −400 N (400 N away from the wall)"
            }
          },
          {
            "block_type": "worked_example",
            "page": 10,
            "content": {
              "title": "Example 5 (find time)",
              "body": "A constant force of 20 N changes the momentum of a trolley by 60 kg m/s.\nt = Δp ÷ F = 60 ÷ 20 = 3 s"
            }
          },
          {
            "block_type": "worked_example",
            "page": 10,
            "content": {
              "title": "Example 6 (football kick)",
              "body": "A 0.45 kg football is kicked from rest to 20 m/s. The contact time is 0.01 s.\nΔp = 0.45 × 20 = 9 kg m/s\nF = 9 ÷ 0.01 = 900 N"
            }
          },
          {
            "block_type": "worked_example",
            "page": 10,
            "content": {
              "title": "Example 7 (link to F = ma)",
              "body": "A 2 kg trolley speeds up from 1 m/s to 7 m/s in 3 s.\nUsing momentum: Δp = 2 × 7 − 2 × 1 = 12; F = 12 ÷ 3 = 4 N\nUsing F = ma: a = 6 ÷ 3 = 2 m/s²; F = 2 × 2 = 4 N. The answers match."
            }
          },
          {
            "block_type": "heading",
            "page": 11,
            "content": {
              "level": 2,
              "text": "1.29P Newton’s third law"
            }
          },
          {
            "block_type": "definition",
            "page": 11,
            "content": {
              "term": "Newton’s third law",
              "text": "If object A exerts a force on object B, then object B exerts an equal and opposite\nforce on object A."
            }
          },
          {
            "block_type": "heading",
            "page": 11,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 11,
            "content": {
              "items": [
                "The two forces are equal in size and opposite in direction.",
                "They are the same type of force (both contact, both gravitational, both magnetic, and so on).",
                "They act on different objects, so they do not cancel each other out.",
                "They act at the same time: neither force comes first.",
                "Forces always come in pairs, which are called an interaction pair."
              ]
            }
          },
          {
            "block_type": "diagram",
            "page": 11,
            "content": {
              "imageUrl": "/diagrams/momentum-and-newtons-third-law/p11-fig6.png",
              "caption": "Figure 6: Interaction pairs act on different objects",
              "alt": "Figure 6: Interaction pairs act on different objects"
            }
          },
          {
            "block_type": "heading",
            "page": 11,
            "content": {
              "level": 3,
              "text": "Examples of interaction pairs"
            }
          },
          {
            "block_type": "table",
            "page": 11,
            "content": {
              "headers": [
                "Force 1",
                "Force 2 (equal and opposite)"
              ],
              "rows": [
                [
                  "Foot pushes backwards on the ground",
                  "Ground pushes forwards on the foot"
                ],
                [
                  "Swimmer pushes water backwards",
                  "Water pushes the swimmer forwards"
                ],
                [
                  "Rocket pushes exhaust gas downwards",
                  "Gas pushes the rocket upwards"
                ],
                [
                  "Earth pulls you down (your weight)",
                  "You pull the Earth up with the same force"
                ],
                [
                  "Book pushes down on the table",
                  "Table pushes up on the book"
                ],
                [
                  "Balloon pushes air out",
                  "Air pushes the balloon forward"
                ],
                [
                  "Hammer pushes on the nail",
                  "Nail pushes back on the hammer"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 11,
            "content": {
              "level": 3,
              "text": "Link to conservation of momentum"
            }
          },
          {
            "block_type": "paragraph",
            "page": 11,
            "content": {
              "text": "When two objects collide, each exerts a force on the other. By Newton's third law the forces are equal and opposite and act for the same time. So the changes in momentum are equal and opposite, and the total momentum stays the same."
            }
          },
          {
            "block_type": "heading",
            "page": 12,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 12,
            "content": {
              "title": "Example 1 (equal and opposite)",
              "body": "A student pushes a wall with a force of 80 N.\nThe wall pushes back on the student with 80 N, in the opposite direction."
            }
          },
          {
            "block_type": "worked_example",
            "page": 12,
            "content": {
              "title": "Example 2 (identify the pair)",
              "body": "A football is kicked. The foot exerts a force on the ball.\nThe pair is the force of the ball on the foot. It is equal in size and opposite in direction,\nand acts on the foot."
            }
          },
          {
            "block_type": "worked_example",
            "page": 12,
            "content": {
              "title": "Example 3 (rocket)",
              "body": "Explain how a rocket accelerates in space.\nThe rocket pushes hot gas backwards. By Newton's third law the gas pushes the rocket\nforwards with an equal force. The gas gains backward momentum and the rocket gains\nforward momentum."
            }
          },
          {
            "block_type": "worked_example",
            "page": 12,
            "content": {
              "title": "Example 4 (momentum link)",
              "body": "Trolley A pushes trolley B with a force of 6 N for 0.5 s.\nMomentum change of B = 6 × 0.5 = +3 kg m/s\nTrolley B pushes A with 6 N for 0.5 s. Momentum change of A = −3 kg m/s\nTotal change = 3 + (−3) = 0. Momentum is conserved."
            }
          },
          {
            "block_type": "worked_example",
            "page": 12,
            "content": {
              "title": "Example 5 (skateboarders)",
              "body": "Two skaters of equal mass stand still, then push each other apart.\nThe forces on each are equal and opposite, so each gains the same speed in opposite\ndirections. If one skater has twice the mass, that skater moves at half the speed."
            }
          },
          {
            "block_type": "common_mistakes",
            "page": 12,
            "content": {
              "title": "Common mistake",
              "text": "Weight and the normal (contact) force from a table are NOT a third-law pair. They\nact on the same object. The pair of your weight (Earth pulls you) is the force you pull the\nEarth with.\nDo not say the pair forces “cancel”. They act on different objects."
            }
          },
          {
            "block_type": "heading",
            "page": 13,
            "content": {
              "level": 2,
              "text": "Practical: Demonstrate Newton’s third law (1.29P)"
            }
          },
          {
            "block_type": "heading",
            "page": 13,
            "content": {
              "level": 3,
              "text": "Investigation A: two newton meters"
            }
          },
          {
            "block_type": "paragraph",
            "page": 13,
            "content": {
              "text": "Aim: Show that when two objects interact, the forces they exert on each other are equal and opposite."
            }
          },
          {
            "block_type": "paragraph",
            "page": 13,
            "content": {
              "text": "Apparatus: two newton meters (0–10 N), clamp and stand, string, two dynamics trolleys, a smooth bench, a spring plunger or magnets."
            }
          },
          {
            "block_type": "diagram",
            "page": 13,
            "content": {
              "imageUrl": "/diagrams/momentum-and-newtons-third-law/p13-fig7.png",
              "caption": "Figure 7: Practical set-up",
              "alt": "Figure 7: Practical set-up"
            }
          },
          {
            "block_type": "heading",
            "page": 13,
            "content": {
              "level": 3,
              "text": "Variables"
            }
          },
          {
            "block_type": "table",
            "page": 13,
            "content": {
              "headers": [
                "Type",
                "Variable"
              ],
              "rows": [
                [
                  "Independent",
                  "Size of the pull on newton meter B"
                ],
                [
                  "Dependent",
                  "Readings on newton meters A and B"
                ],
                [
                  "Control",
                  "Same two meters, both zeroed, held horizontal, hooked directly together"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 13,
            "content": {
              "level": 3,
              "text": "Method"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 13,
            "content": {
              "items": [
                "Check that both newton meters read zero with no load. Note any zero error.",
                "Clamp newton meter A horizontally to the stand.",
                "Hook newton meter B to the hook of A.",
                "Pull B steadily away until A reads 2.0 N. Hold the pull steady.",
                "Read both meters at the same time and record the readings.",
                "Repeat for 4.0 N and 6.0 N.",
                "Compare the two readings each time."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 13,
            "content": {
              "level": 3,
              "text": "Sample results"
            }
          },
          {
            "block_type": "table",
            "page": 13,
            "content": {
              "headers": [
                "Reading A (N)",
                "Reading B (N)",
                "Difference (N)"
              ],
              "rows": [
                [
                  "2.0",
                  "2.0",
                  "0.0"
                ],
                [
                  "4.0",
                  "4.0",
                  "0.0"
                ],
                [
                  "6.0",
                  "5.9",
                  "0.1"
                ]
              ]
            }
          },
          {
            "block_type": "paragraph",
            "page": 13,
            "content": {
              "text": "Conclusion: The readings are equal within the reading uncertainty. The forces are equal in size and, because A is pulled one way and B the other, opposite in direction."
            }
          },
          {
            "block_type": "heading",
            "page": 13,
            "content": {
              "level": 3,
              "text": "Investigation B: trolleys pushed apart"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 13,
            "content": {
              "items": [
                "Place two trolleys touching on a smooth bench. One has a spring plunger.",
                "Release the plunger. The trolleys move apart."
              ]
            }
          },
          {
            "block_type": "ordered_list",
            "page": 14,
            "content": {
              "items": [
                "With equal masses, they move apart at the same speed.",
                "Add a 1 kg mass to one trolley (so it is twice the mass). The lighter trolley now moves at about twice the speed."
              ]
            }
          },
          {
            "block_type": "paragraph",
            "page": 14,
            "content": {
              "text": "This shows equal and opposite forces for the same time, giving equal and opposite momentum changes."
            }
          },
          {
            "block_type": "heading",
            "page": 14,
            "content": {
              "level": 3,
              "text": "Sources of error and improvements"
            }
          },
          {
            "block_type": "table",
            "page": 14,
            "content": {
              "headers": [
                "Problem",
                "Improvement"
              ],
              "rows": [
                [
                  "Zero error on a newton meter",
                  "Check the zero before use and correct the readings"
                ],
                [
                  "Readings change as the hand moves",
                  "Hold the pull steady, or use force sensors and a data logger"
                ],
                [
                  "Meters not horizontal (weight affects the reading)",
                  "Clamp both meters horizontally"
                ],
                [
                  "Parallax when reading the scale",
                  "Read at eye level"
                ],
                [
                  "Reading the two meters at different times",
                  "Video both meters, or use two force sensors recording together"
                ],
                [
                  "Friction on the bench slows the trolleys",
                  "Use a smooth bench or a friction-compensated track"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 14,
            "content": {
              "level": 3,
              "text": "Safety"
            }
          },
          {
            "block_type": "list",
            "page": 14,
            "content": {
              "items": [
                "Do not stretch a newton meter beyond its maximum reading.",
                "Keep feet clear of falling trolleys and clamp stands. Catch trolleys at the bench edge with a box or cushion.",
                "Wear eye protection when using springs or elastic."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 15,
            "content": {
              "level": 2,
              "text": "Formula summary and common exam mistakes"
            }
          },
          {
            "block_type": "table",
            "page": 15,
            "content": {
              "headers": [
                "Relationship",
                "Equation"
              ],
              "rows": [
                [
                  "Momentum",
                  "p = m × v (kg m/s)"
                ],
                [
                  "Change in momentum",
                  "Δp = mv − mu"
                ],
                [
                  "Force and change in momentum",
                  "F = (mv − mu) ÷ t"
                ],
                [
                  "Conservation of momentum",
                  "total momentum before = total momentum after"
                ],
                [
                  "Collision (stick together)",
                  "m₁u₁ + m₂u₂ = (m₁ + m₂)v"
                ],
                [
                  "Explosion from rest",
                  "0 = m₁v₁ + m₂v₂"
                ],
                [
                  "Safety features",
                  "longer time → smaller force (same Δp)"
                ],
                [
                  "Newton’s third law",
                  "equal and opposite forces on different objects"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 15,
            "content": {
              "level": 3,
              "text": "Common exam mistakes"
            }
          },
          {
            "block_type": "common_mistakes",
            "page": 15,
            "content": {
              "title": "Common exam mistakes",
              "items": [
                "Not converting g to kg or km/h to m/s before calculating.",
                "Ignoring direction. Momentum in the opposite direction must be negative.",
                "Giving the unit of momentum as N or m/s instead of kg m/s.",
                "Saying safety features reduce the momentum. They increase the time and reduce the force.",
                "Forgetting to add the masses after objects stick together.",
                "Using u and v the wrong way round in F = (mv − mu) ÷ t, which gives the wrong sign.",
                "Saying Newton’s third law forces cancel. They act on different objects.",
                "Treating weight and the normal contact force as a third-law pair."
              ]
            }
          }
        ],
        "formulas": [
          {
            "title": "Momentum",
            "equation_latex": "p = m \\times v",
            "equation_plain": "p = m × v",
            "units_note": "kg m/s (or N s)",
            "source_page_number": 2
          },
          {
            "title": "Force from momentum change",
            "equation_latex": "F = \\frac{mv - mu}{t}",
            "equation_plain": "F = (mv - mu) ÷ t",
            "units_note": "N",
            "source_page_number": 9
          }
        ],
        "numericals": [
          {
            "title": "Collision where trolleys stick together",
            "problem_statement": "A 2 kg trolley at 3 m/s hits a 1 kg trolley at rest. They stick together. Find their combined velocity.",
            "formula_used": "m₁u₁ + m₂u₂ = (m₁ + m₂)v",
            "solution_steps": [
              "Before: 2 × 3 + 1 × 0 = 6 kg m/s",
              "After: (2 + 1) × v = 3v",
              "3v = 6 → v = 2 m/s"
            ],
            "final_answer": "2 m/s",
            "difficulty": "easy",
            "source_page_number": 7
          }
        ],
        "practicals": [
          {
            "title": "1.29P Practical: Demonstrate Newton’s third law",
            "aim": "Show that when two objects interact, the forces they exert on each other are equal and opposite.",
            "apparatus": [
              "two newton meters (0–10 N)",
              "clamp and stand",
              "two dynamics trolleys",
              "smooth bench",
              "spring plunger"
            ],
            "variables_json": {
              "independent": "Size of the pull on newton meter B",
              "dependent": "Readings on newton meters A and B",
              "control": "Same two meters, both zeroed, held horizontal"
            },
            "method_steps": [
              "Clamp newton meter A horizontally.",
              "Hook newton meter B to A and pull steadily to 2.0 N, 4.0 N, 6.0 N.",
              "Read both meters simultaneously."
            ],
            "errors_improvements": [
              {
                "problem": "Zero error on newton meter",
                "improvement": "Check zero before use and correct readings"
              }
            ],
            "safety_notes": [
              "Do not stretch a newton meter beyond its maximum reading.",
              "Wear eye protection when using springs."
            ],
            "source_page_number": 13
          }
        ],
        "flashcards": [
          {
            "front_text": "How do crumple zones and airbags reduce injury?",
            "back_text": "They increase the collision time for the same change in momentum, so F = Δp ÷ t gives a smaller force."
          },
          {
            "front_text": "Why do Newton’s third law pair forces not cancel out?",
            "back_text": "Because they act on different objects."
          }
        ],
        "questions": [
          {
            "prompt": "A 0.5 kg ball hits a wall at 10 m/s and rebounds at 6 m/s in 0.02 s. What is the magnitude of the force?",
            "explanation": "Δp = 0.5×(-6) - 0.5×10 = -8 kg m/s. F = -8 ÷ 0.02 = -400 N (400 N away from wall).",
            "options": [
              {
                "label": "A",
                "text": "100 N",
                "is_correct": false
              },
              {
                "label": "B",
                "text": "200 N",
                "is_correct": false
              },
              {
                "label": "C",
                "text": "400 N",
                "is_correct": true
              },
              {
                "label": "D",
                "text": "800 N",
                "is_correct": false
              }
            ]
          }
        ]
      },
      {
        "topic_number": "Topic 5",
        "title": "Moments and Centre of Gravity",
        "slug": "moments-and-centre-of-gravity",
        "pdf_filename": "Topic 5 - Moments and Centre of Gravity.pdf",
        "page_count": 14,
        "estimated_read_minutes": 15,
        "overview": "Moment of a force (1.30P), centre of gravity (1.31P), principle of moments (1.32P), forces on a light beam (1.33P), and plumb line / balance practical.",
        "subtopics": [
          {
            "spec_code": "1.30P",
            "title": "Moment of a force",
            "slug": "moment-of-a-force"
          },
          {
            "spec_code": "1.31P",
            "title": "Centre of gravity",
            "slug": "centre-of-gravity"
          },
          {
            "spec_code": "1.32P",
            "title": "Principle of moments",
            "slug": "principle-of-moments"
          },
          {
            "spec_code": "1.33P",
            "title": "Forces on a light beam",
            "slug": "forces-on-a-light-beam"
          }
        ],
        "blocks": [
          {
            "block_type": "important_note",
            "page": 1,
            "content": {
              "title": "Contents",
              "items": [
                "Moment of a force",
                "Centre of gravity",
                "Principle of moments",
                "Forces on a light beam",
                "Practical: centre of gravity and the principle of moments",
                "Formula summary and common exam mistakes"
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "1.30P Moment of a force"
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "A moment is the turning effect of a force about a point called the pivot."
            }
          },
          {
            "block_type": "definition",
            "page": 2,
            "content": {
              "term": "Equation",
              "text": "moment = force × perpendicular distance from the pivot\nM = F × d"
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
                  "M",
                  "moment of the force",
                  "Nm"
                ],
                [
                  "F",
                  "force",
                  "N"
                ],
                [
                  "d",
                  "perpendicular distance from the pivot to the line of action of the force",
                  "m"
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
                "A moment can be clockwise or anticlockwise.",
                "A bigger force or a bigger distance gives a bigger moment. This is why spanners are long and door handles are far from the hinges.",
                "The distance must be perpendicular (at 90°) to the line of the force.",
                "Convert cm to m before calculating.",
                "The unit is Nm (newton metre)."
              ]
            }
          },
          {
            "block_type": "diagram",
            "page": 2,
            "content": {
              "imageUrl": "/diagrams/moments-and-centre-of-gravity/p2-fig1.png",
              "caption": "Figure 1: Moment of a force about a pivot",
              "alt": "Figure 1: Moment of a force about a pivot"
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
              "title": "Example 1 (basic)",
              "body": "A 20 N force acts 0.5 m from a pivot.\nM = F × d = 20 × 0.5 = 10 Nm"
            }
          },
          {
            "block_type": "worked_example",
            "page": 2,
            "content": {
              "title": "Example 2 (unit conversion)",
              "body": "A 50 N force acts 40 cm from a pivot.\nd = 40 ÷ 100 = 0.40 m\nM = 50 × 0.40 = 20 Nm"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 3 (find the force)",
              "body": "A moment of 12 Nm is produced at a distance of 0.3 m.\nF = M ÷ d = 12 ÷ 0.3 = 40 N"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 4 (find the distance)",
              "body": "A force of 150 N must produce a moment of 60 Nm.\nd = M ÷ F = 60 ÷ 150 = 0.4 m"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 5 (spanner)",
              "body": "A 25 N force is applied to a spanner.\nHeld 0.2 m from the nut: M = 25 × 0.2 = 5 Nm\nHeld 0.4 m from the nut: M = 25 × 0.4 = 10 Nm\nA longer spanner gives a bigger moment for the same force."
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 6 (door)",
              "body": "A door handle is 0.9 m from the hinge. A force of 8 N is applied.\nM = 8 × 0.9 = 7.2 Nm\nPushing 0.3 m from the hinge instead: F = 7.2 ÷ 0.3 = 24 N\nPushing near the hinge needs three times the force."
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 7 (force at an angle)",
              "body": "A 30 N force acts along a line whose perpendicular distance from the pivot is 0.2 m. The\nspanner is 0.4 m long.\nUse the perpendicular distance only: M = 30 × 0.2 = 6 Nm"
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 2,
              "text": "1.31P Centre of gravity"
            }
          },
          {
            "block_type": "definition",
            "page": 4,
            "content": {
              "term": "Definition",
              "text": "The centre of gravity (CG) is the point through which the weight of a body appears\nto act.\nweight = mass × gravitational field strength W = m × g"
            }
          },
          {
            "block_type": "diagram",
            "page": 4,
            "content": {
              "imageUrl": "/diagrams/moments-and-centre-of-gravity/p4-fig2.png",
              "caption": "Figure 2: Position of the centre of gravity",
              "alt": "Figure 2: Position of the centre of gravity"
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Position of the centre of gravity"
            }
          },
          {
            "block_type": "table",
            "page": 4,
            "content": {
              "headers": [
                "Object",
                "Centre of gravity"
              ],
              "rows": [
                [
                  "Uniform beam or metre rule",
                  "At the middle"
                ],
                [
                  "Rectangle or square",
                  "Where the diagonals cross"
                ],
                [
                  "Circle or sphere",
                  "At the centre"
                ],
                [
                  "Triangle",
                  "Where the three medians cross"
                ],
                [
                  "Irregular shape",
                  "Found by experiment (plumb line method)"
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
                "The weight of a body acts vertically downwards through its centre of gravity.",
                "A freely hanging object comes to rest with its centre of gravity directly below the pivot.",
                "An object is stable if its centre of gravity is low and its base is wide.",
                "An object topples when the vertical line through its centre of gravity falls outside its base.",
                "On Earth, g ≈ 10 N/kg."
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
              "title": "Example 1 (weight)",
              "body": "A box has a mass of 3 kg (g = 10 N/kg).\nW = m × g = 3 × 10 = 30 N, acting downwards through the centre of gravity."
            }
          },
          {
            "block_type": "worked_example",
            "page": 4,
            "content": {
              "title": "Example 2 (uniform rule)",
              "body": "A uniform metre rule has a weight of 1.2 N.\nThe weight of 1.2 N acts at the 50 cm mark, the middle of the rule."
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 3 (moment of a weight)",
              "body": "A uniform 2.0 m beam has mass 4 kg and is pivoted at one end.\nW = 4 × 10 = 40 N. The CG is 1.0 m from the pivot.\nM = 40 × 1.0 = 40 Nm"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 4 (stability)",
              "body": "Explain why a racing car is hard to tip over.\nIts centre of gravity is low and its wheels give a wide base. The car must tilt a long way\nbefore the line through its centre of gravity falls outside the wheels."
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 5 (plumb line)",
              "body": "Explain how a plumb line finds the centre of gravity of a card.\nThe card hangs freely, so its CG is directly below the pin. The plumb line marks this\nvertical line. Repeating from another hole gives a second line. The CG is where the lines\ncross."
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 2,
              "text": "1.32P Principle of moments"
            }
          },
          {
            "block_type": "definition",
            "page": 6,
            "content": {
              "term": "Principle of moments",
              "text": "For a body in equilibrium (balanced), the sum of the clockwise moments about a\npivot = the sum of the anticlockwise moments about the same pivot.\nsum of clockwise moments = sum of anticlockwise moments"
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 3,
              "text": "Method"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 6,
            "content": {
              "items": [
                "Choose a pivot (the point the beam turns about).",
                "Find each moment: M = F × d, with d in metres.",
                "Add the clockwise moments and add the anticlockwise moments.",
                "Make the two totals equal and solve for the unknown.",
                "If the beam is uniform, its weight acts at its middle, so include it as a force."
              ]
            }
          },
          {
            "block_type": "diagram",
            "page": 6,
            "content": {
              "imageUrl": "/diagrams/moments-and-centre-of-gravity/p6-fig3.png",
              "caption": "Figure 3: Balanced beam with several forces (Example 3)",
              "alt": "Figure 3: Balanced beam with several forces (Example 3)"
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
                "The beam is balanced (in equilibrium) when the total moments are equal and opposite.",
                "A heavier load must be placed closer to the pivot to balance a lighter one.",
                "Choosing the pivot at an unknown force removes that force from the equation.",
                "The forces are parallel and act in one plane (for example, weights acting down)."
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
              "title": "Example 1 (see-saw)",
              "body": "A child of weight 300 N sits 2.0 m from the pivot. Another child sits 2.5 m on the other\nside. The see-saw balances.\nAnticlockwise: 300 × 2.0 = 600 Nm\nClockwise: W × 2.5 = 600\nW = 240 N"
            }
          },
          {
            "block_type": "worked_example",
            "page": 7,
            "content": {
              "title": "Example 2 (find a distance)",
              "body": "A 4 N weight is 0.30 m left of the pivot. A 6 N weight balances it on the right.\nAnticlockwise: 4 × 0.30 = 1.2 Nm\nClockwise: 6 × d = 1.2\nd = 0.20 m"
            }
          },
          {
            "block_type": "worked_example",
            "page": 7,
            "content": {
              "title": "Example 3 (several forces)",
              "body": "A beam is pivoted at its middle. A 5 N weight is 0.2 m to the left. A 2 N weight is 0.3 m to\nthe right. A force F is 0.5 m to the right.\nAnticlockwise: 5 × 0.2 = 1.0 Nm\nClockwise: 2 × 0.3 + F × 0.5 = 0.6 + 0.5F\n0.6 + 0.5F = 1.0, so F = 0.8 N"
            }
          },
          {
            "block_type": "worked_example",
            "page": 7,
            "content": {
              "title": "Example 4 (weight of the rule)",
              "body": "A uniform metre rule of weight 1.0 N is pivoted at the 30 cm mark. A weight W hung at the\n0 cm mark balances it.\nRule's weight acts at 50 cm, which is 0.20 m from the pivot (clockwise): 1.0 × 0.20 = 0.20\nNm\nWeight W is 0.30 m from the pivot (anticlockwise): W × 0.30 = 0.20\nW = 0.67 N"
            }
          },
          {
            "block_type": "worked_example",
            "page": 7,
            "content": {
              "title": "Example 5 (mass given)",
              "body": "A 0.4 kg mass hangs 25 cm to the left of a pivot. A force F hangs 20 cm to the right. The\nrule balances (g = 10 N/kg).\nWeight = 0.4 × 10 = 4 N; d = 0.25 m; anticlockwise = 4 × 0.25 = 1.0 Nm\nClockwise: F × 0.20 = 1.0, so F = 5 N (a mass of 0.5 kg)"
            }
          },
          {
            "block_type": "worked_example",
            "page": 7,
            "content": {
              "title": "Example 6 (explain)",
              "body": "Why must a heavy person sit closer to the pivot of a see-saw?\nTo balance, the moments must be equal. Since moment = force × distance, a larger force\nneeds a smaller distance."
            }
          },
          {
            "block_type": "heading",
            "page": 8,
            "content": {
              "level": 2,
              "text": "1.33P Forces on a light beam"
            }
          },
          {
            "block_type": "paragraph",
            "page": 8,
            "content": {
              "text": "A light beam has a weight so small that it can be ignored. When it rests on two supports at its ends, each support pushes upwards on the beam. These are the upward forces (reactions) R(A) and R(B)."
            }
          },
          {
            "block_type": "definition",
            "page": 8,
            "content": {
              "term": "Rules for a beam in equilibrium",
              "text": "R(A) + R(B) = W (total upward force = weight of the load)\nFor a load W at distance x from A on a beam of length L (moments about A):\nR(B) = W × x ÷ L and R(A) = W − R(B)"
            }
          },
          {
            "block_type": "diagram",
            "page": 8,
            "content": {
              "imageUrl": "/diagrams/moments-and-centre-of-gravity/p8-fig4.png",
              "caption": "Figure 4: Forces on a light beam (Example 2)",
              "alt": "Figure 4: Forces on a light beam (Example 2)"
            }
          },
          {
            "block_type": "heading",
            "page": 8,
            "content": {
              "level": 3,
              "text": "Method"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 8,
            "content": {
              "items": [
                "The upward forces together equal the weight of the load.",
                "Take moments about one support. This removes that force from the equation.",
                "Solve for the force at the other support.",
                "Find the first force by subtraction: R(A) = W − R(B)."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 8,
            "content": {
              "level": 3,
              "text": "How the forces change with the position of the load"
            }
          },
          {
            "block_type": "table",
            "page": 8,
            "content": {
              "headers": [
                "Load position (W = 120 N, beam 3 m)",
                "Force at A (N)",
                "Force at B (N)"
              ],
              "rows": [
                [
                  "At A (0 m)",
                  "120",
                  "0"
                ],
                [
                  "Quarter of the way (0.75 m)",
                  "90",
                  "30"
                ],
                [
                  "At the middle (1.5 m)",
                  "60",
                  "60"
                ],
                [
                  "Three quarters (2.25 m)",
                  "30",
                  "90"
                ],
                [
                  "At B (3.0 m)",
                  "0",
                  "120"
                ]
              ]
            }
          },
          {
            "block_type": "diagram",
            "page": 9,
            "content": {
              "imageUrl": "/diagrams/moments-and-centre-of-gravity/p9-fig5.png",
              "caption": "Figure 5: Support forces against the position of the load",
              "alt": "Figure 5: Support forces against the position of the load"
            }
          },
          {
            "block_type": "heading",
            "page": 9,
            "content": {
              "level": 3,
              "text": "Key points"
            }
          },
          {
            "block_type": "list",
            "page": 9,
            "content": {
              "items": [
                "The nearer support carries the larger force.",
                "Moving the load towards one support increases the force at that support and decreases the force at the other.",
                "The total upward force is always equal to the weight of the load.",
                "At the middle, each support carries half the weight.",
                "If the load is directly over a support, that support carries all the weight."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 9,
            "content": {
              "level": 3,
              "text": "Worked examples"
            }
          },
          {
            "block_type": "worked_example",
            "page": 9,
            "content": {
              "title": "Example 1 (load in the middle)",
              "body": "A 600 N person stands at the middle of a light 4 m plank.\nEach support: 600 ÷ 2 = 300 N"
            }
          },
          {
            "block_type": "worked_example",
            "page": 9,
            "content": {
              "title": "Example 2 (off-centre load)",
              "body": "A light 4.0 m beam has an 800 N load 1.0 m from support A.\nMoments about A: R(B) × 4.0 = 800 × 1.0\nR(B) = 200 N\nR(A) = 800 − 200 = 600 N"
            }
          },
          {
            "block_type": "worked_example",
            "page": 9,
            "content": {
              "title": "Example 3 (bridge)",
              "body": "A truck of weight 50 kN is 5 m from the left end of a light 20 m bridge.\nMoments about the left end: R(right) × 20 = 50 × 5\nR(right) = 12.5 kN; R(left) = 50 − 12.5 = 37.5 kN"
            }
          },
          {
            "block_type": "worked_example",
            "page": 9,
            "content": {
              "title": "Example 4 (find the position)",
              "body": "A load of 120 N on a light 3.0 m beam makes the force at A equal to 90 N and at B equal\nto 30 N.\nMoments about A: 30 × 3.0 = 120 × x\nx = 90 ÷ 120 = 0.75 m from A"
            }
          },
          {
            "block_type": "worked_example",
            "page": 10,
            "content": {
              "title": "Example 5 (explain)",
              "body": "A heavy object is moved along a light beam from the middle towards support B. What\nhappens to the forces?\nThe force at B increases and the force at A decreases. Their total stays equal to the\nweight of the object."
            }
          },
          {
            "block_type": "heading",
            "page": 11,
            "content": {
              "level": 2,
              "text": "Practical: Centre of gravity and the principle of moments"
            }
          },
          {
            "block_type": "heading",
            "page": 11,
            "content": {
              "level": 3,
              "text": "Investigation A: centre of gravity of an irregular card (1.31P)"
            }
          },
          {
            "block_type": "paragraph",
            "page": 11,
            "content": {
              "text": "Aim: Find the centre of gravity of an irregular piece of card."
            }
          },
          {
            "block_type": "paragraph",
            "page": 11,
            "content": {
              "text": "Apparatus: irregular card, hole punch or pin, clamp and stand, string with a mass (plumb line), pencil, ruler."
            }
          },
          {
            "block_type": "diagram",
            "page": 11,
            "content": {
              "imageUrl": "/diagrams/moments-and-centre-of-gravity/p11-fig6.png",
              "caption": "Figure 6: Finding the centre of gravity with a plumb line",
              "alt": "Figure 6: Finding the centre of gravity with a plumb line"
            }
          },
          {
            "block_type": "heading",
            "page": 11,
            "content": {
              "level": 3,
              "text": "Method"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 11,
            "content": {
              "items": [
                "Make three small holes near the edge of the card.",
                "Hang the card from a pin in the clamp so that it swings freely.",
                "Hang the plumb line from the same pin. Wait until it stops moving.",
                "Mark the line of the string on the card with a pencil.",
                "Repeat using the other holes.",
                "The centre of gravity is where the lines cross.",
                "Check: the card should balance horizontally on the tip of a pencil at that point."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 11,
            "content": {
              "level": 3,
              "text": "Investigation B: principle of moments (1.32P)"
            }
          },
          {
            "block_type": "paragraph",
            "page": 11,
            "content": {
              "text": "Aim: Show that for a balanced rule the clockwise moments equal the anticlockwise moments."
            }
          },
          {
            "block_type": "paragraph",
            "page": 11,
            "content": {
              "text": "Apparatus: metre rule, pivot (knife edge), slotted masses and hangers, string loops, clamp."
            }
          },
          {
            "block_type": "diagram",
            "page": 12,
            "content": {
              "imageUrl": "/diagrams/moments-and-centre-of-gravity/p12-fig7.png",
              "caption": "Figure 7: Practical set-up",
              "alt": "Figure 7: Practical set-up"
            }
          },
          {
            "block_type": "heading",
            "page": 12,
            "content": {
              "level": 3,
              "text": "Variables"
            }
          },
          {
            "block_type": "table",
            "page": 12,
            "content": {
              "headers": [
                "Type",
                "Variable"
              ],
              "rows": [
                [
                  "Independent",
                  "Weight and position of the masses on the rule"
                ],
                [
                  "Dependent",
                  "Whether the rule balances (clockwise moment and anticlockwise moment)"
                ],
                [
                  "Control",
                  "Pivot at the 50 cm mark, same rule, rule horizontal"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 12,
            "content": {
              "level": 3,
              "text": "Method"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 12,
            "content": {
              "items": [
                "Balance the rule on the pivot at the 50 cm mark with no masses.",
                "Hang a mass on the left. Record its weight (W = m × g) and its distance from the pivot.",
                "Hang a second mass on the right. Move it until the rule balances horizontally.",
                "Record the weight and the distance of the second mass.",
                "Calculate the moment on each side (force × distance).",
                "Repeat with different masses and positions."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 12,
            "content": {
              "level": 3,
              "text": "Sample results"
            }
          },
          {
            "block_type": "table",
            "page": 12,
            "content": {
              "headers": [
                "Left force (N)",
                "Left d (m)",
                "Left moment (Nm)",
                "Right force (N)",
                "Right d (m)",
                "Right moment (Nm)"
              ],
              "rows": [
                [
                  "2.0",
                  "0.20",
                  "0.40",
                  "1.0",
                  "0.40",
                  "0.40"
                ],
                [
                  "1.5",
                  "0.30",
                  "0.45",
                  "1.0",
                  "0.45",
                  "0.45"
                ],
                [
                  "1.0",
                  "0.35",
                  "0.35",
                  "0.5",
                  "0.68",
                  "0.34"
                ]
              ]
            }
          },
          {
            "block_type": "paragraph",
            "page": 12,
            "content": {
              "text": "Conclusion: The clockwise and anticlockwise moments are equal (within experimental error) when the rule balances. This supports the principle of moments."
            }
          },
          {
            "block_type": "heading",
            "page": 12,
            "content": {
              "level": 3,
              "text": "Sources of error and improvements"
            }
          },
          {
            "block_type": "table",
            "page": 12,
            "content": {
              "headers": [
                "Problem",
                "Improvement"
              ],
              "rows": [
                [
                  "Rule not balanced at the start (uneven rule)",
                  "Check it balances with no masses and note where"
                ],
                [
                  "Hard to judge when the rule is exactly horizontal",
                  "Compare with a set square or use a mark on the stand"
                ],
                [
                  "Parallax when reading distances",
                  "Read at eye level"
                ],
                [
                  "Weight of the hangers and string ignored",
                  "Include the weight of the hangers in the force"
                ],
                [
                  "String loops slide along the rule",
                  "Use tape or a notch to fix the position"
                ]
              ]
            }
          },
          {
            "block_type": "table",
            "page": 13,
            "content": {
              "headers": [
                "Problem",
                "Improvement"
              ],
              "rows": [
                [
                  "Plumb line swings",
                  "Wait until it is still before marking"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 13,
            "content": {
              "level": 3,
              "text": "Safety"
            }
          },
          {
            "block_type": "list",
            "page": 13,
            "content": {
              "items": [
                "Keep feet clear of falling masses.",
                "Place a tray or box below the masses.",
                "Make sure the stand and pivot are stable and cannot fall over."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 14,
            "content": {
              "level": 2,
              "text": "Formula summary and common exam mistakes"
            }
          },
          {
            "block_type": "table",
            "page": 14,
            "content": {
              "headers": [
                "Relationship",
                "Equation"
              ],
              "rows": [
                [
                  "Moment",
                  "M = F × d (Nm)"
                ],
                [
                  "Weight",
                  "W = m × g (N)"
                ],
                [
                  "Principle of moments",
                  "clockwise moments = anticlockwise moments"
                ],
                [
                  "Light beam, load W at distance x from A",
                  "R(B) = W × x ÷ L"
                ],
                [
                  "Upward forces on a beam",
                  "R(A) + R(B) = W"
                ],
                [
                  "Centre of gravity",
                  "weight acts through this point"
                ]
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 14,
            "content": {
              "level": 3,
              "text": "Common exam mistakes"
            }
          },
          {
            "block_type": "common_mistakes",
            "page": 14,
            "content": {
              "title": "Common exam mistakes",
              "items": [
                "Not converting cm to m before using M = F × d.",
                "Using the distance along the object instead of the perpendicular distance.",
                "Using mass (kg) instead of weight (N) as the force.",
                "Forgetting that the weight of a uniform beam acts at its middle.",
                "Mixing up clockwise and anticlockwise moments.",
                "Giving the unit of a moment as N instead of Nm.",
                "Forgetting that the total upward force on a beam equals the weight.",
                "Saying the centre of gravity of every object is at its middle. It is only so for uniform, regular objects."
              ]
            }
          }
        ],
        "formulas": [
          {
            "title": "Moment of a force",
            "equation_latex": "M = F \\times d",
            "equation_plain": "M = F × d",
            "units_note": "Nm (d in metres)",
            "source_page_number": 2
          }
        ],
        "numericals": [
          {
            "title": "Off-centre load on a light beam",
            "problem_statement": "A light 4.0 m beam has an 800 N load 1.0 m from support A. Find the reaction forces R(A) and R(B).",
            "formula_used": "R(B) × L = W × x; R(A) = W - R(B)",
            "solution_steps": [
              "Moments about A: R(B) × 4.0 = 800 × 1.0",
              "R(B) = 200 N",
              "R(A) = 800 - 200 = 600 N"
            ],
            "final_answer": "R(A) = 600 N, R(B) = 200 N",
            "difficulty": "medium",
            "source_page_number": 9
          }
        ],
        "practicals": [
          {
            "title": "1.31P & 1.32P Practical: Centre of gravity and principle of moments",
            "aim": "Find the centre of gravity of an irregular card using a plumb line, and verify the principle of moments on a balanced metre rule.",
            "apparatus": [
              "irregular card",
              "pin & clamp stand",
              "plumb line",
              "metre rule",
              "knife-edge pivot",
              "slotted masses"
            ],
            "variables_json": {
              "independent": "Weight and position of masses",
              "dependent": "Whether the rule balances",
              "control": "Pivot at 50 cm mark, rule horizontal"
            },
            "method_steps": [
              "Hang card from pin with plumb line and mark vertical line from three holes; CG is where lines cross.",
              "Balance metre rule at 50 cm, hang masses on both sides until horizontal, compare clockwise and anticlockwise moments."
            ],
            "errors_improvements": [
              {
                "problem": "Parallax when reading distances",
                "improvement": "Read at eye level"
              }
            ],
            "safety_notes": [
              "Place a tray below masses to protect feet."
            ],
            "source_page_number": 11
          }
        ],
        "flashcards": [
          {
            "front_text": "When does an object topple?",
            "back_text": "When the vertical line through its centre of gravity falls outside its base."
          }
        ],
        "questions": [
          {
            "prompt": "A 50 N force acts 40 cm perpendicularly from a pivot. What is the moment?",
            "explanation": "Convert 40 cm to 0.40 m. M = 50 × 0.40 = 20 Nm.",
            "options": [
              {
                "label": "A",
                "text": "2000 Nm",
                "is_correct": false
              },
              {
                "label": "B",
                "text": "20 Nm",
                "is_correct": true
              },
              {
                "label": "C",
                "text": "125 Nm",
                "is_correct": false
              },
              {
                "label": "D",
                "text": "2 Nm",
                "is_correct": false
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "chapter_number": 2,
    "title": "Electricity",
    "slug": "electricity",
    "summary": "Mains electricity, safety, power & energy, series and parallel circuits, I–V characteristics, LDRs, thermistors, and static electricity.",
    "topics": [
      {
        "topic_number": "Topic 6",
        "title": "Mains Electricity",
        "slug": "mains-electricity",
        "pdf_filename": "Topic 6 - Mains Electricity.pdf",
        "page_count": 7,
        "estimated_read_minutes": 12,
        "overview": "Electrical units (2.1), mains safety: insulation, earthing, fuses and circuit breakers (2.2), heating effect (2.3), power P = IV (2.4), energy E = IVt (2.5), and a.c. vs d.c. (2.6).",
        "subtopics": [
          {
            "spec_code": "2.1",
            "title": "Units",
            "slug": "electrical-units"
          },
          {
            "spec_code": "2.2",
            "title": "Mains safety: insulation, earthing, fuses and circuit breakers",
            "slug": "mains-safety"
          },
          {
            "spec_code": "2.3",
            "title": "Heating effect of a current",
            "slug": "heating-effect"
          },
          {
            "spec_code": "2.4",
            "title": "Power, current and voltage; choosing fuses",
            "slug": "power-and-fuses"
          },
          {
            "spec_code": "2.5",
            "title": "Energy transferred, current, voltage and time",
            "slug": "energy-transferred"
          },
          {
            "spec_code": "2.6",
            "title": "Alternating and direct current",
            "slug": "ac-and-dc"
          }
        ],
        "blocks": [
          {
            "block_type": "important_note",
            "page": 1,
            "content": {
              "title": "Contents",
              "items": [
                "Units (2.1)",
                "Mains safety: insulation, earthing, fuses and circuit breakers (2.2)",
                "Heating effect of a current (2.3)",
                "Power, current and voltage; choosing fuses (2.4)",
                "Energy transferred, current, voltage and time (2.5)",
                "Alternating and direct current (2.6)",
                "Formula summary and common exam mistakes"
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "2.1 Units"
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "Use the correct unit and symbol for each electrical quantity."
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "Quantity Unit Symbol Useful link"
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "current ampere A 1 A = 1 C/s"
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "charge coulomb C Q = I × t"
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "energy joule J 1 J = 1 W s"
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "resistance ohm Ω R = V ÷ I"
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "time second s 1 min = 60 s"
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "potential difference volt V 1 V = 1 J/C (voltage)"
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "power watt W 1 W = 1 J/s"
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
                "Unit symbols for people (A, V, W, Ω, J, C) are capital letters; the second is a small s.",
                "Convert before calculating: mA ÷ 1000 = A, kW × 1000 = W, minutes × 60 = s.",
                "Always include the unit in an answer."
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 2,
            "content": {
              "title": "Exam tip",
              "text": "Do not confuse a quantity symbol (V, I, P, E, t, R) with a unit symbol (V, A, W, J, s, Ω). For\nexample, V (voltage) is measured in V (volts), and t (time) is measured in s (seconds)."
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "2.2 Mains safety"
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "UK mains electricity is 230 V a.c. Several features stop it from causing electric shock or fire."
            }
          },
          {
            "block_type": "definition",
            "page": 2,
            "content": {
              "term": "Key terms",
              "text": "Insulation: a non-conducting (plastic or rubber) covering on wires, plugs and cases that stops the\nuser touching a live conductor.\nDouble insulation: an appliance with two layers of insulation, so the user cannot touch live\nparts even if one layer fails. It has a plastic case and no earth wire.\nEarthing: the metal case is connected to the ground by the earth wire. If the live wire touches the\ncase, a large current flows to earth.\nFuse: a thin wire that melts if the current is too high, breaking the circuit.\nCircuit breaker: an electromagnetic switch that trips (opens) if the current is too high. It can be\nreset."
            }
          },
          {
            "block_type": "diagram",
            "page": 2,
            "content": {
              "imageUrl": "/diagrams/mains-electricity/p2-fig1.png",
              "caption": "Figure 1: Protection of a mains appliance with a metal case",
              "alt": "Figure 1: Protection of a mains appliance with a metal case"
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 3,
              "text": "How each device protects the user or appliance"
            }
          },
          {
            "block_type": "paragraph",
            "page": 3,
            "content": {
              "text": "Device How it works Why it is used"
            }
          },
          {
            "block_type": "paragraph",
            "page": 3,
            "content": {
              "text": "Insulation A plastic or rubber covering around the copper wires Stops contact with live and the plug casing. It is a poor conductor, so current parts, so prevents cannot pass through it to the user. The metal wire electric shock inside stays covered even if the cable is touched or bent."
            }
          },
          {
            "block_type": "paragraph",
            "page": 3,
            "content": {
              "text": "Double The appliance has two separate layers of insulation Safe without an earth insulation (for example, insulated wires inside a plastic case). If wire; shown by the one layer fails, the second still keeps the user away double-square symbol from live parts. The case is plastic, so it cannot become live and no earth wire is needed."
            }
          },
          {
            "block_type": "paragraph",
            "page": 3,
            "content": {
              "text": "Earth wire The earth wire joins the metal case to the ground. If a The case never stays fault makes the live wire touch the case, a large live, so the user is current flows through the low-resistance earth wire to protected from shock the ground instead of through the user. This large current melts the fuse (or trips the breaker), which cuts off the supply."
            }
          },
          {
            "block_type": "paragraph",
            "page": 3,
            "content": {
              "text": "Fuse A fuse contains a thin wire in the live wire of the Stops the current in a circuit. Normally the current heats the wire only a fault; protects the wiring little. If the current goes above the fuse rating, the and appliance from wire heats up, melts and breaks the circuit. The fuse overheating and fire must then be replaced."
            }
          },
          {
            "block_type": "paragraph",
            "page": 3,
            "content": {
              "text": "Circuit An electromagnetic switch in the live wire. If the Acts faster than a fuse breaker current is too high, the electromagnet becomes strong and can be reset, so it enough to pull the contacts apart and open (trip) the does not need replacing switch. After the fault is fixed, the switch is reset by pressing it back."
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
                "Wire colours: live = brown, neutral = blue, earth = green and yellow.",
                "The fuse and switch go in the live wire so the appliance is isolated from the 230 V supply when off or blown.",
                "Earthing works together with a fuse: the large earth fault current is what melts the fuse.",
                "The fuse rating must be just above the normal working current. Too high will not protect; too low will blow too often.",
                "A circuit breaker is reusable and works faster than a fuse; a blown fuse must be replaced."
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
              "title": "Example (explain earthing)",
              "body": "A fault makes the live wire touch the metal case of a kettle. Explain how the earth wire protects the\nuser.\nThe earth wire gives a low-resistance path to the ground. A large current flows, so the fuse\nmelts and the circuit is broken. The case is no longer live and cannot cause a shock."
            }
          },
          {
            "block_type": "exam_tip",
            "page": 3,
            "content": {
              "title": "Exam tip",
              "text": "\"Earth wire stops the shock\" scores nothing alone. Always say the current becomes large, the\nfuse melts (or breaker trips) and the supply is cut off."
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 2,
              "text": "2.3 Heating effect of a current"
            }
          },
          {
            "block_type": "definition",
            "page": 4,
            "content": {
              "term": "Heating effect",
              "text": "When a current passes through a resistor, electrical energy is transferred to thermal energy,\nso the temperature rises."
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Explanation (use in 3 steps)"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 4,
            "content": {
              "items": [
                "The electrons collide with the ions (atoms) of the metal lattice.",
                "The electrons transfer energy to the ions, which vibrate more.",
                "The resistor therefore gets hotter."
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
                "A bigger current or a bigger resistance gives a bigger heating effect.",
                "Useful in domestic appliances: kettle, toaster, electric heater, iron, hairdryer, oven, grill.",
                "Heating elements are made of nichrome, which has a high resistance and a high melting point and does not oxidise easily.",
                "Unwanted heating wastes energy in wires and can cause fires, which is why wires have the right thickness and circuits have fuses."
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 4,
            "content": {
              "title": "Exam tip",
              "text": "For \"explain why the wire heats up\", mention collisions between electrons and ions and the\ntransfer of energy. \"The current makes it hot\" is not enough."
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 2,
              "text": "2.4 Power, current and voltage"
            }
          },
          {
            "block_type": "definition",
            "page": 4,
            "content": {
              "term": "Equation",
              "text": "power = current × voltage\nP = I × V\nRearranged: I = P ÷ V and V = P ÷ I"
            }
          },
          {
            "block_type": "paragraph",
            "page": 4,
            "content": {
              "text": "Symbol Meaning Unit"
            }
          },
          {
            "block_type": "paragraph",
            "page": 4,
            "content": {
              "text": "P power (rate of energy transfer) watt, W"
            }
          },
          {
            "block_type": "paragraph",
            "page": 4,
            "content": {
              "text": "I current ampere, A"
            }
          },
          {
            "block_type": "paragraph",
            "page": 4,
            "content": {
              "text": "V potential difference volt, V"
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Choosing a fuse"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 4,
            "content": {
              "items": [
                "Calculate the working current: I = P ÷ V (mains V = 230 V).",
                "Choose the standard fuse with a rating just above this current.",
                "Standard domestic fuses: 3 A, 5 A, 13 A."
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
              "title": "Example 1 (find power)",
              "body": "A lamp has a current of 0.25 A at 230 V.\nP = I × V = 0.25 × 230 = 57.5 W"
            }
          },
          {
            "block_type": "worked_example",
            "page": 4,
            "content": {
              "title": "Example 2 (find current)",
              "body": "A 1150 W toaster is connected to 230 V.\nI = P ÷ V = 1150 ÷ 230 = 5 A"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 3 (choose a fuse)",
              "body": "A 2300 W kettle is used on 230 V.\nI = 2300 ÷ 230 = 10 A\nFuses available: 3 A, 5 A, 13 A. The correct fuse is 13 A."
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 4 (choose a fuse)",
              "body": "A 60 W lamp is used on 230 V.\nI = 60 ÷ 230 = 0.26 A\nThe correct fuse is 3 A."
            }
          },
          {
            "block_type": "exam_tip",
            "page": 5,
            "content": {
              "title": "Exam tip",
              "text": "Choose the fuse just above the calculated current, never below it. A 10 A current needs a 13 A\nfuse, not 5 A (it would blow) and not an unnecessarily large one."
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 2,
              "text": "2.5 Energy transferred, current, voltage and time"
            }
          },
          {
            "block_type": "definition",
            "page": 5,
            "content": {
              "term": "Equation",
              "text": "energy transferred = current × voltage × time\nE = I × V × t\nSince P = I × V, also E = P × t"
            }
          },
          {
            "block_type": "paragraph",
            "page": 5,
            "content": {
              "text": "Symbol Meaning Unit"
            }
          },
          {
            "block_type": "paragraph",
            "page": 5,
            "content": {
              "text": "E energy transferred joule, J"
            }
          },
          {
            "block_type": "paragraph",
            "page": 5,
            "content": {
              "text": "I current ampere, A"
            }
          },
          {
            "block_type": "paragraph",
            "page": 5,
            "content": {
              "text": "V potential difference volt, V"
            }
          },
          {
            "block_type": "paragraph",
            "page": 5,
            "content": {
              "text": "t time second, s"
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
                "Time must be in seconds (minutes × 60, hours × 3600).",
                "Charge passing: Q = I × t. So E = Q × V.",
                "The more current, voltage or time, the more energy is transferred."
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
              "title": "Example 1 (find energy)",
              "body": "A 2 A current flows through a 12 V lamp for 30 s.\nE = I × V × t = 2 × 12 × 30 = 720 J"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 2 (power given)",
              "body": "A 1.5 kW heater runs for 2 minutes.\nP = 1500 W; t = 2 × 60 = 120 s\nE = P × t = 1500 × 120 = 180 000 J"
            }
          },
          {
            "block_type": "worked_example",
            "page": 5,
            "content": {
              "title": "Example 3 (find current)",
              "body": "A 230 V appliance transfers 4600 J in 10 s.\nI = E ÷ (V × t) = 4600 ÷ (230 × 10) = 2 A"
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example 4 (find time)",
              "body": "A 60 W lamp transfers 7200 J.\nt = E ÷ P = 7200 ÷ 60 = 120 s"
            }
          },
          {
            "block_type": "exam_tip",
            "page": 6,
            "content": {
              "title": "Exam tip",
              "text": "The most common lost mark is leaving time in minutes. Convert to seconds before using E = I ×\nV × t."
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 2,
              "text": "2.6 Alternating and direct current"
            }
          },
          {
            "block_type": "paragraph",
            "page": 6,
            "content": {
              "text": "Direct current (d.c.) Alternating current (a.c.)"
            }
          },
          {
            "block_type": "paragraph",
            "page": 6,
            "content": {
              "text": "Direction of Flows in one direction only Repeatedly changes direction current"
            }
          },
          {
            "block_type": "paragraph",
            "page": 6,
            "content": {
              "text": "Potential Constant (steady) in one direction Continuously reverses (positive then difference negative)"
            }
          },
          {
            "block_type": "paragraph",
            "page": 6,
            "content": {
              "text": "Source Cells and batteries Mains supply"
            }
          },
          {
            "block_type": "paragraph",
            "page": 6,
            "content": {
              "text": "Graph Horizontal straight line Wave that goes above and below zero"
            }
          },
          {
            "block_type": "diagram",
            "page": 6,
            "content": {
              "imageUrl": "/diagrams/mains-electricity/p6-fig2.png",
              "caption": "Figure 2: d.c. and a.c. compared",
              "alt": "Figure 2: d.c. and a.c. compared"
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
                "UK mains is a.c., 230 V, with a frequency of 50 Hz (50 complete cycles every second).",
                "Frequency is the number of cycles per second, measured in hertz (Hz).",
                "Cells and batteries supply d.c., because their terminals never swap polarity."
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 6,
            "content": {
              "title": "Exam tip",
              "text": "Describe a.c. as the direction of the current repeatedly changing, not just \"the current\nchanges\". Say that mains is a.c. and a cell or battery is d.c."
            }
          },
          {
            "block_type": "heading",
            "page": 7,
            "content": {
              "level": 2,
              "text": "Formula summary and common exam mistakes"
            }
          },
          {
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "Relationship Equation"
            }
          },
          {
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "Power P = I × V (W = A × V)"
            }
          },
          {
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "Current from power I = P ÷ V"
            }
          },
          {
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "Energy transferred E = I × V × t (J)"
            }
          },
          {
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "Energy from power E = P × t"
            }
          },
          {
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "Charge Q = I × t"
            }
          },
          {
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "Mains supply (UK) 230 V a.c., 50 Hz"
            }
          },
          {
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "Standard fuses 3 A, 5 A, 13 A"
            }
          },
          {
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "Wire colours live brown; neutral blue; earth green/yellow"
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
                "Leaving time in minutes or hours when using E = I × V × t.",
                "Writing mA or kW values straight into equations without converting.",
                "Choosing a fuse below the working current, or not choosing the next standard value up.",
                "Placing the fuse in the neutral wire instead of the live wire.",
                "Saying double-insulated appliances need an earth wire (they do not).",
                "Explaining earthing without mentioning the large current and the fuse melting or breaker tripping.",
                "Explaining heating without electrons colliding with ions.",
                "Calling mains d.c., or forgetting that cells and batteries give d.c."
              ]
            }
          }
        ],
        "formulas": [
          {
            "title": "Electrical Power",
            "equation_latex": "P = I \\times V",
            "equation_plain": "P = I × V",
            "units_note": "W = A × V",
            "source_page_number": 4
          },
          {
            "title": "Electrical Energy",
            "equation_latex": "E = I \\times V \\times t",
            "equation_plain": "E = I × V × t",
            "units_note": "J = A × V × s",
            "source_page_number": 5
          }
        ],
        "numericals": [
          {
            "title": "Choosing a fuse for a 2300 W kettle",
            "problem_statement": "A 2300 W kettle is used on 230 V mains. Calculate the working current and choose the correct fuse from 3 A, 5 A, 13 A.",
            "formula_used": "I = P ÷ V",
            "solution_steps": [
              "I = 2300 ÷ 230 = 10 A",
              "Choose the standard fuse just above 10 A → 13 A."
            ],
            "final_answer": "10 A; 13 A fuse",
            "difficulty": "easy",
            "source_page_number": 5
          }
        ],
        "practicals": [],
        "flashcards": [
          {
            "front_text": "Why is a fuse placed in the live wire?",
            "back_text": "So the appliance is isolated from the 230 V live supply when the fuse blows."
          },
          {
            "front_text": "What are the UK mains voltage and frequency?",
            "back_text": "230 V a.c. at 50 Hz."
          }
        ],
        "questions": [
          {
            "prompt": "A 1.5 kW heater runs for 2 minutes. How much energy is transferred?",
            "explanation": "P = 1500 W, t = 120 s. E = P × t = 1500 × 120 = 180 000 J.",
            "options": [
              {
                "label": "A",
                "text": "3000 J",
                "is_correct": false
              },
              {
                "label": "B",
                "text": "180 000 J",
                "is_correct": true
              },
              {
                "label": "C",
                "text": "18 000 J",
                "is_correct": false
              },
              {
                "label": "D",
                "text": "750 J",
                "is_correct": false
              }
            ]
          }
        ]
      },
      {
        "topic_number": "Topics 7 & 8",
        "title": "Energy and Voltage in Circuits",
        "slug": "energy-and-voltage-in-circuits",
        "pdf_filename": "Topics 7 and 8 - Energy and Voltage in Circuits.pdf",
        "page_count": 10,
        "estimated_read_minutes": 15,
        "overview": "Current and charge Q = It (2.14–2.16), voltage E = QV (2.20–2.21), resistance V = IR (2.10, 2.13), series & parallel circuits (2.7–2.8, 2.17–2.19), I–V characteristics (2.9), LDRs, thermistors & LEDs (2.11–2.12).",
        "subtopics": [
          {
            "spec_code": "2.14–2.16",
            "title": "Current and charge",
            "slug": "current-and-charge"
          },
          {
            "spec_code": "2.20–2.21",
            "title": "Voltage and energy",
            "slug": "voltage-and-energy"
          },
          {
            "spec_code": "2.10, 2.13",
            "title": "Resistance and V = I × R",
            "slug": "resistance-ohms-law"
          },
          {
            "spec_code": "2.7–2.8, 2.17–2.19",
            "title": "Series and parallel circuits",
            "slug": "series-and-parallel"
          },
          {
            "spec_code": "2.9",
            "title": "Current–voltage characteristics",
            "slug": "iv-characteristics"
          },
          {
            "spec_code": "2.11–2.12",
            "title": "LDRs, thermistors, lamps and LEDs",
            "slug": "ldrs-thermistors-leds"
          }
        ],
        "blocks": [
          {
            "block_type": "important_note",
            "page": 1,
            "content": {
              "title": "Contents",
              "items": [
                "Current and charge (2.14, 2.15, 2.16)",
                "Voltage and energy (2.20, 2.21)",
                "Resistance and V = I × R (2.13, 2.10)",
                "Series and parallel circuits (2.7, 2.8, 2.17, 2.18, 2.19)",
                "Current–voltage characteristics (2.9)",
                "LDRs, thermistors, lamps and LEDs (2.11, 2.12)",
                "Practical: investigating current and voltage (2.9)",
                "Formula summary and common exam mistakes"
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "2.14 – 2.16 Current and charge"
            }
          },
          {
            "block_type": "definition",
            "page": 2,
            "content": {
              "term": "Definition and equation",
              "text": "Electric current is the rate of flow of charge.\ncharge = current × time Q = I × t\nRearranged: I = Q ÷ t and t = Q ÷ I"
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "Symbol Meaning Unit"
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "Q charge coulomb, C"
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "I current ampere, A"
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "t time second, s"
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
                "1 ampere = 1 coulomb per second (1 A = 1 C/s).",
                "In solid metallic conductors, current is a flow of negatively charged electrons (free electrons).",
                "Electrons move from the negative to the positive terminal. Conventional current is drawn the opposite way, from positive to negative.",
                "Current is measured with an ammeter connected in series.",
                "Convert before calculating: mA ÷ 1000 = A, minutes × 60 = s."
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
              "title": "Example 1 (find charge)",
              "body": "A current of 3 A flows for 20 s.\nQ = I × t = 3 × 20 = 60 C"
            }
          },
          {
            "block_type": "worked_example",
            "page": 2,
            "content": {
              "title": "Example 2 (find current)",
              "body": "120 C of charge passes a point in 40 s.\nI = Q ÷ t = 120 ÷ 40 = 3 A"
            }
          },
          {
            "block_type": "worked_example",
            "page": 2,
            "content": {
              "title": "Example 3 (unit conversion)",
              "body": "A current of 500 mA flows for 2 minutes.\nI = 0.5 A; t = 2 × 60 = 120 s\nQ = 0.5 × 120 = 60 C"
            }
          },
          {
            "block_type": "exam_tip",
            "page": 2,
            "content": {
              "title": "Exam tip",
              "text": "Say that the charge carriers in a metal are electrons, which are negative. Do not say that current\nis \"used up\": the same current leaves a component as enters it."
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "2.20 – 2.21 Voltage and energy"
            }
          },
          {
            "block_type": "definition",
            "page": 2,
            "content": {
              "term": "Definition and equation",
              "text": "Voltage (potential difference) is the energy transferred per unit charge passed.\nThe volt is one joule per coulomb: 1 V = 1 J/C\nenergy transferred = charge × voltage E = Q × V\nRearranged: V = E ÷ Q and Q = E ÷ V"
            }
          },
          {
            "block_type": "paragraph",
            "page": 3,
            "content": {
              "text": "Symbol Meaning Unit"
            }
          },
          {
            "block_type": "paragraph",
            "page": 3,
            "content": {
              "text": "E energy transferred joule, J"
            }
          },
          {
            "block_type": "paragraph",
            "page": 3,
            "content": {
              "text": "Q charge coulomb, C"
            }
          },
          {
            "block_type": "paragraph",
            "page": 3,
            "content": {
              "text": "V voltage (potential difference) volt, V"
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
                "A 12 V battery transfers 12 J of energy to each coulomb of charge that passes through it.",
                "A voltmeter is connected in parallel across the component.",
                "Combining Q = I × t with E = Q × V gives E = I × V × t.",
                "A higher voltage means each coulomb transfers more energy."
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
              "title": "Example 1 (find energy)",
              "body": "3 C of charge passes through a 12 V lamp.\nE = Q × V = 3 × 12 = 36 J"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 2 (find voltage)",
              "body": "240 J of energy is transferred when 20 C passes through a heater.\nV = E ÷ Q = 240 ÷ 20 = 12 V"
            }
          },
          {
            "block_type": "worked_example",
            "page": 3,
            "content": {
              "title": "Example 3 (two steps)",
              "body": "A 6 V lamp has a current of 2 A for 10 s.\nQ = I × t = 2 × 10 = 20 C\nE = Q × V = 20 × 6 = 120 J"
            }
          },
          {
            "block_type": "exam_tip",
            "page": 3,
            "content": {
              "title": "Exam tip",
              "text": "Define voltage as energy transferred per unit charge, not as \"the push\" or \"the force\". Voltage is\nacross a component; current flows through it."
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 2,
              "text": "2.13, 2.10 Resistance and V = I × R"
            }
          },
          {
            "block_type": "definition",
            "page": 3,
            "content": {
              "term": "Equation",
              "text": "Resistance is a measure of how much a component opposes the flow of current.\nvoltage = current × resistance V = I × R\nRearranged: I = V ÷ R and R = V ÷ I"
            }
          },
          {
            "block_type": "paragraph",
            "page": 3,
            "content": {
              "text": "Symbol Meaning Unit"
            }
          },
          {
            "block_type": "paragraph",
            "page": 3,
            "content": {
              "text": "V voltage (potential difference) volt, V"
            }
          },
          {
            "block_type": "paragraph",
            "page": 3,
            "content": {
              "text": "I current ampere, A"
            }
          },
          {
            "block_type": "paragraph",
            "page": 3,
            "content": {
              "text": "R resistance ohm, Ω"
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 3,
              "text": "Effect of changing resistance (qualitative)"
            }
          },
          {
            "block_type": "list",
            "page": 3,
            "content": {
              "items": [
                "For the same voltage, a larger resistance gives a smaller current."
              ]
            }
          },
          {
            "block_type": "list",
            "page": 4,
            "content": {
              "items": [
                "For the same resistance, a larger voltage gives a larger current.",
                "In a circuit with a variable resistor: increase R, current decreases (lamp dimmer); decrease R, current increases (lamp brighter).",
                "Resistance in a metal is caused by electrons colliding with the ions of the lattice."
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
              "title": "Example 1 (find current)",
              "body": "A 12 V supply is connected across a 4 Ω resistor.\nI = V ÷ R = 12 ÷ 4 = 3 A"
            }
          },
          {
            "block_type": "worked_example",
            "page": 4,
            "content": {
              "title": "Example 2 (find voltage)",
              "body": "A current of 0.5 A flows through a 20 Ω resistor.\nV = I × R = 0.5 × 20 = 10 V"
            }
          },
          {
            "block_type": "worked_example",
            "page": 4,
            "content": {
              "title": "Example 3 (find resistance)",
              "body": "A current of 20 mA flows when the voltage is 6 V.\nI = 0.020 A\nR = V ÷ I = 6 ÷ 0.020 = 300 Ω"
            }
          },
          {
            "block_type": "worked_example",
            "page": 4,
            "content": {
              "title": "Example 4 (explain)",
              "body": "A lamp is in series with a variable resistor. The resistance is increased. What happens to the\nlamp?\nTotal resistance increases, so the current decreases and the lamp becomes dimmer."
            }
          },
          {
            "block_type": "exam_tip",
            "page": 4,
            "content": {
              "title": "Exam tip",
              "text": "Link the quantities in order: resistance changes, so current changes (for a fixed voltage).\nConvert mA to A before using V = I × R."
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 2,
              "text": "2.7, 2.8, 2.17 – 2.19 Series and parallel circuits"
            }
          },
          {
            "block_type": "diagram",
            "page": 5,
            "content": {
              "imageUrl": "/diagrams/energy-and-voltage-in-circuits/p5-fig1.png",
              "caption": "Figure 1: Series and parallel circuits",
              "alt": "Figure 1: Series and parallel circuits"
            }
          },
          {
            "block_type": "paragraph",
            "page": 5,
            "content": {
              "text": "Feature Series circuit Parallel circuit"
            }
          },
          {
            "block_type": "paragraph",
            "page": 5,
            "content": {
              "text": "Current Same everywhere in the circuit Splits at a junction: I = I₁ + I₂"
            }
          },
          {
            "block_type": "paragraph",
            "page": 5,
            "content": {
              "text": "Voltage Shared: supply voltage V = V₁ + V₂ Same across every branch (equal to the supply)"
            }
          },
          {
            "block_type": "paragraph",
            "page": 5,
            "content": {
              "text": "Resistance R = R₁ + R₂; adding components Adding branches lowers the total increases R resistance"
            }
          },
          {
            "block_type": "paragraph",
            "page": 5,
            "content": {
              "text": "One component All components stop Other branches keep working breaks"
            }
          },
          {
            "block_type": "paragraph",
            "page": 5,
            "content": {
              "text": "Adding more Lamps get dimmer (current falls) Lamps stay equally bright lamps"
            }
          },
          {
            "block_type": "paragraph",
            "page": 5,
            "content": {
              "text": "Switching One switch controls the whole circuit Each branch can have its own switch"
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
                "Current is conserved at a junction (2.17): total current into the junction = total current out, because charge is not lost.",
                "Voltage across components in parallel is the same (2.18).",
                "In a series circuit, I = V ÷ R(total). So current rises if the supply voltage rises, and falls if more components are added or a component with greater resistance is used (2.8).",
                "Ammeters go in series; voltmeters go in parallel."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Series or parallel? (2.7)"
            }
          },
          {
            "block_type": "paragraph",
            "page": 5,
            "content": {
              "text": "Circuit Why it is used"
            }
          },
          {
            "block_type": "paragraph",
            "page": 5,
            "content": {
              "text": "Domestic lighting: parallel Each lamp gets the full mains voltage (230 V) so it is at full brightness. Each lamp has its own switch. If one lamp fails, the others stay on. More lamps can be added without dimming the rest."
            }
          },
          {
            "block_type": "paragraph",
            "page": 5,
            "content": {
              "text": "Fuse, switch or circuit They must carry the whole current of the appliance, so that breaking breaker: series the circuit there stops the current."
            }
          },
          {
            "block_type": "paragraph",
            "page": 5,
            "content": {
              "text": "Safety or alarm circuits: All parts (for example every door sensor) must be working for the series circuit to be complete."
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Series calculations (2.19)"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 5,
            "content": {
              "items": [
                "Total resistance: R = R₁ + R₂.",
                "Current: I = V ÷ R.",
                "Voltage across each resistor: V₁ = I × R₁, V₂ = I × R₂.",
                "Check: V₁ + V₂ = supply voltage."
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
              "title": "Example 1 (series)",
              "body": "A 12 V cell is connected to a 4 Ω and an 8 Ω resistor in series.\nR = 4 + 8 = 12 Ω\nI = V ÷ R = 12 ÷ 12 = 1 A\nV₁ = 1 × 4 = 4 V; V₂ = 1 × 8 = 8 V (4 + 8 = 12 V ✓)"
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example 2 (find an unknown resistor)",
              "body": "A 9 V supply drives 0.5 A through a 6 Ω resistor in series with R₂.\nV₁ = 0.5 × 6 = 3 V\nV₂ = 9 − 3 = 6 V\nR₂ = V₂ ÷ I = 6 ÷ 0.5 = 12 Ω"
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example 3 (junction)",
              "body": "A current of 5 A enters a junction and splits into two branches. One branch carries 2 A.\nThe other branch carries 5 − 2 = 3 A."
            }
          },
          {
            "block_type": "worked_example",
            "page": 6,
            "content": {
              "title": "Example 4 (parallel)",
              "body": "Two lamps, 12 Ω and 6 Ω, are connected in parallel to a 6 V battery.\nEach lamp has 6 V across it.\nI₁ = 6 ÷ 12 = 0.5 A; I₂ = 6 ÷ 6 = 1.0 A\nTotal current from the battery = 0.5 + 1.0 = 1.5 A"
            }
          },
          {
            "block_type": "exam_tip",
            "page": 6,
            "content": {
              "title": "Exam tip",
              "text": "Series: same current, shared voltage. Parallel: same voltage, shared current. For domestic\nlighting, always give two reasons: full voltage for each lamp, and one failing lamp does not affect\nthe others."
            }
          },
          {
            "block_type": "heading",
            "page": 7,
            "content": {
              "level": 2,
              "text": "2.9 Current–voltage characteristics"
            }
          },
          {
            "block_type": "diagram",
            "page": 7,
            "content": {
              "imageUrl": "/diagrams/energy-and-voltage-in-circuits/p7-fig2.png",
              "caption": "Figure 2: Current–voltage (I–V) graphs",
              "alt": "Figure 2: Current–voltage (I–V) graphs"
            }
          },
          {
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "Component I–V graph Resistance Explanation"
            }
          },
          {
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "Metal wire or Straight line through the Constant Current is directly fixed resistor origin proportional to (constant voltage (Ohm’s law) temperature)"
            }
          },
          {
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "Filament lamp Curve that becomes flatter Increases as the Filament heats up, as voltage increases (same current rises ions vibrate more, so shape for both directions) more collisions with electrons"
            }
          },
          {
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "Diode Current flows in the forward Very high in reverse; Allows current in one direction only. Very little low in forward above direction only current until about 0.6 V, the threshold then it rises steeply"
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
                "On an I–V graph, a steeper line means a lower resistance.",
                "A filament lamp is not ohmic because its temperature changes. A wire at constant temperature is ohmic.",
                "A diode has almost no current in reverse, whatever the voltage (within normal limits)."
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 7,
            "content": {
              "title": "Exam tip",
              "text": "For the filament lamp, explain in steps: current increases, filament gets hotter, ions vibrate\nmore, more collisions with electrons, resistance increases. For the diode, say that it has a\nvery high resistance in reverse, not that it \"blocks voltage\"."
            }
          },
          {
            "block_type": "heading",
            "page": 7,
            "content": {
              "level": 2,
              "text": "2.11 – 2.12 LDRs, thermistors, lamps and LEDs"
            }
          },
          {
            "block_type": "diagram",
            "page": 7,
            "content": {
              "imageUrl": "/diagrams/energy-and-voltage-in-circuits/p7-fig3.png",
              "caption": "Figure 3: Resistance of an LDR and a thermistor",
              "alt": "Figure 3: Resistance of an LDR and a thermistor"
            }
          },
          {
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "Component Change in resistance Uses"
            }
          },
          {
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "LDR (light- Decreases as light intensity Automatic night lights, street lights, light dependent increases (high in the dark, low in sensors resistor) bright light)"
            }
          },
          {
            "block_type": "paragraph",
            "page": 8,
            "content": {
              "text": "Component Change in resistance Uses"
            }
          },
          {
            "block_type": "paragraph",
            "page": 8,
            "content": {
              "text": "Thermistor Decreases as temperature Thermostats, fire alarms, temperature increases (high when cold, low sensors when hot)"
            }
          },
          {
            "block_type": "heading",
            "page": 8,
            "content": {
              "level": 3,
              "text": "Lamps and LEDs as indicators"
            }
          },
          {
            "block_type": "list",
            "page": 8,
            "content": {
              "items": [
                "A lamp or LED lights up only when a current flows through it, so it can be used to show that a current is present in a circuit (for example a power-on light).",
                "An LED (light-emitting diode) conducts in one direction only, so it must be connected the correct way round. It needs a protective resistor in series.",
                "A dim lamp shows a small current; a bright lamp shows a larger current."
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
              "title": "Example 1 (thermistor)",
              "body": "A lamp is connected in series with a thermistor and a cell. The thermistor is heated. What happens\nto the lamp?\nResistance of the thermistor decreases, so the total resistance falls and the current increases.\nThe lamp gets brighter."
            }
          },
          {
            "block_type": "worked_example",
            "page": 8,
            "content": {
              "title": "Example 2 (LDR)",
              "body": "An LDR is in series with a lamp. It gets dark. What happens?\nThe LDR’s resistance increases, so the current decreases and the lamp gets dimmer."
            }
          },
          {
            "block_type": "exam_tip",
            "page": 8,
            "content": {
              "title": "Exam tip",
              "text": "Always state what happens to the resistance first, then the effect on current (voltage fixed). Do\nnot just write \"the LDR conducts more\"."
            }
          },
          {
            "block_type": "heading",
            "page": 8,
            "content": {
              "level": 2,
              "text": "Practical: current–voltage characteristics (2.9)"
            }
          },
          {
            "block_type": "paragraph",
            "page": 8,
            "content": {
              "text": "Aim: to investigate how the current through a wire (resistor), filament lamp and diode varies with the voltage across it."
            }
          },
          {
            "block_type": "diagram",
            "page": 8,
            "content": {
              "imageUrl": "/diagrams/energy-and-voltage-in-circuits/p8-fig4.png",
              "caption": "Figure 4: Circuit for investigating I–V characteristics",
              "alt": "Figure 4: Circuit for investigating I–V characteristics"
            }
          },
          {
            "block_type": "paragraph",
            "page": 8,
            "content": {
              "text": "Variable Detail"
            }
          },
          {
            "block_type": "paragraph",
            "page": 8,
            "content": {
              "text": "Independent Voltage V across the component (changed with the variable supply or variable resistor)"
            }
          },
          {
            "block_type": "paragraph",
            "page": 8,
            "content": {
              "text": "Dependent Current I through the component"
            }
          },
          {
            "block_type": "paragraph",
            "page": 8,
            "content": {
              "text": "Controlled Same component, same meters, wire kept at a constant temperature"
            }
          },
          {
            "block_type": "heading",
            "page": 9,
            "content": {
              "level": 3,
              "text": "Method"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 9,
            "content": {
              "items": [
                "Set up the circuit with the ammeter in series and the voltmeter in parallel with the component.",
                "Adjust the supply (or variable resistor) to give the smallest voltage. Record V and I.",
                "Increase the voltage in steps and record at least six pairs of readings.",
                "Reverse the connections to the supply and repeat to get negative values.",
                "Plot a graph of I (y-axis) against V (x-axis).",
                "Repeat with the other components."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 9,
            "content": {
              "level": 3,
              "text": "Results"
            }
          },
          {
            "block_type": "list",
            "page": 9,
            "content": {
              "items": [
                "Resistor / wire: a straight line through the origin.",
                "Filament lamp: an S-shaped curve; the gradient decreases as voltage increases.",
                "Diode: current only in one direction; it rises steeply after about 0.6 V."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 9,
            "content": {
              "level": 3,
              "text": "Safety and reliability"
            }
          },
          {
            "block_type": "paragraph",
            "page": 9,
            "content": {
              "text": "Problem Solution"
            }
          },
          {
            "block_type": "paragraph",
            "page": 9,
            "content": {
              "text": "Wire heats up, so its Use small currents and switch off between readings to let it resistance changes cool"
            }
          },
          {
            "block_type": "paragraph",
            "page": 9,
            "content": {
              "text": "Diode or LED damaged by Add a protective resistor in series large current"
            }
          },
          {
            "block_type": "paragraph",
            "page": 9,
            "content": {
              "text": "Lamp too bright or damaged Do not exceed the rated voltage"
            }
          },
          {
            "block_type": "paragraph",
            "page": 9,
            "content": {
              "text": "Zero errors on meters Check meters read zero before starting"
            }
          },
          {
            "block_type": "paragraph",
            "page": 9,
            "content": {
              "text": "Random errors in readings Read at eye level, repeat and average"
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
            "block_type": "paragraph",
            "page": 10,
            "content": {
              "text": "Relationship Equation"
            }
          },
          {
            "block_type": "paragraph",
            "page": 10,
            "content": {
              "text": "Charge Q = I × t (C = A × s)"
            }
          },
          {
            "block_type": "paragraph",
            "page": 10,
            "content": {
              "text": "Current (rate of flow of charge) I = Q ÷ t (1 A = 1 C/s)"
            }
          },
          {
            "block_type": "paragraph",
            "page": 10,
            "content": {
              "text": "Voltage, resistance and current V = I × R"
            }
          },
          {
            "block_type": "paragraph",
            "page": 10,
            "content": {
              "text": "Energy transferred E = Q × V (1 V = 1 J/C)"
            }
          },
          {
            "block_type": "paragraph",
            "page": 10,
            "content": {
              "text": "Energy transferred (alternative) E = I × V × t"
            }
          },
          {
            "block_type": "paragraph",
            "page": 10,
            "content": {
              "text": "Series circuit I same; V = V₁ + V₂; R = R₁ + R₂"
            }
          },
          {
            "block_type": "paragraph",
            "page": 10,
            "content": {
              "text": "Parallel circuit V same across branches; I = I₁ + I₂"
            }
          },
          {
            "block_type": "paragraph",
            "page": 10,
            "content": {
              "text": "LDR / thermistor R decreases as light intensity / temperature increases"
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
                "Not converting mA to A or minutes to seconds.",
                "Saying current is \"used up\". Current is the same around a series circuit; energy is transferred.",
                "Connecting a voltmeter in series or an ammeter in parallel.",
                "Saying that voltage \"flows through\" a component. Current flows through; voltage is across.",
                "Saying the resistance of a filament lamp is constant. It increases as it gets hot.",
                "Saying a diode \"blocks voltage\". It has a very high resistance in reverse and blocks current.",
                "Forgetting that in parallel every branch has the full supply voltage, so adding lamps does not dim the others.",
                "Mixing up electron flow (− to +) and conventional current (+ to −)."
              ]
            }
          }
        ],
        "formulas": [
          {
            "title": "Charge",
            "equation_latex": "Q = I \\times t",
            "equation_plain": "Q = I × t",
            "units_note": "C = A × s",
            "source_page_number": 2
          },
          {
            "title": "Energy and Voltage",
            "equation_latex": "E = Q \\times V",
            "equation_plain": "E = Q × V",
            "units_note": "J = C × V",
            "source_page_number": 2
          },
          {
            "title": "Ohm’s Law",
            "equation_latex": "V = I \\times R",
            "equation_plain": "V = I × R",
            "units_note": "V = A × Ω",
            "source_page_number": 3
          }
        ],
        "numericals": [
          {
            "title": "Series circuit with two resistors",
            "problem_statement": "A 12 V cell is connected to a 4 Ω and an 8 Ω resistor in series. Find the current and voltage across each resistor.",
            "formula_used": "R = R₁ + R₂; I = V ÷ R; V = I × R",
            "solution_steps": [
              "R = 4 + 8 = 12 Ω",
              "I = 12 ÷ 12 = 1 A",
              "V₁ = 1 × 4 = 4 V; V₂ = 1 × 8 = 8 V"
            ],
            "final_answer": "I = 1 A, V₁ = 4 V, V₂ = 8 V",
            "difficulty": "easy",
            "source_page_number": 6
          }
        ],
        "practicals": [
          {
            "title": "2.9 Practical: investigating current and voltage",
            "aim": "Investigate how the current through a wire (resistor), filament lamp and diode varies with the voltage across it.",
            "apparatus": [
              "variable power supply",
              "ammeter",
              "voltmeter",
              "variable resistor",
              "component under test"
            ],
            "variables_json": {
              "independent": "Voltage V across component",
              "dependent": "Current I through component",
              "control": "Same component, wire kept at constant temperature"
            },
            "method_steps": [
              "Connect ammeter in series and voltmeter in parallel.",
              "Vary voltage in steps and record at least six pairs of V and I.",
              "Reverse connections to get negative values and plot I against V."
            ],
            "errors_improvements": [
              {
                "problem": "Wire heats up",
                "improvement": "Use small currents and switch off between readings"
              }
            ],
            "safety_notes": [
              "Add a protective resistor in series for a diode/LED."
            ],
            "source_page_number": 8
          }
        ],
        "flashcards": [
          {
            "front_text": "What are the charge carriers in a solid metallic conductor?",
            "back_text": "Negatively charged free electrons."
          },
          {
            "front_text": "Why is domestic lighting connected in parallel?",
            "back_text": "Each lamp gets full mains voltage (230 V), can have its own switch, and if one fails the others stay on."
          }
        ],
        "questions": [
          {
            "prompt": "An LDR is connected in series with a lamp. It gets dark. What happens to the lamp?",
            "explanation": "In the dark, LDR resistance increases, total resistance increases, so current decreases and the lamp gets dimmer.",
            "options": [
              {
                "label": "A",
                "text": "Gets brighter",
                "is_correct": false
              },
              {
                "label": "B",
                "text": "Gets dimmer",
                "is_correct": true
              },
              {
                "label": "C",
                "text": "Stays the same",
                "is_correct": false
              },
              {
                "label": "D",
                "text": "Voltage increases across the lamp",
                "is_correct": false
              }
            ]
          }
        ]
      },
      {
        "topic_number": "Topic 9",
        "title": "Electric Charge",
        "slug": "electric-charge",
        "pdf_filename": "Topic 9 - Electric Charge.pdf",
        "page_count": 7,
        "estimated_read_minutes": 10,
        "overview": "Conductors and insulators (2.22P), charging by friction (2.23P–2.24P), forces between charges (2.25P), electrostatic phenomena (2.26P), dangers (2.27P), and uses (2.28P).",
        "subtopics": [
          {
            "spec_code": "2.22P",
            "title": "Conductors and insulators",
            "slug": "conductors-and-insulators"
          },
          {
            "spec_code": "2.23P–2.24P",
            "title": "Charging insulators by friction & electron transfer",
            "slug": "charging-by-friction"
          },
          {
            "spec_code": "2.25P–2.26P",
            "title": "Forces between charges & electrostatic phenomena",
            "slug": "forces-between-charges"
          },
          {
            "spec_code": "2.27P–2.28P",
            "title": "Dangers and uses of electrostatic charges",
            "slug": "dangers-and-uses"
          }
        ],
        "blocks": [
          {
            "block_type": "important_note",
            "page": 1,
            "content": {
              "title": "Contents",
              "items": [
                "Conductors and insulators (2.22P)",
                "Practical: charging insulators by friction (2.23P)",
                "Charging by loss and gain of electrons (2.24P)",
                "Forces between charges (2.25P)",
                "Electrostatic phenomena explained by electrons (2.26P)",
                "Dangers of electrostatic charges (2.27P)",
                "Uses of electrostatic charges (2.28P)",
                "Key facts summary and common exam mistakes"
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "2.22P Conductors and insulators"
            }
          },
          {
            "block_type": "definition",
            "page": 2,
            "content": {
              "term": "Definitions",
              "text": "A conductor is a material that allows charge (electric current) to flow through it easily.\nAn insulator is a material that does not allow charge to flow easily."
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "Conductors Insulators"
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "Examples Metals (copper, aluminium, iron, Plastics (polythene, PVC, acetate, silver, gold) and graphite (carbon) perspex), rubber, glass, dry wood, air, dry cloth"
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "Why Contain free (delocalised) electrons Electrons are held in their atoms that can move through the material and cannot move freely"
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "Charge Charge spreads out and can flow Charge stays where it is rubbed on away (to earth)"
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "Uses Wires, plug pins, cooking pans Plastic coating on cables, plug cases, handles"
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
                "Metals are good conductors because of their free electrons.",
                "A charged metal object held in the hand loses its charge because the body is a conductor and carries charge to earth. A metal rod must be held with an insulating handle to stay charged.",
                "Only insulators can be charged easily by friction."
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 2,
            "content": {
              "title": "Exam tip",
              "text": "Do not say that insulators \"have no electrons\". They have electrons, but those electrons are not\nfree to move."
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 2,
              "text": "2.23P Practical: charging insulators by friction"
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "Aim: to investigate how insulating materials can be charged by rubbing (friction)."
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "Item Detail"
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "Apparatus polythene rod, acetate rod, dry cloth (wool or duster), small pieces of paper, thread and a stirrup (to hang a rod), gold-leaf electroscope, a metal rod"
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "Independent variable The material rubbed and the cloth used"
            }
          },
          {
            "block_type": "paragraph",
            "page": 2,
            "content": {
              "text": "Measured result Whether the rod picks up paper, attracts or repels another rod, or deflects the electroscope leaf"
            }
          },
          {
            "block_type": "heading",
            "page": 2,
            "content": {
              "level": 3,
              "text": "Method"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 2,
            "content": {
              "items": [
                "Rub the polythene rod firmly and repeatedly with the dry cloth.",
                "Bring the rod near small pieces of paper. Observe whether they are picked up.",
                "Hang the rubbed rod from a thread in the stirrup. Bring a second rubbed polythene rod near it. Observe.",
                "Repeat with a rubbed acetate rod near the hanging polythene rod. Observe.",
                "Hold a metal rod in the hand and rub it. Test it with paper. Observe."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 3,
              "text": "Results and conclusions"
            }
          },
          {
            "block_type": "paragraph",
            "page": 3,
            "content": {
              "text": "Observation Conclusion"
            }
          },
          {
            "block_type": "paragraph",
            "page": 3,
            "content": {
              "text": "Rubbed rod picks up paper Rubbing has charged the rod"
            }
          },
          {
            "block_type": "paragraph",
            "page": 3,
            "content": {
              "text": "Two rubbed polythene rods repel Like charges repel"
            }
          },
          {
            "block_type": "paragraph",
            "page": 3,
            "content": {
              "text": "Rubbed polythene and rubbed The rods have opposite charges; unlike charges attract acetate attract"
            }
          },
          {
            "block_type": "paragraph",
            "page": 3,
            "content": {
              "text": "Rubbed metal rod held in the hand The metal is a conductor; its charge flows away through the does not pick up paper hand"
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 3,
              "text": "Improving the experiment"
            }
          },
          {
            "block_type": "list",
            "page": 3,
            "content": {
              "items": [
                "Use dry rods and cloth. Moisture lets charge leak away.",
                "Use an insulating thread and keep fingers off the rubbed area.",
                "Rub the same number of times each time and repeat the test."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 3,
            "content": {
              "level": 2,
              "text": "2.24P Charging by loss and gain of electrons"
            }
          },
          {
            "block_type": "diagram",
            "page": 3,
            "content": {
              "imageUrl": "/diagrams/electric-charge/p3-fig1.png",
              "caption": "Figure 1: Charging an insulator by friction",
              "alt": "Figure 1: Charging an insulator by friction"
            }
          },
          {
            "block_type": "definition",
            "page": 3,
            "content": {
              "term": "Key idea",
              "text": "Atoms are neutral: they have equal numbers of positive protons and negative electrons.\nOnly electrons move. Protons stay fixed in the nucleus.\nGain electrons → negatively charged. Lose electrons → positively charged."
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
                "When two insulators are rubbed together, electrons are transferred from one material to the other by friction.",
                "The two materials end up with equal and opposite charges.",
                "A positive charge means a shortage of electrons, not extra protons.",
                "Charge is measured in coulombs (C)."
              ]
            }
          },
          {
            "block_type": "paragraph",
            "page": 3,
            "content": {
              "text": "Rubbed with a cloth Electron transfer Charge on rod"
            }
          },
          {
            "block_type": "paragraph",
            "page": 3,
            "content": {
              "text": "Polythene rod Electrons move from cloth to rod Negative (cloth positive)"
            }
          },
          {
            "block_type": "paragraph",
            "page": 3,
            "content": {
              "text": "Acetate rod Electrons move from rod to cloth Positive (cloth negative)"
            }
          },
          {
            "block_type": "exam_tip",
            "page": 3,
            "content": {
              "title": "Exam tip",
              "text": "In every explanation write: \"Electrons are transferred from … to … by friction, so … becomes\nnegative and … becomes positive.\" Never say that protons move."
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 2,
              "text": "2.25P Forces between charges"
            }
          },
          {
            "block_type": "diagram",
            "page": 4,
            "content": {
              "imageUrl": "/diagrams/electric-charge/p4-fig2.png",
              "caption": "Figure 2: Forces between charged objects",
              "alt": "Figure 2: Forces between charged objects"
            }
          },
          {
            "block_type": "definition",
            "page": 4,
            "content": {
              "term": "Rules",
              "text": "Like charges repel (positive and positive, or negative and negative).\nUnlike charges attract (positive and negative)."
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
                "The force is greater when the charges are closer together.",
                "A charged object attracts a light uncharged object (for example paper). The charge in the neutral object is shifted (see 2.26P).",
                "The forces on the two objects are equal and opposite."
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 4,
            "content": {
              "title": "Exam tip",
              "text": "Repulsion proves that both objects are charged and have the same sign. Attraction could be\nbetween unlike charges or between a charged and an uncharged object, so only repulsion is a\nproof."
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 2,
              "text": "2.26P Electrostatic phenomena explained by electrons"
            }
          },
          {
            "block_type": "diagram",
            "page": 4,
            "content": {
              "imageUrl": "/diagrams/electric-charge/p4-fig3.png",
              "caption": "Figure 3: A charged rod attracts an uncharged piece of paper",
              "alt": "Figure 3: A charged rod attracts an uncharged piece of paper"
            }
          },
          {
            "block_type": "heading",
            "page": 4,
            "content": {
              "level": 3,
              "text": "Charged object attracting a neutral object"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 4,
            "content": {
              "items": [
                "The negative rod repels the electrons in the paper to the far side.",
                "The side nearest the rod is left positive.",
                "The nearer positive charge is attracted more strongly than the farther negative charge is repelled, so the paper is attracted."
              ]
            }
          },
          {
            "block_type": "paragraph",
            "page": 4,
            "content": {
              "text": "Phenomenon Explanation in terms of electrons"
            }
          },
          {
            "block_type": "paragraph",
            "page": 4,
            "content": {
              "text": "Rubbed balloon sticks to a Balloon gains electrons (negative). It repels electrons in the wall wall surface, leaving the surface positive, so they attract"
            }
          },
          {
            "block_type": "paragraph",
            "page": 4,
            "content": {
              "text": "Comb picks up small pieces Combing transfers electrons to the comb. The charged comb of paper induces opposite charge on the paper"
            }
          },
          {
            "block_type": "paragraph",
            "page": 4,
            "content": {
              "text": "Clothes crackle or a shock Friction transfers electrons. The charged object discharges when from a car door electrons flow to or from a conductor (the metal door or your hand)"
            }
          },
          {
            "block_type": "paragraph",
            "page": 4,
            "content": {
              "text": "Touching a charged metal Negative sphere: electrons flow to earth. Positive sphere: sphere discharges it electrons flow from earth to neutralise it"
            }
          },
          {
            "block_type": "paragraph",
            "page": 5,
            "content": {
              "text": "Phenomenon Explanation in terms of electrons"
            }
          },
          {
            "block_type": "paragraph",
            "page": 5,
            "content": {
              "text": "Lightning Friction in clouds separates charge. A very large p.d. builds up, then electrons flow in a huge spark to earth or another cloud"
            }
          },
          {
            "block_type": "paragraph",
            "page": 5,
            "content": {
              "text": "Gold-leaf electroscope leaf Charge spreads over the stem and leaf. Like charges repel, so the rises leaf lifts away from the stem"
            }
          },
          {
            "block_type": "exam_tip",
            "page": 5,
            "content": {
              "title": "Exam tip",
              "text": "Structure answers as: who gains or loses electrons → what charge each object has → the\nforce between them. Always refer to the movement of electrons."
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 2,
              "text": "2.27P Dangers of electrostatic charges"
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Danger"
            }
          },
          {
            "block_type": "list",
            "page": 5,
            "content": {
              "items": [
                "Friction between fuel and pipes, or between an aircraft and the air, builds up charge.",
                "A large charge creates a high voltage. A spark can jump to earth or to a nearby object.",
                "The spark can ignite fuel vapour, causing a fire or explosion when fuelling aircraft and tankers.",
                "Charged objects can also give people electric shocks."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Prevention"
            }
          },
          {
            "block_type": "list",
            "page": 5,
            "content": {
              "items": [
                "Earth the aircraft or tanker with a metal (conducting) cable so that charge flows safely to earth.",
                "Bond (connect) the fuel truck and aircraft with a conductor so they stay at the same potential.",
                "Use conducting hoses and fill slowly so less charge is produced.",
                "Use lightning conductors on tall buildings to carry lightning safely to earth."
              ]
            }
          },
          {
            "block_type": "exam_tip",
            "page": 5,
            "content": {
              "title": "Exam tip",
              "text": "A complete answer has three parts: friction causes charge, a spark ignites the vapour, and\nearthing removes the charge safely."
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 2,
              "text": "2.28P Uses of electrostatic charges"
            }
          },
          {
            "block_type": "heading",
            "page": 5,
            "content": {
              "level": 3,
              "text": "Photocopier"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 5,
            "content": {
              "items": [
                "A drum coated with a light-sensitive material is given a positive charge.",
                "A bright image of the page is projected onto the drum. Light falls on the white areas, which lose their charge. The dark areas keep a positive charge.",
                "Negatively charged toner (black powder) is attracted to the positive areas of the drum.",
                "Paper is pressed against the drum and picks up the toner.",
                "The paper is heated so the toner melts and fixes to the paper."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 3,
              "text": "Inkjet printer"
            }
          },
          {
            "block_type": "diagram",
            "page": 6,
            "content": {
              "imageUrl": "/diagrams/electric-charge/p6-fig4.png",
              "caption": "Figure 4: Inkjet printer",
              "alt": "Figure 4: Inkjet printer"
            }
          },
          {
            "block_type": "ordered_list",
            "page": 6,
            "content": {
              "items": [
                "Tiny ink droplets pass through a charging electrode and become charged.",
                "The charged droplets pass between two charged deflection plates. The electric field makes the droplets deflect.",
                "The amount of charge controls where the droplet lands on the paper.",
                "Uncharged droplets are not deflected and go to a gutter."
              ]
            }
          },
          {
            "block_type": "heading",
            "page": 6,
            "content": {
              "level": 3,
              "text": "Other uses"
            }
          },
          {
            "block_type": "paragraph",
            "page": 6,
            "content": {
              "text": "Use How it works"
            }
          },
          {
            "block_type": "paragraph",
            "page": 6,
            "content": {
              "text": "Electrostatic paint Paint droplets all gain the same charge, so they repel and spread out spraying evenly. The object is given the opposite charge, so the paint is attracted to it and covers all sides with less waste"
            }
          },
          {
            "block_type": "paragraph",
            "page": 6,
            "content": {
              "text": "Smoke (dust) Ash particles are charged and attracted to oppositely charged precipitators plates, removing them from chimney gases"
            }
          },
          {
            "block_type": "exam_tip",
            "page": 6,
            "content": {
              "title": "Exam tip",
              "text": "For photocopiers and printers, always say what is charged, what sign the charge is, and that\nunlike charges attract so toner or ink goes in the right place."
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
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "Topic Key fact"
            }
          },
          {
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "Conductors Metals and graphite (free electrons)"
            }
          },
          {
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "Insulators Plastics, rubber, glass, dry wood (electrons not free)"
            }
          },
          {
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "Charging by friction Electrons transfer between insulators"
            }
          },
          {
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "Negative charge Gained electrons"
            }
          },
          {
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "Positive charge Lost electrons"
            }
          },
          {
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "Forces Like charges repel; unlike charges attract"
            }
          },
          {
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "Danger Sparks igniting fuel vapour; prevented by earthing"
            }
          },
          {
            "block_type": "paragraph",
            "page": 7,
            "content": {
              "text": "Uses Photocopiers, inkjet printers, paint spraying, dust precipitators"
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
                "Saying that protons move or that positive charge is a gain of protons.",
                "Saying both objects gain electrons. One gains and the other loses.",
                "Mixing up the rules: like charges repel and unlike charges attract.",
                "Saying a charged object attracts a neutral object \"because opposite charges attract\" without explaining the shift of electrons.",
                "Describing metals as unable to be charged. They can, but only if insulated from earth.",
                "In earthing answers, forgetting that the charge flows to earth through the conductor so no spark forms.",
                "Mixing up the signs in a photocopier: the drum is positive and the toner is negative.",
                "Leaving out the heating step that fixes the toner on the paper."
              ]
            }
          }
        ],
        "formulas": [],
        "numericals": [],
        "practicals": [],
        "flashcards": [
          {
            "front_text": "How does a polythene rod become negatively charged when rubbed with a cloth?",
            "back_text": "Electrons are transferred from the cloth to the polythene rod by friction."
          }
        ],
        "questions": [
          {
            "prompt": "Which observation proves that two objects are both charged with the same sign?",
            "explanation": "Attraction can happen between a charged and an uncharged object, so only repulsion proves both are charged with the same sign.",
            "options": [
              {
                "label": "A",
                "text": "They attract each other",
                "is_correct": false
              },
              {
                "label": "B",
                "text": "They repel each other",
                "is_correct": true
              },
              {
                "label": "C",
                "text": "They pick up small pieces of paper",
                "is_correct": false
              },
              {
                "label": "D",
                "text": "A spark jumps between them",
                "is_correct": false
              }
            ]
          }
        ]
      }
    ]
  }
];
