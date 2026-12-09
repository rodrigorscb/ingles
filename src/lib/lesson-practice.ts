import type { Lesson, LessonExercise } from "@/lib/course";

// Gera atividades de produção (fala) e de estrutura (ordenar) a partir das
// frases reais da aula, para distribuir os novos tipos a todas as aulas sem
// precisar reescrever cada uma. Só acrescenta um tipo se a aula ainda não o tiver.

const wordCount = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const clean = (s: string) => s.replace(/[“”"]/g, "").trim();
const stripPunct = (s: string) => s.replace(/[.?!,;:]/g, "").replace(/\s+/g, " ").trim();

export function augmentPractice(lesson: Lesson): LessonExercise[] {
  const base = lesson.practice ?? [];
  const has = (kind: string) => base.some((exercise) => (exercise.type ?? "choice") === kind);
  const extra: LessonExercise[] = [];
  const phrases = lesson.phrases ?? [];

  // Fala (shadowing) — repetir em voz alta uma frase natural da aula.
  if (!has("speak")) {
    const target = phrases.find((p) => !p.english.includes("____"))?.english
      ?? lesson.grammar?.examples?.find((e) => !e.english.includes("____"))?.english
      ?? phrases[0]?.english;
    if (target) {
      extra.push({
        type: "speak",
        prompt: "Pratique a fala desta aula:",
        target: clean(target),
        tip: "Ouça, repita em voz alta algumas vezes e tente dizer sem olhar.",
      });
    }
  }

  // Ordenar palavras — montar uma frase curta da aula.
  if (!has("order")) {
    // Só frases de uma oração (sem ponto/exclamação/interrogação no meio), para a montagem fazer sentido.
    const singleSentence = (s: string) => !/[.!?]\s+\S/.test(s.trim());
    const pool = [
      ...phrases.map((p) => ({ en: clean(p.english), pt: p.portuguese })),
      ...(lesson.grammar?.examples ?? []).map((e) => ({ en: clean(e.english), pt: e.portuguese })),
    ];
    const valid = pool.filter((p) => !p.en.includes("____") && !p.en.includes("→") && !/[—–\/():;]/.test(p.en) && singleSentence(p.en) && /^[A-Za-z]/.test(p.en));
    const sized = (min: number, max: number) => valid.find((p) => { const n = wordCount(stripPunct(p.en)); return n >= min && n <= max; });
    // Prefere frases de 4–7 palavras; nos níveis mais altos aceita até 10 (mais desafio).
    const candidate = sized(4, 7) ?? sized(3, 7) ?? sized(8, 10);
    if (candidate) {
      const sentence = stripPunct(candidate.en);
      extra.push({
        type: "order",
        prompt: "Toque nas palavras na ordem certa para formar a frase:",
        words: sentence.split(" "),
        answer: sentence,
        explanation: candidate.pt,
      });
    }
  }

  return [...base, ...extra];
}
