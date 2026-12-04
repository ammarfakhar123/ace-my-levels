import { NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function POST(request) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return NextResponse.json({ error: 'Database not configured' }, { status: 500 });

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { quizId, answers = {} } = await request.json();
  if (!quizId) return NextResponse.json({ error: 'quizId required' }, { status: 400 });

  const { data: quizQuestions } = await supabase
    .from('quiz_questions')
    .select('question_id, questions(id, marks, question_options(id, is_correct))')
    .eq('quiz_id', quizId);

  let score = 0;
  let totalMarks = 0;
  const answerRows = [];

  for (const qq of quizQuestions || []) {
    const q = qq.questions;
    if (!q) continue;
    const marks = q.marks || 1;
    totalMarks += marks;
    const chosenId = answers[q.id] || null;
    const correctOpt = (q.question_options || []).find((o) => o.is_correct);
    const isCorrect = Boolean(chosenId && correctOpt && chosenId === correctOpt.id);
    if (isCorrect) score += marks;

    answerRows.push({
      question_id: q.id,
      selected_option_id: chosenId,
      is_correct: isCorrect,
      marks_awarded: isCorrect ? marks : 0,
    });
  }

  const percentage = totalMarks > 0 ? Math.round((score / totalMarks) * 10000) / 100 : 0;

  const { data: attempt, error } = await supabase
    .from('quiz_attempts')
    .insert({
      quiz_id: quizId,
      user_id: user.id,
      score,
      total_marks: totalMarks,
      percentage,
      completed_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  if (answerRows.length > 0) {
    await supabase.from('quiz_answers').insert(
      answerRows.map((a) => ({ ...a, attempt_id: attempt.id }))
    );
  }

  return NextResponse.json({ attempt });
}
