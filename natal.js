/* Skin de Natal — mesma arte e mesma lógica de janela do site dos hotéis (Hotel Pro).
 *
 * Fica no ar de 1º a 26 de dezembro (horário de Brasília). Fora disso não
 * muda nada na página e nenhuma imagem da skin é baixada.
 *   ?natal=1  força a skin (prévia em qualquer data)
 *   ?natal=0  desliga a skin
 * Para aposentar: remover este script, natal.css e images/natal/.
 */
(function () {
  var q = new URLSearchParams(location.search).get('natal');
  var parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo', month: 'numeric', day: 'numeric'
  }).formatToParts(new Date());
  var month = 0, day = 0;
  parts.forEach(function (p) {
    if (p.type === 'month') month = +p.value;
    if (p.type === 'day') day = +p.value;
  });
  var on = q === '1' || (q !== '0' && month === 12 && day <= 26);
  if (!on) return;

  var root = document.documentElement;
  root.setAttribute('data-skin', 'christmas');

  var WHATSAPP = 'https://wa.me/5551981153583?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20atendimento.';

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html) n.innerHTML = html;
    return n;
  }
  function deco(cls) {
    var n = el('div', 'sk ' + cls);
    n.setAttribute('aria-hidden', 'true');
    return n;
  }

  function build() {
    // Capa: festão no topo, cantos e o letreiro "Boas Festas".
    var hero = document.getElementById('hero');
    if (hero) {
      hero.insertBefore(deco('sk-corner sk-corner-end'), hero.firstChild);
      hero.insertBefore(deco('sk-corner'), hero.firstChild);
      hero.insertBefore(deco('sk-top'), hero.firstChild);
      var text = hero.querySelector('.hero-text');
      if (text) {
        var greet = el('img', 'sk-sign');
        greet.src = 'images/natal/boas-festas.webp';
        greet.alt = 'Boas Festas';
        greet.width = 1000;
        greet.height = 200;
        text.insertBefore(greet, text.firstChild);
      }
    }

    // Seção da época, logo depois da capa.
    var section = el('section', 'season season-christmas',
      '<div class="season-art">' +
        '<img class="arrangement" src="images/natal/arrangement.webp" alt="" width="1100" height="569" loading="lazy">' +
        '<img class="sign" src="images/natal/sign.webp" alt="Feliz Natal" width="1000" height="219" loading="lazy">' +
      '</div>' +
      '<div class="season-body"><div class="container">' +
        '<h2 id="season-title">Um Natal de paz para você e sua família</h2>' +
        '<p class="season-intro">Obrigada pela confiança ao longo deste ano. Que as festas tragam união, ' +
        'afeto e tranquilidade — e que o novo ano chegue com boas conquistas.</p>' +
        '<div class="season-dates">' +
          '<article class="season-card">' +
            '<h3>Recesso forense</h3>' +
            '<p class="season-when">20 de dezembro a 20 de janeiro</p>' +
            '<p class="season-rule">Os prazos processuais ficam suspensos nesse período.</p>' +
            '<p class="season-note">Art. 220 do CPC. Audiências e sessões de julgamento também não ocorrem; ' +
            'medidas urgentes seguem pelo plantão judiciário.</p>' +
          '</article>' +
          '<article class="season-card season-card-strong">' +
            '<h3>Precisa de orientação?</h3>' +
            '<p class="season-when">Atendimento online e presencial</p>' +
            '<p class="season-rule">Fale com o escritório pelo WhatsApp e agende sua consulta.</p>' +
            '<a class="btn season-btn" target="_blank" rel="noopener" href="' + WHATSAPP + '">Agendar consulta</a>' +
          '</article>' +
        '</div>' +
        '<p class="season-signature">Francielle Blaskievicz Ferreira</p>' +
      '</div></div>');
    section.id = 'natal';
    section.setAttribute('aria-labelledby', 'season-title');
    if (hero && hero.parentNode) hero.parentNode.insertBefore(section, hero.nextSibling);

    // Laterais nas telas largas, ao longo das seções de conteúdo.
    ['areas', 'sobre', 'contato'].forEach(function (id) {
      var s = document.getElementById(id);
      if (!s) return;
      s.classList.add('sk-host');
      s.insertBefore(deco('sk-side sk-side-end'), s.firstChild);
      s.insertBefore(deco('sk-side'), s.firstChild);
    });

    // Festão de fechamento no contato.
    var contato = document.getElementById('contato');
    if (contato) contato.insertBefore(deco('sk-closing'), contato.firstChild);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
