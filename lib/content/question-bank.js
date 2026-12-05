import { QUESTION_BANK_UNITS } from './question-bank-data.mjs';

const SUBTOPIC_GUIDANCE = {
  'forces-and-motion:A': {
    seoNote: 'Master gradient calculations on distance-time and velocity-time graphs, area under velocity-time graphs, and v² = u² + 2as kinematics problems.',
    keyFormulas: ['v = d / t', 'a = (v - u) / t', 'v² = u² + 2as'],
  },
  'forces-and-motion:B': {
    seoNote: 'Practice resultant force problems using F = ma, terminal velocity diagrams, stopping distance factors, and Hooke’s law force-extension graphs.',
    keyFormulas: ['F = m × a', 'W = m × g', 'F = k × x'],
  },
  'forces-and-motion:C': {
    seoNote: 'Apply conservation of momentum in collisions and explosions, impulse equation F = (mv - mu) / t for car safety features, and Newton’s third law action-reaction pairs.',
    keyFormulas: ['p = m × v', 'F = (mv - mu) / t'],
  },
  'forces-and-motion:D': {
    seoNote: 'Calculate clockwise and anticlockwise moments, locate the centre of gravity, and solve two-pivot uniform beam reaction force questions.',
    keyFormulas: ['Moment = F × d', 'Clockwise Moment = Anticlockwise Moment'],
  },
  'electricity:A': {
    seoNote: 'Revise mains plug safety (earth wire, fuse ratings, double insulation), electrical power P = IV, energy E = IVt, and alternating vs direct current.',
    keyFormulas: ['P = I × V', 'E = I × V × t'],
  },
  'electricity:B': {
    seoNote: 'Solve series and parallel circuit problems, I-V characteristic graphs for resistors, filament lamps and diodes, plus LDR and thermistor resistance questions.',
    keyFormulas: ['V = I × R', 'Q = I × t', 'E = Q × V'],
  },
  'electricity:C': {
    seoNote: 'Practice electrostatic charging by friction, electron transfer explanations, attraction/repulsion, aircraft fuelling earthing, and photocopier/inkjet printer applications.',
    keyFormulas: ['Electron transfer causes net + / - charge'],
  },
  'energy-resources-and-transfers:A': {
    seoNote: 'Check standard SI units for mass, energy, force, speed, acceleration, time, and power across core Mechanics and Energy exam questions.',
    keyFormulas: ['kg, J, m, m/s, m/s², N, s, W'],
  },
  'energy-resources-and-transfers:B': {
    seoNote: 'Identify energy stores and pathways, calculate percentage efficiency from Sankey diagrams, and explain conduction, convection, radiation, and home insulation.',
    keyFormulas: ['Efficiency = (Useful output / Total input) × 100%'],
  },
  'energy-resources-and-transfers:C': {
    seoNote: 'Calculate mechanical work done W = Fd, gravitational potential energy mgh, kinetic energy ½mv², and power P = W / t in conservation of energy problems.',
    keyFormulas: ['W = F × d', 'GPE = m × g × h', 'KE = ½ × m × v²', 'P = W / t'],
  },
  'energy-resources-and-transfers:D': {
    seoNote: 'Compare energy transfers and advantages/disadvantages of fossil fuels, nuclear power, wind, solar cells, solar heating, hydroelectric, and geothermal stations.',
    keyFormulas: ['Renewable vs Non-renewable energy transfers'],
  },
  'solids-liquids-and-gases:A': {
    seoNote: 'Solve regular and irregular density practicals, solid pressure p = F / A calculations, and liquid column pressure difference p = hρg questions.',
    keyFormulas: ['ρ = m / V', 'p = F / A', 'p = h × ρ × g'],
  },
  'solids-liquids-and-gases:B': {
    seoNote: 'Interpret heating and cooling temperature-time curves, kinetic particle models of solids/liquids/gases, and specific heat capacity ΔQ = m × c × ΔT investigations.',
    keyFormulas: ['ΔQ = m × c × ΔT'],
  },
};

export const QUESTION_BANK_FAQS = [
  {
    q: 'How are these Physics Question Bank booklets organized?',
    a: 'All 188 exam questions are organized cleanly by Unit (Unit 1 Forces & Motion, Unit 2 Electricity, Unit 4 Energy Resources & Transfers, Unit 5 Solids, Liquids & Gases) and broken down into syllabus sub-topics A, B, C, and D with exact mark totals.',
  },
  {
    q: 'What do the Spec tags and orange notes mean on each question?',
    a: 'Every question header displays exact Edexcel IGCSE (4WPH1) specification points tested (for example Spec 1.6, 1.17) and its original question number. An orange pill shows when multi-topic questions were trimmed cleanly to keep only parts relevant to that sub-topic.',
  },
  {
    q: 'Can I revise the lecture notes alongside these practice questions?',
    a: 'Yes — every sub-topic links directly to the matching AceMyLevels lecture pack, worked numericals, ATP practical guides, and KaTeX formula sheets so you can review definitions right before or after attempting a question.',
  },
];

export function getAllQuestionBankUnits() {
  return QUESTION_BANK_UNITS.map((u) => ({
    ...u,
    subtopics: u.subtopics.map((st) => ({
      ...st,
      ...(SUBTOPIC_GUIDANCE[`${u.unitSlug}:${st.letter}`] || { seoNote: '', keyFormulas: [] }),
    })),
  }));
}

export function getQuestionBankUnit(unitSlug) {
  const unit = QUESTION_BANK_UNITS.find((u) => u.unitSlug === unitSlug);
  if (!unit) return null;
  return {
    ...unit,
    subtopics: unit.subtopics.map((st) => ({
      ...st,
      ...(SUBTOPIC_GUIDANCE[`${unit.unitSlug}:${st.letter}`] || { seoNote: '', keyFormulas: [] }),
    })),
  };
}

export function getQuestionBankStats() {
  return {
    unitCount: QUESTION_BANK_UNITS.length,
    subtopicCount: QUESTION_BANK_UNITS.reduce((s, u) => s + u.subtopics.length, 0),
    totalQuestions: QUESTION_BANK_UNITS.reduce((s, u) => s + u.totalQuestions, 0),
    totalMarks: QUESTION_BANK_UNITS.reduce((s, u) => s + u.totalMarks, 0),
  };
}

export function getQuestionBankLinksForTopic(topicSlug) {
  const matches = [];
  for (const unit of QUESTION_BANK_UNITS) {
    for (const st of unit.subtopics) {
      if ((st.noteSlugs || []).includes(topicSlug)) {
        matches.push({
          unitNumber: unit.unitNumber,
          unitSlug: unit.unitSlug,
          unitTitle: unit.title,
          letter: st.letter,
          subtopicTitle: st.title,
          specSummary: st.specSummary,
          questionCount: st.questions.length,
          totalMarks: st.totalMarks,
          href: `/question-bank/${unit.unitSlug}?sub=${st.letter}`,
        });
      }
    }
  }
  return matches;
}

export function searchQuestionBank(rawQuery, type = 'all') {
  if (type !== 'all' && type !== 'question') return [];
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];
  const results = [];
  for (const unit of QUESTION_BANK_UNITS) {
    for (const st of unit.subtopics) {
      const stText = `${unit.title} ${unit.shortTitle} ${st.letter} ${st.title} ${st.specSummary} ${st.objectives.map((o) => `${o.code} ${o.text}`).join(' ')}`.toLowerCase();
      if (stText.includes(q)) {
        results.push({
          result_type: 'question',
          id: `qb-${unit.unitSlug}-${st.letter}`,
          title: `Question Bank · ${unit.shortTitle} — ${st.letter}. ${st.title}`,
          subtitle: `${st.questions.length} Exam Questions • ${st.totalMarks} Marks`,
          snippet: `${st.specSummary} — ${st.objectives[0]?.text || unit.seoSummary}`,
          url_path: `/question-bank/${unit.unitSlug}?sub=${st.letter}`,
        });
      }
    }
  }
  return results;
}
