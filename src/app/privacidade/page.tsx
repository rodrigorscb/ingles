import type { Metadata } from "next";
import Link from "next/link";
import { contactEmail } from "@/lib/site";

export const metadata: Metadata = { title: { absolute: "Política de Privacidade — Curso de Inglês Gratuito" }, description: "Como o Curso de Inglês Gratuito coleta, usa e protege seus dados: conta, progresso, cookies, anúncios do Google AdSense e seus direitos pela LGPD.", alternates: { canonical: "/privacidade" }, openGraph: { title: "Política de Privacidade — Curso de Inglês Gratuito", description: "Dados, cookies, anúncios e seus direitos pela LGPD.", url: "/privacidade" } };

const updated = "11 de dezembro de 2026";

export default function PrivacyPage() {
  return <main className="inner-page"><div className="wrap inner-wrap legal-page"><div className="inner-heading"><p className="section-kicker">POLÍTICA DE PRIVACIDADE</p><h1>Seus dados,<br/>com cuidado.</h1><p>Esta política explica quais dados o Curso de Inglês Gratuito (cursoinglesgratis.com.br) coleta, para que eles servem e como você pode exercer seus direitos, conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018). Última atualização: {updated}.</p></div>
    <article className="legal-copy">
      <h2>1. Quem é o responsável</h2>
      <p>O controlador dos dados é o Curso de Inglês Gratuito, responsável pelo site cursoinglesgratis.com.br. Para qualquer assunto de privacidade, escreva para <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>

      <h2>2. Dados que coletamos</h2>
      <ul>
        <li><b>Sem cadastro:</b> você pode ler e fazer as aulas, o teste de nível, os simulados e os artigos sem informar nenhum dado pessoal. Nesse caso, o progresso e a pontuação ficam apenas no armazenamento local do seu navegador (localStorage), neste aparelho.</li>
        <li><b>Conta gratuita:</b> nome (ou apelido), e-mail e senha. A senha é armazenada de forma criptografada pelo nosso provedor de autenticação; nós não temos acesso a ela.</li>
        <li><b>Perfis de aprendizagem:</b> até três perfis por conta, com um nome escolhido por você, faixa etária e nível sugerido. Não pedimos sobrenome, documento, foto, endereço ou escola.</li>
        <li><b>Progresso:</b> quais aulas foram concluídas e quando, usado para calcular XP, ofensiva de dias seguidos e conquistas.</li>
        <li><b>Dados técnicos:</b> registros de acesso (como endereço IP, navegador e páginas acessadas) mantidos pela nossa hospedagem para segurança e funcionamento do site.</li>
      </ul>

      <h2>3. Para que usamos</h2>
      <ul>
        <li>Criar e manter sua conta e salvar seu progresso entre dispositivos (execução do serviço que você solicitou).</li>
        <li>Manter o site seguro, prevenir abuso e corrigir falhas (legítimo interesse).</li>
        <li>Exibir anúncios que mantêm o curso gratuito (legítimo interesse e, quando exigido, consentimento).</li>
        <li>Responder mensagens enviadas para o nosso e-mail.</li>
      </ul>
      <p>Não vendemos dados pessoais e não usamos o conteúdo dos seus exercícios para publicidade.</p>

      <h2>4. Cookies e armazenamento local</h2>
      <p>Usamos cookies essenciais para manter você conectado à sua conta e armazenamento local para guardar o progresso sem cadastro. Esses recursos são necessários para o funcionamento do site.</p>
      <p>Também podem ser usados cookies de terceiros para publicidade, descritos abaixo. Você pode bloquear ou apagar cookies nas configurações do navegador; algumas funções, como permanecer conectado, podem deixar de funcionar.</p>

      <h2>5. Anúncios do Google AdSense</h2>
      <p>Este site exibe anúncios fornecidos pelo Google AdSense. O Google e seus parceiros usam cookies para veicular anúncios com base nas suas visitas a este e a outros sites. O uso do cookie de publicidade permite ao Google e aos parceiros exibir anúncios com base nessas visitas.</p>
      <ul>
        <li>Você pode desativar a publicidade personalizada nas <a href="https://adssettings.google.com" target="_blank" rel="noopener">Configurações de anúncios do Google</a>.</li>
        <li>Para entender como o Google usa dados de sites parceiros, veja <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">Como o Google usa informações de sites ou apps que utilizam os serviços</a>.</li>
        <li>Também é possível desativar cookies de terceiros de várias empresas em <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener">aboutads.info</a>.</li>
      </ul>

      <h2>6. Com quem compartilhamos</h2>
      <p>Somente com fornecedores necessários para operar o site, que tratam os dados conforme nossas instruções: <b>Vercel</b> (hospedagem), <b>Supabase</b> (banco de dados e autenticação) e <b>Google</b> (anúncios). Alguns desses fornecedores podem armazenar dados fora do Brasil, com salvaguardas previstas na LGPD. Também podemos compartilhar dados se houver obrigação legal ou ordem judicial.</p>

      <h2>7. Crianças e adolescentes</h2>
      <p>A conta deve ser criada por um adulto, que se declara responsável por ela e pelos perfis de aprendizagem. Os perfis de menores não têm e-mail próprio nem login separado. Pedimos que não sejam informados dados que identifiquem a criança além de um nome ou apelido.</p>

      <h2>8. Por quanto tempo guardamos</h2>
      <p>Os dados da conta e o progresso ficam guardados enquanto a conta existir. Ao pedir a exclusão, apagamos a conta, os perfis e o progresso em até 30 dias, exceto registros que a lei exija manter. Os registros técnicos da hospedagem são mantidos pelo prazo necessário à segurança e às obrigações legais.</p>

      <h2>9. Seus direitos</h2>
      <p>Pela LGPD, você pode pedir: confirmação de que tratamos seus dados, acesso, correção, anonimização ou exclusão, portabilidade, informação sobre compartilhamentos e revogação de consentimento. Envie o pedido para <a href={`mailto:${contactEmail}?subject=${encodeURIComponent("Privacidade — meus dados")}`}>{contactEmail}</a> a partir do e-mail da conta. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).</p>

      <h2>10. Segurança</h2>
      <p>Usamos conexão criptografada (HTTPS), senhas armazenadas com criptografia pelo provedor de autenticação e regras de acesso no banco de dados para que cada conta veja apenas os próprios perfis e progresso.</p>

      <h2>11. Mudanças nesta política</h2>
      <p>Podemos atualizar esta política quando o site mudar. A data no topo indica a versão em vigor. Mudanças relevantes serão destacadas no site. Veja também os <Link href="/termos">Termos de uso</Link>.</p>
    </article></div></main>;
}
