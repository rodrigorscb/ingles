// Leva a tela até o topo de um bloco que acabou de trocar de etapa (iniciar prova,
// ver resultado, refazer). Sem isso o navegador tenta manter fixo o conteúdo que
// estava abaixo do bloco e o aluno "cai" no fim da página.
export function scrollToPanel(element: HTMLElement | null, { onlyIfNeeded = false } = {}) {
  if (!element) return;
  const header = document.querySelector<HTMLElement>(".site-header");
  const offset = (header?.getBoundingClientRect().height ?? 0) + 12;
  const rect = element.getBoundingClientRect();
  if (onlyIfNeeded && rect.top >= offset && rect.top < window.innerHeight * 0.6) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: Math.max(0, rect.top + window.scrollY - offset), behavior: reduceMotion ? "auto" : "smooth" });
  // Leitores de tela passam a ler o novo conteúdo, sem rolar de novo.
  if (!element.hasAttribute("tabindex")) element.setAttribute("tabindex", "-1");
  element.focus({ preventScroll: true });
}
