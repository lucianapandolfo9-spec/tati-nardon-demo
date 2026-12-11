// Demo: nada e salvo; o contato sai pelo WhatsApp da propria pessoa. Banco e pagamento na proxima fase.
const PLANOS = { ebook: 'E-book', semanal: 'Acompanhamento semanal', grupo: 'Mentoria em grupo', presencial: 'Presencial' };

const FAZENDO = { escada: 'subindo escada sem pensar', chao: 'brincando no chão e levantando sozinho', viajar: 'viajando e andando o dia todo', compras: 'carregando as próprias compras' };

// shortcut: regra fixa e provisoria, trocar quando a Tati definir o que cada plano inclui
function indicar({ onde, apoio }) {
  if (onde === 'presencial') return 'presencial';
  return { perto: 'semanal', grupo: 'grupo', sozinho: 'ebook' }[apoio];
}

const zap = (texto) => `https://wa.me/5519982007670?text=${encodeURIComponent(texto)}`;
const pedido = ({ nome, empresa, equipe, temas, whatsapp }) => [`Olá, Tati! Quero uma proposta.`, `Nome: ${nome}`, `Empresa: ${empresa}`, `Equipe: ${equipe}`, temas && `Temas: ${temas}`, `Meu WhatsApp: ${whatsapp}`].filter(Boolean).join('\n');

if (typeof module !== 'undefined') module.exports = { indicar, PLANOS, zap, pedido };
else {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelectorAll('video[autoplay]').forEach((v) => { v.autoplay = false; v.pause(); });

  const mexer = document.querySelector('.mexer');
  if (mexer) mexer.addEventListener('input', () => {
    const { idade, quero } = Object.fromEntries(new FormData(mexer));
    document.getElementById('idade-agora').textContent = idade;
    document.getElementById('faltam').textContent = 70 - idade;
    document.getElementById('fazendo').textContent = FAZENDO[quero];
    // o sol nasce conforme os 70 chegam mais perto
    document.getElementById('setenta').style.setProperty('--p', 1 - (idade - 18) / 51);
  });

  document.querySelectorAll('[data-tema]').forEach((b) => b.addEventListener('click', () => {
    const campo = document.getElementById('temas-escolhidos');
    const temas = new Set(campo.value.split(', ').filter(Boolean)).add(b.dataset.tema);
    campo.value = [...temas].join(', ');
    b.textContent = 'Incluído';
  }));

  const resultado = document.getElementById('resultado');
  const mostrar = (html) => { resultado.innerHTML = html; resultado.hidden = false; resultado.scrollIntoView({ block: 'nearest' }); };

  document.querySelectorAll('[data-aviso]').forEach((b) => b.addEventListener('click', () => {
    b.textContent = b.dataset.aviso;
    b.disabled = true;
  }));

  const quiz = document.getElementById('form-quiz');
  if (quiz) {
    const passos = [...quiz.querySelectorAll('.passo')];
    const voltar = document.getElementById('voltar');
    const seguir = document.getElementById('seguir');
    const barra = document.getElementById('andamento');
    let atual = 0;
    // clique ou toque avanca sozinho; pelo teclado (detail 0) continua no botao
    quiz.addEventListener('click', (e) => {
      if (e.target.type === 'radio' && e.detail > 0) setTimeout(() => quiz.requestSubmit(), 220);
    });
    const ver = () => {
      passos.forEach((p, i) => { p.hidden = i !== atual; });
      voltar.hidden = atual === 0;
      barra.hidden = false;
      barra.value = atual + 1;
      seguir.textContent = atual === passos.length - 1 ? 'Ver meu plano' : 'Continuar';
    };
    quiz.noValidate = true;
    voltar.addEventListener('click', () => { atual -= 1; ver(); });
    quiz.addEventListener('submit', (e) => {
      e.preventDefault();
      const invalido = [...passos[atual].querySelectorAll('input')].find((c) => !c.checkValidity());
      if (invalido) { invalido.reportValidity(); return; }
      if (atual < passos.length - 1) { atual += 1; ver(); return; }
      const plano = indicar(Object.fromEntries(new FormData(quiz)));
      document.getElementById(`p-${plano}`).checked = true;
      quiz.hidden = true;
      barra.hidden = true;
      mostrar(`<p>Seu caminho começa por:</p><h3>${PLANOS[plano]}</h3><a class="botao" href="#planos">Ver este plano</a><a class="botao" href="${zap(`Olá, Tati! Fiz o quiz e o plano indicado foi: ${PLANOS[plano]}.`)}">Falar com a Tati</a>`);
    });
    ver();
  }

  const empresa = document.getElementById('form-empresa');
  if (empresa) empresa.addEventListener('submit', (e) => {
    e.preventDefault();
    const url = zap(pedido(Object.fromEntries(new FormData(empresa))));
    empresa.hidden = true;
    mostrar(`<p>Seu pedido está pronto. Se o WhatsApp não abrir, toque abaixo.</p><a class="botao" href="${url}">Enviar no WhatsApp</a>`);
    location.href = url;
  });
}
