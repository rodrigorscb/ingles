import type { Metadata } from "next";
import Link from "next/link";
import { lessonsByLevel, publishedLessons } from "@/lib/published-lessons";
import { simulations } from "@/lib/simulations";
import { articles } from "@/lib/articles";

export const metadata: Metadata = { title: { absolute: "Sobre o Curso de Inglês Gratuito: quem somos e como ensinamos" }, description: "Conheça o Curso de Inglês Gratuito: aulas online do A1 ao C2 com áudio e exercícios, teste de nível, simulados de exames e guias. Veja como o conteúdo é feito e revisado.", alternates: { canonical: "/sobre" }, openGraph: { title: "Sobre o Curso de Inglês Gratuito", description: "Quem somos, como o curso é organizado e como o conteúdo é produzido e revisado.", url: "/sobre" } };

export default function AboutPage() {
  const levels = Object.entries(lessonsByLevel).map(([code, lessons]) => ({ code, count: lessons.length }));
  return <main className="inner-page"><div className="wrap inner-wrap"><div className="inner-heading"><p className="section-kicker">SOBRE O PROJETO</p><h1>Inglês como<br/>porta aberta.</h1><p>O Curso de Inglês Gratuito é um curso online e gratuito, feito em português para quem aprende inglês no Brasil. Do primeiro “hello” ao nível avançado, você estuda com aulas curtas, áudio, explicações claras e exercícios com correção imediata.</p></div>
    <div className="about-body">
      <h2>O que você encontra aqui</h2>
      <ul>
        <li><b>{publishedLessons.length} aulas do A1 ao C2</b>, organizadas em módulos pelo Quadro Europeu Comum de Referência (CEFR): {levels.map((level) => `${level.code} (${level.count})`).join(", ")}.</li>
        <li><b>Exercícios variados em cada aula</b>: múltipla escolha, compreensão auditiva, completar lacunas, montar frases, praticar a pronúncia em voz alta e escrever respostas curtas.</li>
        <li><b>Teste de nível gratuito</b> com 24 perguntas, para sugerir por onde começar.</li>
        <li><b>{simulations.length} simulados autorais</b> no formato do ENEM, dos exames Cambridge (A2 Key a C2 Proficiency), IELTS, TOEFL ITP e TOEIC, com correção comentada questão por questão.</li>
        <li><b>{articles.length} guias e artigos</b> sobre gramática, vocabulário, pronúncia, certificações e rotina de estudos.</li>
      </ul>

      <h2>Como as aulas funcionam</h2>
      <p>Cada aula tem um objetivo claro, frases para ouvir e repetir com tradução, uma explicação gramatical em português com exemplos e uma sequência de atividades. Você pode estudar sem cadastro; com uma conta gratuita, o progresso, a pontuação de XP, a ofensiva de dias seguidos e as conquistas ficam salvos em qualquer dispositivo — e uma conta pode ter até três perfis, para estudar em família.</p>
      <p>A trilha foi pensada para sessões de 5 a 15 minutos. A ideia é que estudar um pouco todos os dias funcione melhor do que maratonas esporádicas: revisões aparecem ao longo dos módulos e cada nível termina com aulas de integração.</p>

      <h2>Como o conteúdo é produzido e revisado</h2>
      <p>As aulas, os artigos e os simulados são escritos pela nossa equipe editorial a partir de descritores do CEFR e de materiais públicos de referência dos exames. Todas as questões dos simulados são autorais: seguem o formato das provas oficiais, mas não reproduzem itens protegidos. Quando citamos regras de exames, como validade, duração ou pontuação, indicamos a fonte oficial para você confirmar.</p>
      <p>Revisamos os textos periodicamente para corrigir erros, atualizar informações de exames e melhorar explicações a partir das dúvidas de quem estuda. Encontrou algo que pode melhorar? <Link className="text-link" href="/contato">Fale com a gente</Link>.</p>

      <h2>Nossos princípios</h2>
      <ul>
        <li><b>Gratuito de verdade:</b> todo o conteúdo educacional é aberto. O site se mantém com anúncios, sem cobrar de quem estuda.</li>
        <li><b>Transparência:</b> o teste de nível e os simulados são orientativos e não substituem certificações oficiais.</li>
        <li><b>Poucos dados:</b> pedimos só nome, e-mail e senha para a conta, e nenhum dado de crianças nos perfis.</li>
        <li><b>Acessibilidade:</b> páginas leves, que funcionam no celular, com alternativas quando um recurso do navegador (como áudio ou microfone) não está disponível.</li>
      </ul>

      <div className="editorial-note">O Curso de Inglês Gratuito não é afiliado ao Inep, à Cambridge University Press &amp; Assessment, ao British Council, à IDP ou à ETS. Nomes de exames são usados apenas para identificar o formato praticado.</div>
      <p><Link className="text-link" href="/curso">Ver todas as aulas <b>↗</b></Link> · <Link className="text-link" href="/diagnostico">Fazer o teste de nível <b>↗</b></Link></p>
    </div></div></main>;
}
