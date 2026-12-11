import type { Metadata } from "next";
import Link from "next/link";
import { contactEmail } from "@/lib/site";

export const metadata: Metadata = { title: { absolute: "Termos de Uso — Curso de Inglês Gratuito" }, description: "Regras de uso do Curso de Inglês Gratuito: acesso gratuito, contas e perfis, natureza do conteúdo, simulados, anúncios, propriedade intelectual e contato.", alternates: { canonical: "/termos" }, openGraph: { title: "Termos de Uso — Curso de Inglês Gratuito", description: "Regras de uso do site, contas, conteúdo e anúncios.", url: "/termos" } };

export default function TermsPage() {
  return <main className="inner-page"><div className="wrap inner-wrap legal-page"><div className="inner-heading"><p className="section-kicker">TERMOS DE USO</p><h1>Regras claras<br/>para estudar.</h1><p>Ao usar o Curso de Inglês Gratuito (cursoinglesgratis.com.br), você concorda com estes termos. Última atualização: 11 de dezembro de 2026.</p></div>
    <article className="legal-copy">
      <h2>1. O serviço</h2>
      <p>Oferecemos gratuitamente aulas de inglês do A1 ao C2, exercícios, teste de nível, simulados de exames e artigos. O site é mantido por anúncios e pode ser usado sem cadastro. A conta gratuita serve para salvar progresso, XP, ofensiva e conquistas em qualquer dispositivo.</p>

      <h2>2. Natureza do conteúdo</h2>
      <p>O conteúdo tem finalidade educativa. O teste de nível e os simulados são orientativos: não são provas oficiais, não emitem certificado e não garantem resultado em exames. Os simulados são autorais e não têm vínculo com Inep, Cambridge University Press &amp; Assessment, British Council, IDP ou ETS. Regras de exames podem mudar — confirme sempre nas fontes oficiais.</p>

      <h2>3. Conta e perfis</h2>
      <ul>
        <li>A conta deve ser criada por uma pessoa maior de 18 anos, responsável pela conta e pelos até três perfis de aprendizagem vinculados a ela.</li>
        <li>Você é responsável por manter sua senha em segurança e por informar dados verdadeiros no cadastro.</li>
        <li>Você pode pedir a exclusão da conta a qualquer momento pelo e-mail <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</li>
        <li>Podemos suspender contas usadas para abuso, fraude, automação indevida ou violação destes termos.</li>
      </ul>

      <h2>4. Uso permitido</h2>
      <p>Você pode usar o material para estudo pessoal e compartilhar links das páginas. Professores podem indicar e projetar as aulas em sala. Não é permitido copiar o conteúdo em massa, republicá-lo em outro site, vendê-lo ou usar robôs que sobrecarreguem o serviço.</p>

      <h2>5. Propriedade intelectual</h2>
      <p>Textos, exercícios, questões, ilustrações e a marca Curso de Inglês Gratuito pertencem ao site, salvo indicação diferente. Marcas de exames e de terceiros pertencem aos seus titulares e são citadas apenas para identificação.</p>

      <h2>6. Anúncios e links externos</h2>
      <p>O site exibe anúncios de terceiros, como o Google AdSense, e links para outros sites. Não controlamos o conteúdo desses anúncios e sites, que seguem as políticas de seus responsáveis. Saiba mais na <Link href="/privacidade">Política de Privacidade</Link>.</p>

      <h2>7. Disponibilidade</h2>
      <p>Trabalhamos para manter o site no ar e correto, mas ele pode passar por manutenção, mudanças ou interrupções. Quando o serviço de contas estiver indisponível, as aulas continuam acessíveis com progresso salvo no próprio aparelho.</p>

      <h2>8. Limitação de responsabilidade</h2>
      <p>O conteúdo é oferecido como está, de forma gratuita. Não nos responsabilizamos por decisões tomadas apenas com base no teste de nível ou nos simulados, nem por perdas decorrentes de indisponibilidade temporária do site.</p>

      <h2>9. Alterações e contato</h2>
      <p>Podemos atualizar estes termos; a data no topo indica a versão em vigor. Dúvidas: <a href={`mailto:${contactEmail}`}>{contactEmail}</a> ou a página de <Link href="/contato">contato</Link>. Estes termos seguem a legislação brasileira.</p>
    </article></div></main>;
}
