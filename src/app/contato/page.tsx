import type { Metadata } from "next";
import Link from "next/link";
import { contactEmail } from "@/lib/site";

export const metadata: Metadata = { title: { absolute: "Contato — Curso de Inglês Gratuito" }, description: "Fale com a equipe do Curso de Inglês Gratuito: dúvidas sobre as aulas, correções de conteúdo, privacidade, parcerias e sugestões.", alternates: { canonical: "/contato" }, openGraph: { title: "Contato — Curso de Inglês Gratuito", description: "Dúvidas, correções, privacidade e parcerias.", url: "/contato" } };

const topics = [
  { title: "Dúvidas sobre as aulas", text: "Não entendeu uma explicação ou um exercício? Diga o nome da aula e o que gerou a dúvida — isso também nos ajuda a melhorar o texto para todo mundo." },
  { title: "Correções de conteúdo", text: "Encontrou um erro de inglês, de tradução, de gabarito ou uma informação de exame desatualizada? Envie o endereço da página e a correção sugerida." },
  { title: "Conta e privacidade", text: "Pedidos de acesso, correção ou exclusão dos seus dados e de perfis da sua conta. Envie a mensagem a partir do e-mail cadastrado." },
  { title: "Parcerias e imprensa", text: "Escolas, professores, bibliotecas e projetos educativos que queiram indicar o curso ou propor ações em conjunto." },
];

export default function ContactPage() {
  const mail = (subject: string) => `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`;
  return <main className="inner-page"><div className="wrap inner-wrap"><div className="inner-heading"><p className="section-kicker">FALE COM A GENTE</p><h1>Contato.</h1><p>Somos uma equipe pequena e lemos todas as mensagens. Respondemos em até 5 dias úteis.</p></div>
    <div className="about-body">
      <h2>E-mail</h2>
      <p><a className="text-link" href={mail("Contato pelo site")}>{contactEmail}</a></p>
      <h2>Sobre o que você pode escrever</h2>
      <div className="contact-topics">{topics.map((topic) => <article key={topic.title}><h3>{topic.title}</h3><p>{topic.text}</p><a className="text-link" href={mail(topic.title)}>Escrever sobre isso <b>↗</b></a></article>)}</div>
      <h2>Antes de escrever</h2>
      <p>Muitas respostas já estão nas <Link className="text-link" href="/faq">perguntas frequentes</Link>. Para saber como tratamos seus dados, veja a <Link className="text-link" href="/privacidade">política de privacidade</Link>.</p>
      <div className="editorial-note">Não fazemos aulas particulares nem emitimos certificados. O teste de nível e os simulados são orientativos.</div>
    </div></div></main>;
}
