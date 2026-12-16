/**
 * EDUCA+ DIGITAL — RENDERIZADOR VISUAL DAS TELAS EM HTML / SVG
 * Constrói visualizações vetoriais e tipográficas fiéis das telas do app
 * dentro de containers .app-mock-slot[data-screen="..."].
 */
(function () {
  "use strict";

  const ICONS = {
    signal: `<svg width="14" height="10" viewBox="0 0 14 10" fill="currentColor" aria-hidden="true"><rect x="0" y="7" width="2.2" height="3" rx="0.6"/><rect x="3.8" y="5" width="2.2" height="5" rx="0.6"/><rect x="7.6" y="2.5" width="2.2" height="7.5" rx="0.6"/><rect x="11.4" y="0" width="2.2" height="10" rx="0.6" opacity="0.45"/></svg>`,
    wifi: `<svg width="13" height="10" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M1.5 4.2a10 10 0 0 1 13 0"/><path d="M4.2 7.1a6.2 6.2 0 0 1 7.6 0"/><circle cx="8" cy="10.2" r="1.2" fill="currentColor" stroke="none"/></svg>`,
    battery: `<svg width="20" height="10" viewBox="0 0 22 11" fill="none" aria-hidden="true"><rect x="0.8" y="1" width="17.5" height="9" rx="2.2" stroke="currentColor" stroke-width="1.3"/><rect x="2.5" y="2.7" width="12.5" height="5.6" rx="1" fill="currentColor"/><path d="M19.6 3.7v3.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    bank: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9.5L12 4l9 5.5H3z"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 19.5h18"/></svg>`,
    whatsapp: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.7-1.2A9 9 0 1 0 12 3z" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"/><path d="M9.3 8.8c.2-.4.4-.4.6-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.4.5c-.1.1-.1.3 0 .5.4.7 1 1.3 1.7 1.7.2.1.4.1.5 0l.5-.4c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.2.6-.5.7-.6.3-1.4.3-2.5-.1-1.6-.6-3.1-2.1-3.7-3.7-.4-1.1-.4-1.9-.1-2.5z" fill="#ffffff"/></svg>`,
    camera: `<svg width="25" height="25" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6H8l1.2-1.8A1.5 1.5 0 0 1 10.5 3.5h3a1.5 1.5 0 0 1 1.3.7L16 6h1.5A2.5 2.5 0 0 1 20 8.5v9A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5v-9z" fill="#cbd5e1" stroke="#64748b" stroke-width="1.4"/><circle cx="12" cy="13" r="3.6" fill="#2563eb" stroke="#1e293b" stroke-width="1.4"/></svg>`,
    photos: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 12V4a4 4 0 0 1 4 4v4h-4z" fill="#f59e0b"/><path d="M12 12h8a4 4 0 0 1-4 4h-4v-4z" fill="#3b82f6"/><path d="M12 12v8a4 4 0 0 1-4-4v-4h4z" fill="#10b981"/><path d="M12 12H4a4 4 0 0 1 4-4h4v4z" fill="#ef4444"/></svg>`,
    gmail: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.5 7.5V17a1.5 1.5 0 0 0 1.5 1.5h2v-6.8l5 3.8 5-3.8v6.8h2A1.5 1.5 0 0 0 20.5 17V7.5L12 13.8 3.5 7.5z" fill="#ea4335"/><path d="M3.5 7.5V17a1.5 1.5 0 0 0 1.5 1.5h2v-6.8l-3.5-4.2z" fill="#4285f4"/><path d="M20.5 7.5V17a1.5 1.5 0 0 1-1.5 1.5h-2v-6.8l3.5-4.2z" fill="#34a853"/><path d="M17 11.7l3.5-4.2a1.5 1.5 0 0 0-2.4-1.2L12 10.9 5.9 6.3A1.5 1.5 0 0 0 3.5 7.5l3.5 4.2 5 3.8 5-3.8z" fill="#fbbc04" opacity="0.25"/></svg>`,
    maps: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.5a6.5 6.5 0 0 0-6.5 6.5c0 4.9 6.5 12.5 6.5 12.5S18.5 13.9 18.5 9A6.5 6.5 0 0 0 12 2.5z" fill="#34a853"/><path d="M12 2.5a6.5 6.5 0 0 0-5.8 3.6l5.8 4.4V2.5z" fill="#ea4335"/><path d="M12 2.5v8l5.8-4.4A6.5 6.5 0 0 0 12 2.5z" fill="#4285f4"/><circle cx="12" cy="9" r="2.6" fill="#ffffff"/></svg>`,
    youtube: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="#ffffff"/><path d="M10 9l6 3-6 3V9z" fill="#ff0000"/></svg>`,
    govbr: `<span style="font-family:Lexend,sans-serif;font-size:10px;font-weight:800;letter-spacing:-0.03em;"><span style="color:#1351b4">gov</span><span style="color:#168821">.</span><span style="color:#d97706">br</span></span>`,
    playstore: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.5 3.5l10.2 8.5L4.5 20.5V3.5z" fill="#0ea5e9"/><path d="M4.5 3.5l10.2 8.5 3.1-2.6L6.4 3.1c-.8-.4-1.9.1-1.9.4z" fill="#22c55e"/><path d="M4.5 20.5l10.2-8.5 3.1 2.6-11.4 6.3c-.8.4-1.9-.1-1.9-.4z" fill="#ef4444"/><path d="M14.7 12l3.1-2.6 2.2 1.2c.9.5.9 2.3 0 2.8l-2.2 1.2L14.7 12z" fill="#f59e0b"/></svg>`,
    settings: `<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="#475569" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.2a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.2a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.2a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.2a1.6 1.6 0 0 0-1.4 1z"/></svg>`,
    calendar: `<div style="width:30px;height:30px;border-radius:7px;overflow:hidden;border:1px solid #cbd5e1;display:flex;flex-direction:column;background:#fff;"><span style="height:8px;background:#2563eb;display:block;"></span><span style="flex:1;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;color:#1e40af;">31</span></div>`,
    chrome: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="#fbbc04"/><path d="M12 2.5a9.5 9.5 0 0 1 8.4 5H12V2.5z" fill="#ea4335"/><path d="M3.8 7.2A9.5 9.5 0 0 0 10 21.3l3.6-6.2-5.4-7.9H3.8z" fill="#34a853"/><circle cx="12" cy="12" r="4.3" fill="#ffffff"/><circle cx="12" cy="12" r="3.1" fill="#1a73e8"/></svg>`,
    phone: `<svg width="24" height="24" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1l-2.2 1.9z"/></svg>`,
    messages: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v9A2.5 2.5 0 0 1 17.5 17H9l-4.5 3.5V17A2.5 2.5 0 0 1 4 14.5v-9z" fill="#ffffff"/><path d="M8 8.5h8M8 12h5" stroke="#2667f5" stroke-width="2" stroke-linecap="round"/></svg>`,
    googleG: `<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.5a4.7 4.7 0 0 1-2 3.1v2.6h3.2c1.9-1.7 3.1-4.3 3.1-7.5z" fill="#4285f4"/><path d="M12 22c2.7 0 5-.9 6.7-2.4l-3.2-2.6c-.9.6-2.1 1-3.5 1-2.7 0-5-1.8-5.8-4.3H2.9v2.7A10 10 0 0 0 12 22z" fill="#34a853"/><path d="M6.2 13.7a6 6 0 0 1 0-3.4V7.6H2.9a10 10 0 0 0 0 8.8l3.3-2.7z" fill="#fbbc04"/><path d="M12 6c1.5 0 2.8.5 3.9 1.5l2.9-2.9A10 10 0 0 0 2.9 7.6l3.3 2.7C7 7.8 9.3 6 12 6z" fill="#ea4335"/></svg>`,
    shieldPurple: `<svg width="20" height="20" viewBox="0 0 24 24" fill="#6d28d9" aria-hidden="true"><path d="M12 2.5L4.5 5.8v5.7c0 4.9 3.2 9.4 7.5 10.6 4.3-1.2 7.5-5.7 7.5-10.6V5.8L12 2.5z"/><path d="M9.7 12.3l1.7 1.7 3.3-3.5" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    pixTeal: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7.2 7.2a2.6 2.6 0 0 1 3.7 0l1.1 1.1 1.1-1.1a2.6 2.6 0 0 1 3.7 0l2.1 2.1a1.5 1.5 0 0 1 0 2.1l-1.5 1.5 1.5 1.5a1.5 1.5 0 0 1 0 2.1l-2.1 2.1a2.6 2.6 0 0 1-3.7 0L12 15.7l-1.1 1.1a2.6 2.6 0 0 1-3.7 0l-2.1-2.1a1.5 1.5 0 0 1 0-2.1l1.5-1.5-1.5-1.5a1.5 1.5 0 0 1 0-2.1l2.1-2.1z" fill="#14b8a6"/></svg>`,
    arrowLeft: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>`
  };

  function statusBar(time, light) {
    return `
      <div class="app-statusbar${light ? " app-statusbar--light" : ""}">
        <span>${time}</span>
        <span class="app-statusbar__camera" aria-hidden="true"></span>
        <span class="app-statusbar__icons">${ICONS.signal}${ICONS.wifi}${ICONS.battery}<span>84%</span></span>
      </div>
    `;
  }

  function wrapPhone(innerHtml, opts) {
    const o = opts || {};
    return `
      <div class="app-mock-frame">
        <div class="app-mock-canvas">
          <div class="app-phone">
            <div class="app-phone__screen${o.dark ? " app-phone__screen--dark" : ""}">
              ${statusBar(o.time || "08:49", !!o.dark)}
              ${innerHtml}
              <span class="app-homebar${o.dark ? " app-homebar--light" : ""}" aria-hidden="true"></span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function tile(label, iconHtml, boxMod, opts) {
    const o = opts || {};
    const smBox = o.small ? " app-tile__box--sm" : "";
    const smLbl = o.small ? " app-tile__label--sm" : "";
    const badge = o.badge ? `<span class="app-tile__badge" aria-hidden="true"></span>` : "";
    return `
      <div class="app-tile">
        ${badge}
        <div class="app-tile__box ${boxMod || ""}${smBox}">${iconHtml}</div>
        <span class="app-tile__label${smLbl}">${label}</span>
      </div>
    `;
  }

  function buildHomeApps(small) {
    const o = { small: !!small };
    return [
      tile("Banco", ICONS.bank, "app-tile__box--blue", o),
      tile("WhatsApp", ICONS.whatsapp, "app-tile__box--green", { small: !!small, badge: !small }),
      tile("Câmera", ICONS.camera, "app-tile__box--soft", o),
      tile("Fotos", ICONS.photos, "", o),
      tile("Gmail", ICONS.gmail, "", o),
      tile("Maps", ICONS.maps, "", o),
      tile("YouTube", ICONS.youtube, "app-tile__box--red", o),
      tile("GOV.BR", ICONS.govbr, "", o),
      tile("Play Store", ICONS.playstore, "", o),
      tile("Ajustes", ICONS.settings, "app-tile__box--soft", o),
      tile("Agenda", ICONS.calendar, "", o),
      tile("Chrome", ICONS.chrome, "", o)
    ];
  }

  /* --------------------------------------------------------------------------
   * TELA 1: CAPA WEB + CELULAR (SLIDE 2)
   * -------------------------------------------------------------------------- */
  function buildCapaWeb() {
    const tiles = buildHomeApps(true);
    const firstTile = `<div class="app-web__spotlight-card">${tiles[0]}</div>`;
    const restTiles = tiles.slice(1).join("");

    return `
      <div class="app-mock-frame app-mock-frame--web">
        <div class="app-mock-canvas">
          <div class="app-web">
            <div class="app-web__topbar">
              <img class="app-web__logo" src="assets/logo/logo-educa-digital.svg" alt="Logo Educa+ Digital" decoding="async" />
              <div class="app-web__actions">
                <span class="app-web__pill app-web__pill--icon" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="5" r="2"/><path d="M5 9h14M12 9v6l-3 5M12 15l3 5"/></svg>
                </span>
                <span class="app-web__pill">? Como usar</span>
                <span class="app-web__pill app-web__pill--blue">Pré-teste gratuito</span>
              </div>
            </div>

            <div class="app-web__hero">
              <div class="app-web__copy">
                <div class="app-web__title">
                  Aprenda no seu ritmo.
                  <span class="app-web__title-grad">Pratique com segurança.</span>
                </div>
                <div class="app-web__sub">
                  Treine Pix, mensagens e serviços com segurança, sem dinheiro real nem dados pessoais.
                </div>
                <div class="app-web__cta">
                  <span>Começar meu treino</span>
                  <span class="app-web__cta-arrow">→</span>
                </div>
              </div>

              <div class="app-web__phone-wrap">
                <div class="app-web__mini-phone">
                  <div class="app-web__mini-screen">
                    ${statusBar("08:45", false)}
                    <div class="app-web__mini-dim" aria-hidden="true"></div>
                    <div class="app-web__spotlight-tooltip">Faça o pré-teste</div>
                    <div class="app-web__mini-content">
                      <div class="app-web__mini-date">quinta-feira, 3 de dezembro</div>
                      <div class="app-web__mini-weather">31° · Ensolarado</div>
                      <div class="app-web__mini-grid">
                        ${firstTile}
                        ${restTiles}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * TELA 2: CELULAR SIMULADO / HOME MODO LIVRE (SLIDE 8)
   * -------------------------------------------------------------------------- */
  function buildHomeLivre() {
    return wrapPhone(`
      <div class="app-home-bg">
        <div class="app-home-header">
          <div>
            <div class="app-home-date">quinta-feira, 3 de dezembro</div>
            <div class="app-home-weather">31° · Ensolarado</div>
          </div>
          <div class="app-home-exit-btn">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            <span>Sair do<br/>Modo Livre</span>
          </div>
        </div>

        <div class="app-icon-grid">
          ${buildHomeApps(false).join("")}
        </div>

        <div class="app-home-dock">
          <div class="app-tile"><div class="app-tile__box app-tile__box--dock-green">${ICONS.phone}</div></div>
          <div class="app-tile"><div class="app-tile__box app-tile__box--dock-blue">${ICONS.messages}</div></div>
          <div class="app-tile"><div class="app-tile__box">${ICONS.chrome}</div></div>
          <div class="app-tile"><div class="app-tile__box app-tile__box--soft">${ICONS.camera}</div></div>
        </div>

        <div class="app-search-bar">
          <div class="app-search-bar__left">${ICONS.googleG}<span>Pesquisar</span></div>
          <div class="app-search-bar__right">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/></svg>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M4 8V6a2 2 0 0 1 2-2h2M20 8V6a2 2 0 0 0-2-2h-2M4 16v2a2 2 0 0 0 2 2h2M20 16v2a2 2 0 0 1-2 2h-2"/></svg>
          </div>
        </div>
      </div>
    `, { time: "08:49" });
  }

  /* --------------------------------------------------------------------------
   * TELAS 3 & 4: TRILHAS GUIADAS (SEGURANÇA & PIX — SLIDE 9)
   * -------------------------------------------------------------------------- */
  function buildTrilha(cfg) {
    const items = cfg.itens.map((txt, i) => `
      <div class="app-trilha__item">
        <span class="app-trilha__num app-trilha__num--${cfg.theme}">${i + 1}</span>
        <span class="app-trilha__item-text">${txt}</span>
        <span class="app-trilha__chevron app-trilha__chevron--${cfg.theme}">›</span>
      </div>
    `).join("");

    return wrapPhone(`
      <div class="app-trilha">
        <div class="app-trilha__header app-trilha__header--${cfg.theme}">
          <span class="app-trilha__back">${ICONS.arrowLeft}</span>
          <span class="app-trilha__icon">${cfg.icon}</span>
          <span class="app-trilha__title app-trilha__title--${cfg.theme}">${cfg.titulo}</span>
        </div>
        <div class="app-trilha__body">
          <div class="app-trilha__banner app-trilha__banner--${cfg.theme}">
            <div class="app-trilha__banner-title">${cfg.bannerTitulo}</div>
            <div class="app-trilha__banner-sub">${cfg.bannerSub}</div>
          </div>
          <div>
            <div class="app-trilha__progress-meta">
              <span>0/${cfg.itens.length}</span>
              <span>0%</span>
            </div>
            <div class="app-trilha__progress-track"></div>
          </div>
          <div class="app-trilha__list">${items}</div>
        </div>
      </div>
    `, { time: cfg.time });
  }

  function buildTrilhaSeguranca() {
    return buildTrilha({
      time: "08:50",
      theme: "purple",
      icon: ICONS.shieldPurple,
      titulo: "Segurança",
      bannerTitulo: "Aprenda a reconhecer golpes",
      bannerSub: "Veja a orientação e depois pratique. Faça uma etapa de cada vez.",
      itens: [
        "Golpe do falso filho",
        "Link falso do banco",
        "Código por SMS",
        "Falsa central bancária"
      ]
    });
  }

  function buildTrilhaPix() {
    return buildTrilha({
      time: "08:49",
      theme: "teal",
      icon: ICONS.pixTeal,
      titulo: "PIX",
      bannerTitulo: "Aprenda como fazer um Pix com segurança",
      bannerSub: "Siga os passos e pratique no seu ritmo.",
      itens: [
        "Encontrar o Pix no banco",
        "Entender as chaves Pix",
        "Reconhecer pedido suspeito"
      ]
    });
  }

  /* --------------------------------------------------------------------------
   * TELA 5: MODO LIVRE — HISTÓRIA (SLIDE 10 ESQ.)
   * -------------------------------------------------------------------------- */
  function buildModoLivreHistoria() {
    return wrapPhone(`
      <div class="app-story">
        <div class="app-story__topbar">
          <span class="app-story__back">${ICONS.arrowLeft}<span>Voltar</span></span>
          <span class="app-story__mode">Modo Livre</span>
        </div>

        <div class="app-story__hero">
          <svg width="210" height="128" viewBox="0 0 210 128" fill="none" aria-hidden="true">
            <ellipse cx="105" cy="112" rx="68" ry="10" fill="#7ab8f5" opacity="0.45"/>
            <g transform="rotate(-12 105 84)">
              <rect x="44" y="64" width="122" height="44" rx="14" fill="#1e3a6d"/>
              <rect x="50" y="69" width="110" height="34" rx="10" fill="#dbeafe"/>
              <rect x="54" y="72" width="102" height="28" rx="8" fill="#eff6ff"/>
            </g>
            <path d="M72 34c0-9 7-16 16-16h44c9 0 16 7 16 16v22c0 9-7 16-16 16h-26l-16 14v-14h-2c-9 0-16-7-16-16V34z" fill="#0b63e6"/>
            <circle cx="95" cy="45" r="4.8" fill="#ffffff"/>
            <circle cx="110" cy="45" r="4.8" fill="#ffffff"/>
            <circle cx="125" cy="45" r="4.8" fill="#ffffff"/>
            <path d="M150 20c8 2 14 8 16 16" stroke="#0b63e6" stroke-width="3.5" stroke-linecap="round"/>
            <path d="M156 11c11 3 19 11 22 22" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round" opacity="0.85"/>
          </svg>
        </div>

        <div class="app-story__sheet">
          <div class="app-story__app-row">
            <div class="app-story__app-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H12v17H4.5A2.5 2.5 0 0 0 2 22V5.5z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H12v17h7.5a2.5 2.5 0 0 1 2.5 2V5.5z"/></svg>
            </div>
            <span class="app-story__app-name">WhatsApp</span>
          </div>

          <div class="app-story__meta">Atividade 1 de 7 · Iniciante</div>
          <div class="app-story__title">Uma mensagem<br/>do seu filho</div>
          <div class="app-story__desc">
            Rafael mora longe e costuma falar com você pelo celular. Hoje, enquanto descansa em casa, você recebe uma mensagem.
          </div>

          <div class="app-story__alert">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5L4.5 5.8v5.7c0 4.9 3.2 9.4 7.5 10.6 4.3-1.2 7.5-5.7 7.5-10.6V5.8L12 2.5z"/><path d="M9.5 12l1.8 1.8 3.5-3.5"/></svg>
            <span>Simulação. Use apenas dados fictícios.</span>
          </div>

          <div class="app-story__cta">Começar história</div>
        </div>
      </div>
    `, { time: "08:49" });
  }

  /* --------------------------------------------------------------------------
   * TELA 6: WHATSAPP SIMULADO (SLIDE 10 DIR.)
   * -------------------------------------------------------------------------- */
  function buildWhatsappSimulado() {
    return wrapPhone(`
      <div class="app-wa">
        <div class="app-wa__topbar">
          <div class="app-wa__brand">
            <span style="color:#0f172a;display:flex;">${ICONS.arrowLeft}</span>
            <span>WhatsApp</span>
          </div>
          <div class="app-wa__top-actions">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6H8l1.2-1.8h5.6L16 6h1.5A2.5 2.5 0 0 1 20 8.5v9A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5v-9z"/><circle cx="12" cy="13" r="3"/></svg>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="19" r="1.7"/></svg>
          </div>
        </div>

        <div class="app-wa__search">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
          <span>Pergunte à Meta AI ou pesquise</span>
        </div>

        <div class="app-wa__chips">
          <span class="app-wa__chip app-wa__chip--active">Todas</span>
          <span class="app-wa__chip">Favoritas</span>
          <span class="app-wa__chip">Não lidas</span>
          <span class="app-wa__chip">Grupos</span>
        </div>

        <div class="app-wa__archived">
          <span style="font-size:12px;">⌄</span>
          <span>Arquivadas</span>
        </div>

        <div class="app-wa__chats">
          <div class="app-wa__chat">
            <div class="app-wa__avatar app-wa__avatar--photo">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true"><circle cx="12" cy="8.5" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>
            </div>
            <div class="app-wa__chat-main">
              <div class="app-wa__chat-top">
                <span class="app-wa__chat-name">Filho — foto e número novo</span>
                <span class="app-wa__chat-time">08:51</span>
              </div>
              <div class="app-wa__chat-bottom">
                <span class="app-wa__chat-msg">Oi, é o Rafa. Troquei de número, salva esse aqui pra mi</span>
                <span class="app-wa__unread">1</span>
              </div>
            </div>
          </div>

          <div class="app-wa__chat">
            <div class="app-wa__avatar app-wa__avatar--grey">M</div>
            <div class="app-wa__chat-main">
              <div class="app-wa__chat-top">
                <span class="app-wa__chat-name">Maria (filha)</span>
                <span class="app-wa__chat-time">13:40</span>
              </div>
              <div class="app-wa__chat-bottom">
                <span class="app-wa__chat-msg">Até mais tarde ❤️</span>
              </div>
            </div>
          </div>

          <div class="app-wa__chat">
            <div class="app-wa__avatar app-wa__avatar--green">G</div>
            <div class="app-wa__chat-main">
              <div class="app-wa__chat-top">
                <span class="app-wa__chat-name">Grupo da família</span>
                <span class="app-wa__chat-time">12:05</span>
              </div>
              <div class="app-wa__chat-bottom">
                <span class="app-wa__chat-msg">João: mandei as fotos</span>
              </div>
            </div>
          </div>
        </div>

        <div class="app-wa__fab" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v9A2.5 2.5 0 0 1 17.5 17H9l-4.5 3.5V17A2.5 2.5 0 0 1 4 14.5v-9z"/></svg>
        </div>

        <div class="app-wa__tabbar">
          <div class="app-wa__tab app-wa__tab--active">
            <span class="app-wa__tab-pill">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v9A2.5 2.5 0 0 1 17.5 17H9l-4.5 3.5V17A2.5 2.5 0 0 1 4 14.5v-9z"/></svg>
            </span>
            <span>Conversas</span>
          </div>
          <div class="app-wa__tab">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="8" stroke-dasharray="14 6"/></svg>
            <span>Atualizações</span>
          </div>
          <div class="app-wa__tab">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="9" cy="9" r="3"/><circle cx="16" cy="10" r="2.5"/><path d="M3 19a6 6 0 0 1 12 0M14 19a5 5 0 0 1 7-2"/></svg>
            <span>Comunidades</span>
          </div>
          <div class="app-wa__tab">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2 4.2 1.1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5l1.1 4.2-2 3.6z"/></svg>
            <span>Ligações</span>
          </div>
        </div>
      </div>
    `, { time: "08:51" });
  }

  /* --------------------------------------------------------------------------
   * TELA 7: LIA AI VIDEOCHAMADA (SLIDE 11)
   * -------------------------------------------------------------------------- */
  function buildLiaVideochamada() {
    return wrapPhone(`
      <div class="app-call">
        <div class="app-call__header">
          <div class="app-call__circle-btn" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M15 4h5v5M9 20H4v-5M20 4l-6 6M4 20l6-6"/></svg>
          </div>
          <div class="app-call__title-wrap">
            <span class="app-call__name">Lia</span>
            <span class="app-call__tag">SIMULAÇÃO COM IA · PERSONAGEM FICTÍCIA</span>
            <span class="app-call__timer">00:05 · chamada educativa</span>
          </div>
          <div class="app-call__circle-btn" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z"/></svg>
          </div>
        </div>

        <div class="app-call__video-area">
          <span class="app-call__status-pill">LIA · chamada educativa ativa</span>
          <img class="app-call__video-img" src="assets/lia/lia-poster.jpg" alt="LIA AI em videochamada educativa" decoding="async" />

          <div class="app-call__pip">
            <span class="app-call__pip-label">Você</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="3" y="7" width="13" height="10" rx="2"/><path d="M16 10l5-3v10l-5-3z"/></svg>
          </div>

          <div class="app-call__controls" aria-hidden="true">
            <span class="app-call__ctrl">•••</span>
            <span class="app-call__ctrl">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="7" width="13" height="10" rx="2"/><path d="M16 10l5-3v10l-5-3z"/></svg>
            </span>
            <span class="app-call__ctrl">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>
            </span>
            <span class="app-call__ctrl">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="2" y1="2" x2="22" y2="22"/><path d="M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 5.1 2.1M19 10v2a7 7 0 0 1-11.9 4.9M12 19v3"/></svg>
            </span>
            <span class="app-call__ctrl app-call__ctrl--end">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M3.5 14.5c5.2-3.3 11.8-3.3 17 0l1.2 1.8c.4.6.2 1.4-.4 1.8l-2.8 1.5c-.6.3-1.3.1-1.7-.4l-1.4-2c-2.2-.6-4.6-.6-6.8 0l-1.4 2c-.4.5-1.1.7-1.7.4l-2.8-1.5c-.6-.4-.8-1.2-.4-1.8l1.2-1.8z"/></svg>
            </span>
          </div>
        </div>
      </div>
    `, { time: "08:53", dark: true });
  }

  const BUILDERS = {
    "capa-web": buildCapaWeb,
    "home-livre": buildHomeLivre,
    "trilha-seguranca": buildTrilhaSeguranca,
    "trilha-pix": buildTrilhaPix,
    "modo-livre-historia": buildModoLivreHistoria,
    "whatsapp-simulado": buildWhatsappSimulado,
    "lia-videochamada": buildLiaVideochamada
  };

  function renderAllMockups() {
    const slots = document.querySelectorAll(".app-mock-slot[data-screen]");
    slots.forEach((slot) => {
      const key = slot.getAttribute("data-screen");
      const builder = BUILDERS[key];
      if (typeof builder === "function") {
        slot.innerHTML = builder();
      }
    });
  }

  window.EDUCA_TELAS_RENDER = {
    renderAll: renderAllMockups,
    builders: BUILDERS
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderAllMockups);
  } else {
    renderAllMockups();
  }
})();
