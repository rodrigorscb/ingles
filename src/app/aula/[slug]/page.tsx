import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonFlow } from "@/components/lesson-flow";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getPublishedLesson, publishedLessons } from "@/lib/published-lessons";
import { ensureLearnerProfiles } from "@/lib/learner-profile";
import { accountsServiceUp } from "@/lib/supabase/health";
import { JsonLd } from "@/components/json-ld";
import { absoluteUrl, breadcrumbs, organizationRef } from "@/lib/site";

// Focos que se repetem entre aulas: nesses casos o título curto mantém o nome da aula, para não duplicar.
const focusCount = publishedLessons.reduce<Record<string, number>>((acc, lesson) => { acc[lesson.focus] = (acc[lesson.focus] ?? 0) + 1; return acc; }, {});

function lessonSeo(entry: NonNullable<ReturnType<typeof getPublishedLesson>>) {
  const { lesson, level } = entry;
  const fullTitle = `${lesson.title} — ${lesson.focus} (Aula ${level})`;
  // Títulos acima de ~65 caracteres são cortados no Google: prioriza o tema em português (a busca).
  const short = focusCount[lesson.focus] === 1 ? `${lesson.focus} — Aula de inglês ${level}` : `${lesson.title} — Aula de inglês ${level}`;
  const title = fullTitle.length <= 65 ? fullTitle : short.length <= 65 ? short : `${lesson.title} (Aula ${level})`;
  const full = `Aula de inglês ${level} grátis: ${lesson.objective.replace(/\.$/, "")}. Frases com áudio, explicação em português e exercícios com correção.`;
  const description = full.length > 160 ? `${full.slice(0, 157).replace(/\s+\S*$/, "")}…` : full;
  return { title, description };
}

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ profile?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = getPublishedLesson(slug);
  if (!entry) return { title: "Aula não encontrada", robots: { index: false, follow: false } };
  const seo = lessonSeo(entry);
  return entry ? { title: seo.title.length > 38 ? { absolute: seo.title } : seo.title, description: seo.description, alternates: { canonical: `/aula/${entry.lesson.slug}` }, openGraph: { title: seo.title, description: seo.description, url: `/aula/${entry.lesson.slug}`, type: "article" } } : { title: "Aula não encontrada", robots: { index: false, follow: false } };
}

export default async function LessonPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const query = await searchParams;
  const entry = getPublishedLesson(slug);
  if (!entry) notFound();
  let profileId: string | undefined;
  let initialCompleted = false;
  let signedIn = false;
  const accountsEnabled = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

  if (accountsEnabled) {
    try {
      const supabase = await createSupabaseServerClient();
      const { data: auth } = await supabase.auth.getClaims();
      const userId = auth?.claims?.sub;
      if (userId) {
        signedIn = true;
        // Cria um perfil automaticamente no primeiro acesso, para o progresso já ser salvo.
        const profiles = await ensureLearnerProfiles(supabase, userId);
        profileId = profiles.find((profile) => profile.id === query.profile)?.id || profiles[0]?.id;
        if (profileId) {
          const { data: completed } = await supabase.from("lesson_progress").select("id").eq("learner_profile_id", profileId).eq("lesson_id", entry.lesson.id).maybeSingle();
          initialCompleted = Boolean(completed);
        }
      }
    } catch (error) {
      console.error("[lesson] Unable to load the learner session:", error instanceof Error ? error.name : "unknown error");
    }
  }
  // Se o serviço de contas estiver fora do ar, não trava a aula: libera a prática com progresso local.
  const accountsDown = accountsEnabled && !signedIn && !(await accountsServiceUp());
  const seo = lessonSeo(entry);
  const url = absoluteUrl(`/aula/${entry.lesson.slug}`);
  const resource = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: seo.title,
    headline: entry.lesson.title,
    description: seo.description,
    url,
    inLanguage: ["pt-BR", "en"],
    learningResourceType: "Lesson",
    educationalLevel: `CEFR ${entry.level}`,
    teaches: entry.lesson.focus,
    timeRequired: `PT${entry.lesson.duration}M`,
    isAccessibleForFree: true,
    position: entry.index + 1,
    isPartOf: { "@type": "Course", "@id": absoluteUrl(`/curso#${entry.level.toLowerCase()}`), name: `Curso de inglês ${entry.level} grátis` },
    provider: organizationRef,
  };
  return <main className="inner-page lesson-page"><JsonLd data={[resource, breadcrumbs([["Início", "/"], ["Curso de inglês", "/curso"], [`Aulas ${entry.level}`, "/curso"], [entry.lesson.title, `/aula/${entry.lesson.slug}`]])]} /><div className="wrap inner-wrap"><LessonFlow lesson={entry.lesson} index={entry.index} level={entry.level} sequence={entry.sequence} initialCompleted={initialCompleted} profileId={profileId} requireAccount={accountsEnabled && !signedIn && !accountsDown} accountsDown={accountsDown} /></div></main>;
}
