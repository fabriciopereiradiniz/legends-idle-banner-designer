(async () => {
  if (!["legendsidle.lol", "www.legendsidle.lol"].includes(location.hostname))
    return;
  function normalizeLanguage(value) {
    const tag = (value || "").trim().toLowerCase().replaceAll("_", "-");
    const base = tag.split("-")[0];
    if (base === "es") return tag === "es-es" ? "es-es" : "es-la";
    return (
      {
        pt: "pt-br",
        en: "en-us",
        de: "de",
        zh: "zh",
        fr: "fr",
        ru: "ru",
        vi: "vi",
        ja: "ja",
        tr: "tr",
      }[base] || null
    );
  }
  const selected = document.querySelector(
    '.ls-list [aria-selected="true"] .ls-tag',
  )?.textContent;
  const detected =
    normalizeLanguage(selected) ||
    normalizeLanguage(document.documentElement.lang);
  let currentLanguage = detected;
  if (detected)
    await chrome.storage.local.set({ gameLanguage: detected }).catch(() => {});
  else
    currentLanguage =
      normalizeLanguage(
        (await chrome.storage.local.get("gameLanguage").catch(() => ({})))
          .gameLanguage,
      ) || "en-us";
  const visible = (sel) =>
    [...document.querySelectorAll(sel)].find(
      (e) =>
        e.getClientRects().length &&
        getComputedStyle(e).visibility !== "hidden" &&
        !e.closest('[inert],[aria-hidden="true"]'),
    );
  const crest =
    '.cl-win[data-tut="clan-win"] button#cl-crest[data-tab="crest"],.cl-win button[aria-controls="cl-crest-panel"]';
  const canvasSel = ".li-ce-main canvas.li-ce-canvas";
  function readyCanvas() {
    const el = visible(canvasSel);
    return el?.width === 64 &&
      el.height === 64 &&
      el
        .closest(".li-ce-main")
        .querySelectorAll(".li-ce-palette button.li-ce-swatch").length === 32
      ? el
      : null;
  }
  function discard(panel) {
    if (!panel) return;
    try {
      panel.cleanup?.();
    } finally {
      panel.remove();
      if (globalThis.pixelIdle === panel) delete globalThis.pixelIdle;
    }
  }
  const old = globalThis.pixelIdle;
  if (old) {
    if (
      old.isConnected &&
      !old.dataset.failed &&
      old.restore?.(readyCanvas(), currentLanguage)
    )
      return;
    discard(old);
  }
  async function until(sel) {
    for (let i = 0; i < 30; i++) {
      const el = visible(sel);
      if (el) return el;
      await new Promise((r) => setTimeout(r, 60));
    }
  }
  if (!visible(canvasSel)) {
    if (globalThis.openingCrest) return;
    globalThis.openingCrest = true;
    try {
      if (
        !visible(crest) &&
        !visible(".cl-win") &&
        !visible('[role="dialog"]')
      ) {
        const clan = visible(
          'button[data-tut="clan"],button[data-tab="clan"],button[aria-controls="clan-win"],button[data-action="clan"]',
        );
        if (clan) clan.click();
        else if (
          !document.activeElement?.matches(
            "input,textarea,[contenteditable=true]",
          )
        ) {
          // The clan window advertises N. Never select the clan chat tab.
          const target = document.activeElement || document.body;
          for (const type of ["keydown", "keyup"])
            target.dispatchEvent(
              new KeyboardEvent(type, {
                composed: true,
                key: "n",
                code: "KeyN",
                keyCode: 78,
                which: 78,
                bubbles: true,
                cancelable: true,
              }),
            );
        }
      }
      const tab = await until(crest);
      if (
        tab &&
        !visible(canvasSel) &&
        tab.getAttribute("aria-selected") !== "true"
      )
        tab.click();
      if (tab) await until(canvasSel);
    } finally {
      globalThis.openingCrest = false;
    }
  }
  if (visible(canvasSel) || visible(crest)) {
    for (let n = 0; n < 30 && !readyCanvas(); n++)
      await new Promise((r) => setTimeout(r, 60));
  }
  if (globalThis.pixelIdle?.isConnected) return;
  const c = readyCanvas() || visible(canvasSel);
  const editor = c?.closest(".li-ce-main");
  const host = (globalThis.pixelIdle = document.createElement("div"));
  const layout =
    "all:initial!important;position:fixed!important;inset:12px 12px auto auto!important;margin:0!important;padding:0!important;width:fit-content!important;height:fit-content!important;max-width:none!important;max-height:none!important;overflow:visible!important;background:transparent!important;border:none!important;z-index:2147483647!important;pointer-events:auto!important;visibility:visible!important;opacity:1!important";
  function present() {
    const container = c?.closest("dialog[open]") || document.documentElement;
    host.style.cssText = layout;
    host.hidden = false;
    host.inert = false;
    host.removeAttribute("aria-hidden");
    if (host.parentElement !== container) container.append(host);
    if (typeof host.showPopover === "function") {
      try {
        host.popover = "manual";
        if (host.matches(":popover-open")) host.hidePopover();
        host.showPopover();
      } catch {
        host.removeAttribute("popover");
      }
    }
  }
  present();
  const root = host.attachShadow({ mode: "closed" });
  root.innerHTML = /* HTML */ `<style>
      section {
        font:
          20px/1.1 "Jersey 10",
          "Fusion Pixel 10",
          monospace;
        color: #efe6d4;
        background: #192638;
        border: 1px solid #b58c46;
        padding: 17px;
        width: 256px;
        box-shadow: 0 8px 24px #0009;
        image-rendering: pixelated;
      }
      header,
      label,
      footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
      }
      header {
        font-size: 24px;
        color: #f3ce83;
        margin-bottom: 12px;
      }
      #github {
        color: #efe6d4;
        display: grid;
        place-items: center;
        width: 22px;
        height: 26px;
        margin-right: auto;
      }
      #github:hover,
      #github:focus-visible {
        color: #ffcf64;
      }
      #github:focus-visible {
        outline: 2px solid currentColor;
      }
      main {
        max-height: calc(100vh - 100px);
        overflow: auto;
      }
      button,
      input {
        font: inherit;
        color: inherit;
        box-sizing: border-box;
      }
      button {
        border: 1px solid #957745;
        background: #263448;
        min-height: 36px;
        padding: 4px 10px;
        cursor: pointer;
        flex: 1;
      }
      button:hover:enabled {
        filter: brightness(1.25);
      }
      button:disabled {
        opacity: 0.48;
        cursor: default;
      }
      #close {
        flex: none;
        background: none;
        border: 0;
        min-height: 0;
        padding: 0;
        width: 24px;
        height: 24px;
      }
      #close img {
        width: 22px;
      }
      #upload {
        width: 100%;
      }
      #stop {
        color: #ff9987;
      }
      #go {
        color: #ffda88;
      }
      fieldset {
        margin: 0;
        padding: 0;
        border: 0;
        min-width: 0;
      }
      canvas {
        width: 100%;
        display: block;
        touch-action: none;
        cursor: grab;
        background: repeating-conic-gradient(#101b29 0 25%, #243349 0 50%)
          0/24px 24px;
        outline: 1px solid #0d1017;
        outline-offset: -1px;
      }
      canvas:active {
        cursor: grabbing;
      }
      #crop {
        margin-top: 10px;
      }
      label {
        margin: 10px 0;
        color: #c1cbd9;
      }
      input {
        accent-color: #edbd67;
      }
      #delay {
        width: 78px;
        margin-left: auto;
        text-align: center;
        background: #0d1724;
        color: #fff1ce;
        border: 1px solid #796647;
        padding: 4px;
      }
      #zoom {
        flex: 1;
      }
      #info:not(:empty) {
        font-size: 17px;
        margin-top: 8px;
        color: #ecd5a4;
      }
      progress {
        width: 100%;
        height: 9px;
        accent-color: #e8b555;
      }
      #models {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 5px;
      }
      #models div {
        height: 78px;
        display: grid;
        place-items: center;
        background: #101b29;
        border: 1px solid #41516a;
      }
      #models canvas {
        width: auto;
        height: auto;
        background: none;
        outline: none;
        cursor: default;
      }
      #models canvas[width="38"] {
        height: 76px;
      }
      @media (max-height: 800px) {
        #preview {
          width: 180px;
          margin: auto;
        }
        #models div {
          height: 62px;
        }
        #models canvas,
        #models canvas[width="38"] {
          height: 60px;
        }
      }
      header {
        font-size: 21px;
      }
      header strong {
        min-width: 0;
        font-weight: 400;
        line-height: 0.94;
      }
      #github {
        margin-left: auto;
        margin-right: 0;
      }
      #language {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        color: #8de8dc;
        margin-bottom: 8px;
      }
      #langs {
        position: absolute;
        z-index: 3;
        left: 16px;
        right: 16px;
        margin: 0;
        top: 98px;
        max-height: calc(100vh - 144px);
        overflow: auto;
        list-style: none;
        background: #0a0e16;
        border: 1px solid #c8a55e;
        border-radius: 6px;
        padding: 6px;
        box-shadow: 0 6px 18px #0009;
      }
      #langs li {
        display: flex;
        align-items: center;
        gap: 6px;
        cursor: pointer;
        min-height: 32px;
        padding: 0 7px;
        border-radius: 3px;
        font-size: 18px;
      }
      #langs li:hover,
      #langs li:focus {
        background: #c8a55e29;
        color: #8de8dc;
        outline: none;
      }
      #langs li[aria-selected="true"] {
        background: #30b7a6;
        color: #091c23;
      }
      .ls-name {
        margin-left: auto;
      }
      #detail,
      #zoom {
        min-width: 50px;
        flex: 1;
      }
      footer button {
        padding: 4px;
        font-size: 18px;
      }
      main {
        max-height: calc(100vh - 151px);
      }
      #crop label {
        margin: 6px 0;
      }

      #help {
        appearance: none;
        background: transparent;
        border: 0;
        box-shadow: none;
        flex: none;
        min-height: 22px;
        width: 22px;
        height: 22px;
        padding: 0;
        color: #f0d68c;
        line-height: 18px;
      }
      #help:focus-visible {
        outline: 2px solid #8de8dc;
        outline-offset: 1px;
      }
      #guide {
        position: fixed;
        inset: 0;
        margin: 0;
        padding: 0;
        border: 0;
        background: transparent;
        width: 100vw;
        height: 100vh;
        max-width: none;
        max-height: none;
        overflow: hidden;
        font:
          400 20px/1.15 "Jersey 10",
          "Fusion Pixel 10",
          monospace;
        color: #efe6d4;
        overscroll-behavior: contain;
      }
      #guide::backdrop {
        background: transparent;
      }
      #spot {
        position: absolute;
        box-shadow:
          0 0 0 2px #ffdb83,
          0 0 0 200vmax #02060ec4;
        border-radius: 4px;
        pointer-events: none;
      }
      #card {
        position: absolute;
        width: min(302px, calc(100vw - 36px));
        box-sizing: border-box;
        max-height: calc(100vh - 26px);
        overflow: auto;
        background: #192638;
        border: 1px solid #b58c46;
        padding: 19px;
        image-rendering: pixelated;
      }
      #tourTitle {
        color: #f0d68c;
        font-size: 23px;
      }
      #tips {
        color: #efe6d4;
        font-size: 20px;
        margin: 10px 0 14px;
        line-height: 1.15;
      }
      #card nav {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
      }
      #card button {
        padding: 3px 8px;
        font-size: 18px;
        min-height: 32px;
      }
      #skipTour {
        background: transparent;
        border: 0;
        color: #c1cbd9;
      }
      #nextTour {
        background: #30b7a6;
        color: #081410;
      }
      #guide button:focus-visible {
        outline: 2px solid #8de8dc;
        outline-offset: 2px;
      }
      @media (max-width: 660px) {
        section:has(+ dialog[open]) #preview {
          width: 104px;
          margin: auto;
        }
        #card {
          font-size: 17px;
          padding: 14px;
        }
      }

      section {
        position: relative;
        --square: 256px;
      }
      header {
        padding-right: 68px;
        gap: 6px;
        justify-content: flex-start;
      }
      header strong {
        font-size: 20px;
      }
      #actions {
        position: absolute;
        top: 11px;
        right: 10px;
        display: flex;
        align-items: center;
        gap: 1px;
      }
      #actions > * {
        display: grid;
        place-items: center;
        width: 22px;
        height: 24px;
        margin: 0;
        padding: 0;
        min-height: 0;
      }
      #actions #close {
        width: 24px;
      }
      #actions #help {
        font-size: 23px;
      }
      #preview,
      #upload {
        width: var(--square);
        max-width: 100%;
        margin: 0 auto;
        aspect-ratio: 1;
      }
      #upload:not([hidden]) {
        display: flex;
        flex-direction: column;
        gap: 10px;
        justify-content: center;
        align-items: center;
        border: 1px solid #927542;
        box-shadow: inset 0 0 0 3px #0b1421;
        background: repeating-conic-gradient(#121f30 0 25%, #162437 0 50%)
          0/24px 24px;
        color: #f0d68c;
        cursor: pointer;
      }
      #upload:hover,
      #upload:focus-visible {
        border-color: #8de8dc;
        color: #8de8dc;
        filter: none;
      }
      #upload svg {
        color: #8de8dc;
      }
      #crop {
        margin-top: 0;
      }
      #swap {
        width: 100%;
        margin-top: 5px;
        color: #8de8dc;
        background: transparent;
        border: 0;
        min-height: 24px;
        padding: 0;
        font-size: 18px;
      }
      @media (max-height: 800px) {
        section {
          --square: 180px;
        }
      }
      @media (max-width: 660px) {
        section:has(+ dialog[open]) {
          --square: 104px;
        }
      }
    </style>
    <section>
      <header>
        <img
          src="${chrome.runtime.getURL("banner48.png")}"
          width="38"
          height="38"
          style="image-rendering:auto"
          alt=""
        /><strong>Legends Idle<br />Banner Designer</strong>
        <div id="actions">
          <a
            id="github"
            href="https://github.com/fabriciopereiradiniz"
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub · @fabriciopereiradiniz"
            aria-label="GitHub @fabriciopereiradiniz"
            ><svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              shape-rendering="crispEdges"
              fill="currentColor"
            >
              <path
                d="M5 0h6v1H5ZM3 1h10v1H3ZM2 2h12v1H2ZM1 3h3v1H1ZM5 3h6v1H5ZM12 3h3v1H12ZM1 4h3v1H1ZM12 4h3v1H12ZM0 5h4v1H0ZM12 5h4v1H12ZM0 6h3v1H0ZM13 6h3v1H13ZM0 7h3v1H0ZM13 7h3v1H13ZM0 8h4v1H0ZM12 8h4v1H12ZM0 9h5v1H0ZM11 9h5v1H11ZM0 10h1v1H0ZM3 10h4v1H3ZM9 10h7v1H9ZM1 11h2v1H1ZM4 11h2v1H4ZM10 11h5v1H10ZM1 12h3v1H1ZM10 12h5v1H10ZM2 13h4v1H2ZM10 13h4v1H10ZM3 14h3v1H3ZM10 14h3v1H10ZM5 15h1v1H5ZM10 15h1v1H10Z"
              /></svg></a
          ><button id="help">?</button
          ><button id="close" aria-label="Fechar">×</button>
        </div>
      </header>
      <button id="language" aria-haspopup="listbox"></button>
      <ul id="langs" role="listbox" hidden>
        <li id="ls-pt" role="option" aria-selected="false">
          <span class="ls-flag" aria-hidden="true">🇧🇷</span
          ><span class="ls-tag">PT-BR</span
          ><span class="ls-name" lang="pt">Português</span>
        </li>
        <li id="ls-en" role="option" aria-selected="true" class=" is-on">
          <span class="ls-flag" aria-hidden="true">🇺🇸</span
          ><span class="ls-tag">EN-US</span
          ><span class="ls-name" lang="en">English</span>
        </li>
        <li id="ls-de" role="option" aria-selected="false" class="">
          <span class="ls-flag" aria-hidden="true">🇩🇪</span
          ><span class="ls-tag">DE</span
          ><span class="ls-name" lang="de">Deutsch</span>
        </li>
        <li id="ls-zh" role="option" aria-selected="false" class="">
          <span class="ls-flag" aria-hidden="true">🇨🇳</span
          ><span class="ls-tag">ZH</span
          ><span class="ls-name" lang="zh">中文</span>
        </li>
        <li id="ls-fr" role="option" aria-selected="false" class="">
          <span class="ls-flag" aria-hidden="true">🇫🇷</span
          ><span class="ls-tag">FR</span
          ><span class="ls-name" lang="fr">Français</span>
        </li>
        <li id="ls-ru" role="option" aria-selected="false" class="">
          <span class="ls-flag" aria-hidden="true">🇷🇺</span
          ><span class="ls-tag">RU</span
          ><span class="ls-name" lang="ru">Русский</span>
        </li>
        <li id="ls-vi" role="option" aria-selected="false" class="">
          <span class="ls-flag" aria-hidden="true">🇻🇳</span
          ><span class="ls-tag">VI</span
          ><span class="ls-name" lang="vi">Tiếng Việt</span>
        </li>
        <li id="ls-es" role="option" aria-selected="false" class="">
          <span class="ls-flag" aria-hidden="true">🇲🇽</span
          ><span class="ls-tag">ES-LA</span
          ><span class="ls-name" lang="es">Español LATAM</span>
        </li>
        <li id="ls-es-es" role="option" aria-selected="false" class="">
          <span class="ls-flag" aria-hidden="true">🇪🇸</span
          ><span class="ls-tag">ES-ES</span
          ><span class="ls-name" lang="es-es">Español España</span>
        </li>
        <li id="ls-ja" role="option" aria-selected="false" class="">
          <span class="ls-flag" aria-hidden="true">🇯🇵</span
          ><span class="ls-tag">JA</span
          ><span class="ls-name" lang="ja">日本語</span>
        </li>
        <li id="ls-tr" role="option" aria-selected="false" class="">
          <span class="ls-flag" aria-hidden="true">🇹🇷</span
          ><span class="ls-tag">TR</span
          ><span class="ls-name" lang="tr">Türkçe</span>
        </li>
      </ul>
      <main>
        <fieldset id="options">
          <input
            hidden
            id="file"
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
          />
          <button id="upload" type="button">
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              shape-rendering="crispEdges"
            >
              <path
                d="M2 5h12v2H4v12h16v-7h2v9H2zM6 9h3v3H6zM5 17l4-4 2 2 4-5 4 7zM18 2h2v3h3v2h-3v3h-2V7h-3V5h3z"
              /></svg
            ><span id="pickLabel">Escolher imagem</span>
          </button>
          <div id="crop" hidden>
            <canvas
              id="preview"
              width="64"
              height="64"
              title="Arraste para recortar"
            ></canvas
            ><button id="swap" type="button">Trocar imagem</button>
            <label
              >Zoom<input
                id="zoom"
                type="range"
                min="1"
                max="8"
                step="any"
                value="1" /></label
            ><label
              >Detalhe<input
                type="range"
                id="detail"
                min="8"
                max="64"
                value="64"
              /><output id="num">64</output></label
            ><label>Misturar tons<input type="checkbox" id="mix" /></label>
            <div id="models"></div>
          </div>
          <label
            >Intervalo<input
              id="delay"
              type="text"
              inputmode="numeric"
              maxlength="5"
              value="0"
              placeholder="0"
              autocomplete="off"
            />
            ms</label
          >
        </fieldset>
        <footer>
          <button id="test" disabled>Testar</button
          ><button id="go" disabled>Desenhar</button
          ><button id="stop" disabled>Parar</button>
        </footer>
        <progress hidden></progress>
        <div id="info" role="status"></div>
      </main>
    </section>
    <dialog id="guide" aria-labelledby="tourTitle" aria-describedby="tips">
      <div id="spot"></div>
      <div id="card">
        <div id="tourTitle"></div>
        <p id="tips" aria-live="polite"></p>
        <nav>
          <button id="skipTour"></button><button id="backTour"></button
          ><button id="nextTour" autofocus></button>
        </nav>
      </div>
    </dialog>`;
  const $ = (id) => root.getElementById(id),
    say = (t) => ($("info").textContent = t),
    wait = (n) => new Promise((r) => setTimeout(r, n)),
    bar = root.querySelector("progress");
  let colors = [],
    img,
    points = [],
    running = false,
    stop = false,
    tested = false;
  const btn = (t) => {
    const rows = [...editor.querySelectorAll(".li-ce-side .li-ce-row")].map(
      (r) => [...r.querySelectorAll("button")],
    );
    const sizes = rows.findIndex((row) =>
      row.some((b) => /^1\s*px$/i.test(b.textContent.trim())),
    );
    const tool = rows[sizes - 1],
      size = rows[sizes];
    return (
      {
        Lápis: tool?.[0],
        Balde: tool?.[1],
        "1 px": size?.[0],
        "2 px": size?.[1],
        "4 px": size?.[2],
        Espelhar: size?.[3],
        Limpar: rows[sizes + 1]?.[2],
      }[t] || rows.flat().find((b) => b.textContent.trim() === t)
    );
  };
  const active = (b) => b?.getAttribute("aria-pressed") === "true";

  function nearest(r, g, b, palette) {
    let best = Infinity,
      index = 0;
    palette.forEach(({ rgb: [R, G, B] }, i) => {
      const d = 2 * (R - r) ** 2 + 4 * (G - g) ** 2 + 3 * (B - b) ** 2;
      if (d < best) {
        best = d;
        index = i;
      }
    });
    return index;
  }
  const models = [];
  function loadModels() {
    const sources =
      editor
        ?.closest(".li-ce")
        ?.querySelectorAll(".li-ce-previews canvas.li-crest") || [];
    for (const src of sources) {
      const w = src.width,
        h = src.height,
        base = document.createElement("canvas"),
        out = document.createElement("canvas");
      base.width = out.width = w;
      base.height = out.height = h;
      if (!w || !h) continue;
      const g = base.getContext("2d");
      g.drawImage(src, 0, 0);
      const name = src.parentElement.getAttribute("aria-label");
      out.title = name;
      out.setAttribute("aria-label", name);
      const slot = document.createElement("div");
      slot.append(out);
      $("models").append(slot);
      let mask = false;
      try {
        const pixels = g.getImageData(0, 0, w, h).data;
        mask =
          [0, w - 1, w * (h - 1), w * h - 1].some(
            (i) => pixels[4 * i + 3] < 64,
          ) &&
          pixels[4 * (Math.floor(h / 2) * w + Math.floor(w / 2)) + 3] > 128;
      } catch {}
      models.push({ base, out, w, h, mask });
    }
  }
  function previews() {
    for (const { base, out, w, h, mask } of models) {
      const t = out.getContext("2d");
      t.clearRect(0, 0, w, h);
      t.drawImage(base, 0, 0);
      t.save();
      t.imageSmoothingEnabled = false;
      if (mask) t.globalCompositeOperation = "source-atop";
      else {
        const n = models.findIndex((m) => m.out === out) % 3;
        const paths =
          w === 64
            ? [
                [
                  [3, 4],
                  [61, 4],
                  [58, 40],
                  [48, 53],
                  [32, 62],
                  [16, 53],
                  [6, 40],
                ],
                [
                  [2, 12],
                  [32, 2],
                  [62, 12],
                  [57, 45],
                  [32, 62],
                  [7, 45],
                ],
                [
                  [4, 3],
                  [60, 3],
                  [60, 43],
                  [32, 62],
                  [4, 43],
                ],
              ]
            : [
                [
                  [2, 3],
                  [36, 3],
                  [36, 52],
                  [19, 63],
                  [2, 52],
                ],
                [
                  [2, 3],
                  [36, 3],
                  [36, 62],
                  [19, 51],
                  [2, 62],
                ],
                [
                  [2, 3],
                  [36, 3],
                  [36, 60],
                  [2, 60],
                ],
              ];
        t.beginPath();
        for (const [x, y] of paths[n]) t.lineTo(x, y);
        t.closePath();
        t.clip();
      }
      t.drawImage(p, 0, 0, w, h);
      t.restore();
    }
  }
  function render() {
    tested = false;
    points = [];
    bar.hidden = true;
    say("");
    $("test").disabled = $("go").disabled = true;
    if (!img) return;
    const ctx = p.getContext("2d"),
      z = +$("zoom").value,
      n = +$("detail").value;
    $("num").value = n;
    const scale = (64 / Math.min(img.width, img.height)) * z,
      w = img.width * scale,
      h = img.height * scale;
    const limit = (v, size) =>
      Math.sign(v) * Math.min(Math.abs(v), Math.abs(size - 64) / 2);
    dx = limit(dx, w);
    dy = limit(dy, h);
    const small = document.createElement("canvas");
    small.width = small.height = n;
    const g = small.getContext("2d");
    g.imageSmoothingQuality = "high";
    g.drawImage(
      img,
      ((32 - w / 2 + dx) * n) / 64,
      ((32 - h / 2 + dy) * n) / 64,
      (w * n) / 64,
      (h * n) / 64,
    );
    const frame = g.getImageData(0, 0, n, n),
      d = frame.data,
      groups = colors.map(() => []),
      idx = [],
      mix = $("mix").checked;
    for (let j = 0; j < n * n; j++) {
      const i = j * 4;
      if (d[i + 3] < 128) {
        d[i + 3] = 0;
        continue;
      }
      const k = (idx[j] = nearest(d[i], d[i + 1], d[i + 2], colors));
      if (mix) {
        const x = j % n;
        for (const [off, weight] of [
          [1, x < n - 1 ? 7 : 0],
          [n - 1, x ? 3 : 0],
          [n, 5],
          [n + 1, x < n - 1 ? 1 : 0],
        ]) {
          const q = i + off * 4;
          if (!weight || !(d[q + 3] >= 128)) continue;
          for (let a = 0; a < 3; a++)
            d[q + a] += ((d[i + a] - colors[k].rgb[a]) * weight) / 16;
        }
      }
      d.set(colors[k].rgb, i);
      d[i + 3] = 255;
    }
    const large = ctx.createImageData(64, 64);
    for (let i = 0; i < 4096; i++) {
      const j =
        Math.floor((((i % 64) + 0.5) * n) / 64) +
        n * Math.floor(((Math.floor(i / 64) + 0.5) * n) / 64);
      if (idx[j] === undefined) continue;
      groups[idx[j]].push(i);
      large.data.set(d.subarray(4 * j, 4 * j + 4), 4 * i);
    }
    ctx.putImageData(large, 0, 0);
    previews();
    groups.forEach((g, k) => {
      for (const i of g)
        points.push([
          k,
          ((i % 64) + 0.5) / 64,
          (Math.floor(i / 64) + 0.5) / 64,
        ]);
    });
    if (points.length) $("test").disabled = $("go").disabled = false;
    else say(tr(10));
  }
  const p = $("preview");
  let dx = 0,
    dy = 0,
    drag = null;
  function skin(target, source) {
    if (!source) return;
    const style = getComputedStyle(source);
    if (style.borderImageSource !== "none") {
      target.style.borderImage = style.borderImage;
      target.style.borderColor = "transparent";
    }
  }
  function detect() {
    if (c?.width !== 64 || c.height !== 64) {
      $("options").disabled = true;
      return say(tr(9));
    }
    const win = editor.closest(".qw-window");
    skin(root.querySelector("section"), win);
    for (const id of ["language", "test", "go", "stop"])
      skin(
        $(id),
        btn(id === "go" ? "Lápis" : id === "stop" ? "Limpar" : "Espelhar"),
      );
    const icon = win?.querySelector(".qw-x img");
    if (icon) $("close").replaceChildren(icon.cloneNode(false));
    for (const el of editor.querySelectorAll(
      ".li-ce-palette button.li-ce-swatch",
    )) {
      const rgb = getComputedStyle(el)
        .backgroundColor.match(/\d+/g)
        ?.slice(0, 3)
        .map(Number);
      if (rgb?.length === 3) colors.push({ el, rgb });
    }
    if (colors.length !== 32) {
      $("options").disabled = true;
      say(tr(12));
    }
  }
  $("swap").onclick = $("upload").onclick = () => $("file").click();
  $("file").onchange = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    e.target.value = "";
    $("options").disabled = $("go").disabled = $("test").disabled = true;
    try {
      const next = await createImageBitmap(f);
      if (disposed) {
        next.close();
        return;
      }
      img?.close();
      img = next;
      dx = dy = 0;
      $("zoom").min =
        Math.min(img.width, img.height) / Math.max(img.width, img.height);
      $("zoom").value = 1;
      oldZoom = 1;
      $("crop").hidden = false;
      $("upload").hidden = true;
      render();
    } catch {
      say(tr(11));
    } finally {
      $("options").disabled = false;
      $("go").disabled = $("test").disabled = !points.length;
    }
  };
  let oldZoom = 1;
  function zoomAt(x, y) {
    const z = +$("zoom").value;
    dx = x + ((dx - x) * z) / oldZoom;
    dy = y + ((dy - y) * z) / oldZoom;
    oldZoom = z;
    render();
  }
  $("zoom").oninput = () => zoomAt(0, 0);
  $("detail").oninput = $("mix").onchange = render;
  p.addEventListener(
    "wheel",
    (e) => {
      if (!img || running || $("options").disabled || !e.deltaY) return;
      e.preventDefault();
      e.stopPropagation();
      const r = p.getBoundingClientRect(),
        z = $("zoom");
      z.value = Math.min(
        8,
        Math.max(+z.min, oldZoom * Math.pow(1.12, -Math.sign(e.deltaY))),
      );
      zoomAt(
        ((e.clientX - r.left) * 64) / r.width - 32,
        ((e.clientY - r.top) * 64) / r.height - 32,
      );
    },
    { passive: false },
  );
  p.onpointerdown = (e) => {
    if (running || $("options").disabled) return;
    p.setPointerCapture(e.pointerId);
    drag = [e.clientX, e.clientY, dx, dy];
  };
  p.onpointermove = (e) => {
    if (!drag || running) return;
    const factor = 64 / p.getBoundingClientRect().width;
    dx = drag[2] + (e.clientX - drag[0]) * factor;
    dy = drag[3] + (e.clientY - drag[1]) * factor;
    render();
  };
  p.onlostpointercapture = () => (drag = null);
  for (const ev of [
    "keydown",
    "keyup",
    "keypress",
    "beforeinput",
    "input",
    "paste",
  ])
    root.addEventListener(ev, (e) => e.stopPropagation());
  $("delay").onfocus = (e) => e.target.select();
  $("delay").oninput = (e) =>
    (e.target.value = e.target.value.replace(/\D/g, ""));
  $("delay").onblur = (e) =>
    (e.target.value = String(Number(e.target.value) || 0));
  function escape(e) {
    if (e.key === "Escape") stop = true;
  }
  window.addEventListener("keydown", escape, true);
  const clanWindow =
    editor?.closest(".cl-win") || visible('.cl-win[data-tut="clan-win"]');
  let disposed = false,
    clanObserver = null;
  function clanClosed() {
    return (
      clanWindow &&
      (!clanWindow.isConnected ||
        clanWindow.closest('[hidden],[aria-hidden="true"]') ||
        !clanWindow.getClientRects().length ||
        getComputedStyle(clanWindow).visibility === "hidden")
    );
  }
  host.cleanup = $("close").onclick = () => {
    if (disposed) return;
    disposed = true;
    stop = true;
    clanObserver?.disconnect();
    window.removeEventListener("resize", placeGuide);
    window.removeEventListener("keydown", escape, true);
    const dialog = $("guide");
    if (dialog?.open) dialog.close();
    img?.close();
    img = null;
    host.remove();
    if (globalThis.pixelIdle === host) delete globalThis.pixelIdle;
  };
  if (clanWindow) {
    clanObserver = new MutationObserver(() => {
      if (clanClosed()) host.cleanup();
    });
    for (let el = clanWindow; el; el = el.parentElement) {
      clanObserver.observe(el, {
        childList: true,
        attributes: true,
        attributeFilter: ["hidden", "aria-hidden", "style", "class", "open"],
      });
    }
  }
  function check() {
    if (
      stop ||
      document.hidden ||
      clanClosed() ||
      !c.isConnected ||
      !c.getClientRects().length
    )
      throw Error(tr(13));
  }
  async function choose(b, on = true) {
    check();
    if (!b || b.disabled) throw Error(tr(12));
    if (active(b) !== on) {
      b.click();
      await Promise.resolve();
      if (active(b) !== on) await wait(30);
    }
    check();
    if (active(b) !== on) throw Error(tr(12));
  }
  function guard(k) {
    check();
    if (
      !active(btn("Lápis")) ||
      !active(btn("1 px")) ||
      active(btn("Espelhar")) ||
      !active(colors[k].el)
    )
      throw Error(tr(12));
  }
  function readPixels() {
    try {
      return c.getContext("2d")?.getImageData(0, 0, 64, 64).data;
    } catch {
      return null;
    }
  }
  function matches(data, [k, u, v]) {
    const i = 4 * (Math.floor(v * 64) * 64 + Math.floor(u * 64));
    return (
      data &&
      data[i + 3] >= 252 &&
      colors[k].rgb.every((val, j) => Math.abs(data[i + j] - val) <= 3)
    );
  }
  function endRun(list, i) {
    let j = i;
    while (
      j + 1 < list.length &&
      list[j + 1][0] === list[i][0] &&
      list[j + 1][2] === list[i][2] &&
      list[j + 1][1] === list[j][1] + 1 / 64
    )
      j++;
    return j;
  }
  function stroke(list, i, j, r) {
    function emit(type, n) {
      const [, u, v] = list[n],
        down = type !== "up";
      const opts = {
        view: window,
        bubbles: true,
        cancelable: true,
        composed: true,
        clientX: r.left + u * r.width,
        clientY: r.top + v * r.height,
        buttons: down ? 1 : 0,
        button: type === "move" ? -1 : 0,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: true,
        detail: 1,
      };
      c.dispatchEvent(new PointerEvent("pointer" + type, opts));
      c.dispatchEvent(new MouseEvent("mouse" + type, { ...opts, button: 0 }));
    }
    emit("down", i);
    for (let n = i + 1; n <= j; n++) emit("move", n);
    emit("up", j);
  }
  // Pack disjoint squares without crossing a color or transparent boundary.
  function smartPlans(grid, data, n, ox, oy) {
    const batches = new Map();
    for (let y = 0; y <= 64 - n; y++) {
      for (let x = 0; x <= 64 - n; x++) {
        const base = y * 64 + x,
          pt = grid[base];
        if (!pt) continue;
        const k = pt[0];
        let count = 0,
          ok = true;
        scan: for (let v = 0; v < n; v++)
          for (let u = 0; u < n; u++) {
            const q = grid[base + v * 64 + u];
            if (!q || q[0] !== k) {
              ok = false;
              break scan;
            }
            if (!matches(data, q)) count++;
          }
        if (!ok || count < n * n * 0.75) continue;
        if (!batches.has(k)) batches.set(k, []);
        batches.get(k).push([k, (x + ox + 0.5) / 64, (y + oy + 0.5) / 64]);
        for (let v = 0; v < n; v++)
          grid.fill(null, base + v * 64, base + v * 64 + n);
        x += n - 1;
      }
    }
    return batches;
  }
  // Probe inside a uniform, unpainted region to measure the game’s brush anchor.
  function probeSite(grid, data, n) {
    const r = n - 1;
    outer: for (let i = 0; i < 4096; i++) {
      const x = i % 64,
        y = i >> 6,
        pt = grid[i];
      if (!pt || x < r || y < r || x + r >= 64 || y + r >= 64) continue;
      for (let dy = -r; dy <= r; dy++)
        for (let dx = -r; dx <= r; dx++) {
          const q = grid[i + dy * 64 + dx];
          if (!q || q[0] !== pt[0] || matches(data, q)) continue outer;
        }
      return [pt[0], x, y];
    }
  }
  function footprint(grid, data, n, k, x, y) {
    let left = 64,
      top = 64,
      right = -1,
      bottom = -1,
      count = 0;
    for (let v = y - n + 1; v < y + n; v++)
      for (let u = x - n + 1; u < x + n; u++) {
        if (!matches(data, grid[v * 64 + u])) continue;
        left = Math.min(left, u);
        right = Math.max(right, u);
        top = Math.min(top, v);
        bottom = Math.max(bottom, v);
        count++;
      }
    if (
      count === n * n &&
      right - left === n - 1 &&
      bottom - top === n - 1 &&
      left <= x &&
      right >= x &&
      top <= y &&
      bottom >= y
    )
      return [x - left, y - top];
  }
  function bucketTarget(list, data) {
    if (list.length !== 4096) return null;
    const counts = new Map();
    for (const pt of list) {
      if (matches(data, pt)) return null;
      counts.set(pt[0], (counts.get(pt[0]) || 0) + 1);
    }
    const [k, count] = [...counts].sort((a, b) => b[1] - a[1])[0];
    if (count < 2458) return null;
    for (let i = 4; i < data.length; i++)
      if (Math.abs(data[i] - data[i % 4]) > 3) return null;
    return list.find((pt) => pt[0] === k);
  }
  async function smartPass(list) {
    const grid = Array(4096);
    for (const pt of list)
      grid[Math.floor(pt[2] * 64) * 64 + Math.floor(pt[1] * 64)] = pt;
    const pencil = btn("Lápis"),
      one = btn("1 px"),
      mirror = btn("Espelhar");
    if (!pencil || !one || !mirror) return;
    function ensure(tool, size, k) {
      check();
      if (
        !active(tool) ||
        (size && !active(size)) ||
        active(mirror) ||
        !active(colors[k].el)
      )
        throw Error(tr(12));
    }
    async function color(k, tool, size) {
      await choose(colors[k].el);
      c.focus({ preventScroll: true });
      ensure(tool, size, k);
    }
    try {
      let data = readPixels();
      if (!data) return;
      const fill = bucketTarget(list, data),
        bucket = btn("Balde");
      if (fill && bucket && !bucket.disabled) {
        const [k, u, v] = fill;
        await choose(bucket);
        await color(k, bucket, null);
        tap(u, v);
        await wait(65);
        await choose(pencil);
        await choose(one);
        data = readPixels();
        if (!data) return;
      }
      for (const n of [4, 2]) {
        const size = btn(n + " px");
        if (!size || size.disabled) continue;
        const site = probeSite(grid, data, n);
        if (!site) continue;
        const candidates = smartPlans(grid.slice(), data, n, 0, 0);
        if (
          ![...candidates.values()].some((g) => g.length >= (n === 4 ? 4 : 16))
        )
          continue;
        const [k, x, y] = site;
        await choose(size);
        await color(k, pencil, size);
        tap((x + 0.5) / 64, (y + 0.5) / 64);
        await wait(40);
        check();
        data = readPixels();
        if (!data) return;
        const offset = footprint(grid, data, n, k, x, y);
        if (!offset) continue;
        const groups = smartPlans(grid.slice(), data, n, ...offset);
        let start = performance.now();
        for (const [ink, block] of groups) {
          if (block.length < (n === 4 ? 2 : 6)) continue;
          await color(ink, pencil, size);
          let r = c.getBoundingClientRect();
          for (let i = 0; i < block.length; i++) {
            let j = i;
            while (
              j + 1 < block.length &&
              block[j + 1][2] === block[i][2] &&
              block[j + 1][1] === block[j][1] + n / 64
            )
              j++;
            stroke(block, i, j, r);
            i = j;
            await Promise.resolve();
            if (performance.now() - start >= 12) {
              await wait(0);
              ensure(pencil, size, ink);
              r = c.getBoundingClientRect();
              start = performance.now();
            }
          }
        }
        await wait(40);
        check();
        data = readPixels();
        if (!data) return;
      }
    } finally {
      if (!disposed && c.isConnected && one.isConnected && pencil.isConnected) {
        if (!active(pencil)) pencil.click();
        await Promise.resolve();
        if (!active(one)) one.click();
        if (!stop && !document.hidden) {
          await choose(pencil);
          await choose(one);
        }
      }
    }
  }

  async function fast(list) {
    const initial = readPixels();
    let work = list.filter((pt) => !matches(initial, pt));
    const total = work.length;
    bar.max = Math.max(1, total);
    let last = -1,
      start = performance.now(),
      r = c.getBoundingClientRect(),
      nextCheck = 0;
    for (let i = 0; i < total && !stop; i++) {
      const k = work[i][0];
      if (last !== k) {
        await choose(colors[k].el);
        last = k;
        c.focus({ preventScroll: true });
        nextCheck = i;
      }
      if (i >= nextCheck) {
        guard(k);
        r = c.getBoundingClientRect();
        nextCheck = i + 128;
      }
      const j = initial ? endRun(work, i) : i;
      if (initial) stroke(work, i, j, r);
      else tap(work[i][1], work[i][2]);
      i = j;
      await Promise.resolve();
      if (performance.now() - start >= 12) {
        bar.value = i + 1;
        await wait(0);
        start = performance.now();
        nextCheck = i + 1;
      }
    }
    if (stop || !initial || !total) return;
    await verifyDrawing(list);
  }
  async function pendingPixels(list, delays) {
    let missing = [];
    for (const ms of delays) {
      await wait(ms);
      check();
      const data = readPixels();
      if (!data) throw Error(tr(12));
      missing = list.filter((pt) => !matches(data, pt));
      if (!missing.length) break;
    }
    return missing;
  }
  // Wait for committed paint before retrying only mismatched pixels.
  async function verifyDrawing(list) {
    let missing = await pendingPixels(list, [40, 60, 90]);
    if (!missing.length) return;
    bar.max = missing.length;
    bar.value = 0;
    let last = -1;
    for (let i = 0; i < missing.length; i++) {
      const [k, u, v] = missing[i];
      if (last !== k) {
        await choose(colors[k].el);
        last = k;
        c.focus({ preventScroll: true });
        guard(k);
      }
      tap(u, v);
      await Promise.resolve();
      if (i % 32 === 31) {
        bar.value = i + 1;
        await wait(0);
        guard(k);
      }
    }
    missing = await pendingPixels(list, [45, 75, 120]);
    if (missing.length > 12) {
      // Let the game commit individual edits before moving on.
      bar.max = missing.length;
      bar.value = 0;
      last = -1;
      for (let i = 0; i < missing.length; i++) {
        const [k, u, v] = missing[i];
        if (k !== last) {
          await choose(colors[k].el);
          last = k;
          c.focus({ preventScroll: true });
          await wait(32);
        }
        guard(k);
        if (matches(readPixels(), missing[i])) continue;
        tap(u, v);
        bar.value = i + 1;
        await wait(18);
      }
      missing = await pendingPixels(list, [60, 120, 180]);
    }
    if (missing.length && missing.length <= 12) {
      for (const [k, u, v] of missing) {
        check();
        await choose(colors[k].el);
        guard(k);
        if (matches(readPixels(), [k, u, v])) continue;
        const send = pointSender(u, v);
        send("pointermove");
        send("mousemove");
        send("pointerdown");
        send("mousedown");
        try {
          await wait(35);
        } finally {
          send("pointerup");
          send("mouseup");
        }
        check();
        send("click");
        await wait(20);
      }
      missing = await pendingPixels(list, [60, 100, 180]);
    }
    if (missing.length) {
      const [, u, v] = missing[0];
      throw Error(
        tr(16) +
          " · " +
          missing.length +
          " — (" +
          Math.ceil(u * 64) +
          ", " +
          Math.ceil(v * 64) +
          ")",
      );
    }
  }
  function pointSender(u, v) {
    const r = c.getBoundingClientRect(),
      x = r.left + u * r.width,
      y = r.top + v * r.height;
    return (type) => {
      const down = type.endsWith("down"),
        Ctor = type.startsWith("pointer") ? PointerEvent : MouseEvent;
      c.dispatchEvent(
        new Ctor(type, {
          view: window,
          bubbles: true,
          cancelable: true,
          composed: true,
          clientX: x,
          clientY: y,
          buttons: down ? 1 : 0,
          button: 0,
          pointerId: 1,
          pointerType: "mouse",
          isPrimary: true,
          detail: 1,
        }),
      );
    };
  }
  function tap(u, v) {
    const send = pointSender(u, v);
    for (const type of [
      "pointermove",
      "mousemove",
      "pointerdown",
      "mousedown",
      "pointerup",
      "mouseup",
      "click",
    ])
      send(type);
  }
  $("stop").onclick = () => {
    stop = true;
  };
  $("go").onclick = () => draw(false);
  $("test").onclick = () => draw(true);
  async function draw(test) {
    if (running || !points.length) return;
    const delay = Number($("delay").value) || 0;
    running = true;
    stop = false;
    drag = null;
    $("options").disabled = $("test").disabled = $("go").disabled = true;
    $("stop").disabled = false;
    let last = -1,
      i = !test && tested ? 1 : 0;
    bar.max = points.length;
    bar.value = i;
    bar.hidden = test;
    say(test ? "" : tr(22));
    if (!test) bar.parentElement.scrollTop = bar.parentElement.scrollHeight;
    try {
      if (!test) {
        await wait(35);
        check();
      }
      await choose(btn("Lápis"));
      await choose(btn("1 px"));
      await choose(btn("Espelhar"), false);
      if (!test && !delay) {
        if (points.length >= 64) await smartPass(points);
        check();
        await fast(points);
        tested = false;
        say(stop ? tr(13) : tr(15));
        return;
      }
      let start = performance.now();
      for (; i < (test ? 1 : points.length) && !stop; i++) {
        const [k, u, v] = points[i];
        if (k !== last) {
          await choose(colors[k].el);
          last = k;
          c.focus({ preventScroll: true });
        }
        guard(k);
        tap(u, v);
        await Promise.resolve();
        if (delay || performance.now() - start >= 10 || i % 64 === 63) {
          bar.value = i + 1;
          if (delay && i + 1 < points.length && !test) {
            const until = performance.now() + delay;
            while (!stop && performance.now() < until)
              await wait(Math.min(40, until - performance.now()));
          } else await wait(0);
          start = performance.now();
        }
      }
      if (!test && !stop && readPixels()) await verifyDrawing(points);
      tested = test && !stop;
      say(
        stop
          ? tr(13)
          : test
            ? tr(14) +
              " (" +
              Math.ceil(points[0][1] * 64) +
              ", " +
              Math.ceil(points[0][2] * 64) +
              ")"
            : tr(15),
      );
    } catch (err) {
      tested = false;
      say(err.message);
    } finally {
      bar.hidden = true;
      running = false;
      $("options").disabled = $("test").disabled = $("go").disabled = false;
      $("stop").disabled = true;
    }
  }
  const dict = [
    [
      "Escolher imagem",
      "Trocar imagem",
      "Zoom",
      "Intervalo",
      "Testar",
      "Desenhar",
      "Parar",
      "Fechar",
      "Arraste para recortar",
      "Abra o editor de brasão e reabra a extensão.",
      "Recorte vazio.",
      "Erro ao abrir imagem.",
      "Confira os controles do editor.",
      "Interrompido.",
      "Confira o pixel",
      "Concluído. Não esqueça de enviar para aprovação.",
      "Pixels com cor diferente",
      "Escudo",
      "Estandarte",
      "Idioma",
      "Detalhe",
      "Misturar tons",
      "Desenhando… Mantenha esta aba ativa e o editor aberto até terminar.",
    ],
    [
      "Choose image",
      "Change image",
      "Zoom",
      "Delay",
      "Test",
      "Draw",
      "Stop",
      "Close",
      "Drag to crop",
      "Open the crest editor and reopen the extension.",
      "Empty crop.",
      "Cannot open image.",
      "Check the editor controls.",
      "Stopped.",
      "Check pixel",
      "Done. Remember to submit for approval.",
      "Color mismatches",
      "Shield",
      "Banner",
      "Language",
      "Detail",
      "Blend shades",
      "Drawing… Keep this tab active and the editor open until finished.",
    ],
    [
      "Bild wählen",
      "Bild wechseln",
      "Zoom",
      "Intervall",
      "Test",
      "Zeichnen",
      "Stopp",
      "Schließen",
      "Zum Zuschneiden ziehen",
      "Wappeneditor und dann Erweiterung öffnen.",
      "Leerer Ausschnitt.",
      "Bild nicht lesbar.",
      "Werkzeuge prüfen.",
      "Gestoppt.",
      "Pixel prüfen",
      "Fertig. Vergiss nicht, das Wappen zur Genehmigung einzureichen.",
      "Farbabweichungen",
      "Schild",
      "Banner",
      "Sprache",
      "Details",
      "Töne mischen",
      "Zeichnen… Lass diesen Tab aktiv und den Editor geöffnet.",
    ],
    [
      "选择图片",
      "更换图片",
      "缩放",
      "间隔",
      "测试",
      "绘制",
      "停止",
      "关闭",
      "拖动裁剪",
      "打开徽章编辑器后重新打开扩展。",
      "裁剪区域为空。",
      "无法打开图片。",
      "请检查绘图工具。",
      "已停止。",
      "检查像素",
      "已完成。 别忘了提交审核。",
      "颜色不匹配的像素",
      "盾牌",
      "旗帜",
      "语言",
      "细节",
      "混合色调",
      "正在绘制，请保持此标签页处于活动状态并保持编辑器打开。",
    ],
    [
      "Choisir une image",
      "Changer d’image",
      "Zoom",
      "Délai",
      "Tester",
      "Tracer",
      "Arrêter",
      "Fermer",
      "Glisser pour recadrer",
      "Ouvrez l’éditeur de blason puis relancez l’extension.",
      "Zone vide.",
      "Image illisible.",
      "Vérifiez les outils.",
      "Arrêté.",
      "Vérifiez le pixel",
      "Terminé. Pensez à envoyer le blason pour approbation.",
      "Pixels de couleur différente",
      "Bouclier",
      "Bannière",
      "Langue",
      "Détail",
      "Mélanger les tons",
      "Dessin en cours… Gardez cet onglet actif et l’éditeur ouvert.",
    ],
    [
      "Выбрать изображение",
      "Сменить изображение",
      "Масштаб",
      "Пауза",
      "Тест",
      "Рисовать",
      "Стоп",
      "Закрыть",
      "Перетащите для обрезки",
      "Откройте редактор герба и заново откройте расширение.",
      "Пустая область.",
      "Ошибка чтения.",
      "Проверьте инструменты.",
      "Остановлено.",
      "Проверьте пиксель",
      "Готово. Не забудьте отправить герб на одобрение.",
      "Несовпадения цвета",
      "Щит",
      "Знамя",
      "Язык",
      "Детали",
      "Смешать тона",
      "Идёт рисование. Оставьте вкладку активной и не закрывайте редактор.",
    ],
    [
      "Chọn ảnh",
      "Đổi ảnh",
      "Thu phóng",
      "Độ trễ",
      "Thử",
      "Vẽ",
      "Dừng",
      "Đóng",
      "Kéo để cắt",
      "Mở trình sửa huy hiệu rồi mở lại tiện ích.",
      "Vùng trống.",
      "Không mở được ảnh.",
      "Kiểm tra công cụ.",
      "Đã dừng.",
      "Kiểm tra điểm ảnh",
      "Hoàn tất. Đừng quên gửi để phê duyệt.",
      "Điểm ảnh khác màu",
      "Khiên",
      "Cờ",
      "Ngôn ngữ",
      "Chi tiết",
      "Trộn màu",
      "Đang vẽ… Giữ thẻ này hoạt động và không đóng trình chỉnh sửa.",
    ],
    [
      "Elegir imagen",
      "Cambiar imagen",
      "Zoom",
      "Intervalo",
      "Probar",
      "Dibujar",
      "Parar",
      "Cerrar",
      "Arrastra para recortar",
      "Abre el editor de emblemas y vuelve a abrir la extensión.",
      "Recorte vacío.",
      "No se pudo abrir la imagen.",
      "Revisa las herramientas.",
      "Detenido.",
      "Revisa el píxel",
      "Listo. No olvides enviarlo para su aprobación.",
      "Píxeles de otro color",
      "Escudo",
      "Estandarte",
      "Idioma",
      "Detalle",
      "Mezclar tonos",
      "Dibujando… Mantén esta pestaña activa y el editor abierto hasta terminar.",
    ],
    [
      "Elegir imagen",
      "Cambiar imagen",
      "Zoom",
      "Intervalo",
      "Probar",
      "Dibujar",
      "Parar",
      "Cerrar",
      "Arrastra para recortar",
      "Abre el editor de blasones y vuelve a abrir la extensión.",
      "Recorte vacío.",
      "No se pudo abrir la imagen.",
      "Comprueba las herramientas.",
      "Detenido.",
      "Comprueba el píxel",
      "Listo. No olvides enviarlo para su aprobación.",
      "Píxeles de otro color",
      "Escudo",
      "Estandarte",
      "Idioma",
      "Detalle",
      "Mezclar tonos",
      "Dibujando… Mantén esta pestaña activa y el editor abierto hasta terminar.",
    ],
    [
      "画像を選択",
      "画像を変更",
      "ズーム",
      "間隔",
      "テスト",
      "描画",
      "停止",
      "閉じる",
      "ドラッグして切り抜く",
      "紋章エディターで拡張機能を開き直してください。",
      "範囲が空です。",
      "画像を開けません。",
      "ツールを確認してください。",
      "停止しました。",
      "ピクセルを確認",
      "完了。 承認申請をお忘れなく。",
      "色が異なるピクセル",
      "盾",
      "旗",
      "言語",
      "細かさ",
      "色を混ぜる",
      "描画中です。完了までこのタブを表示し、エディターを開いたままにしてください。",
    ],
    [
      "Resim seç",
      "Resmi değiştir",
      "Yakınlaştır",
      "Aralık",
      "Dene",
      "Çiz",
      "Durdur",
      "Kapat",
      "Kırpmak için sürükle",
      "Arma düzenleyicisini açıp uzantıyı yeniden açın.",
      "Boş alan.",
      "Resim açılamadı.",
      "Araçları kontrol edin.",
      "Durduruldu.",
      "Pikseli kontrol et",
      "Tamamlandı. Onaya göndermeyi unutmayın.",
      "Farklı renkli pikseller",
      "Kalkan",
      "Sancak",
      "Dil",
      "Ayrıntı",
      "Tonları karıştır",
      "Çiziliyor… Bitene kadar bu sekmeyi etkin ve düzenleyiciyi açık tutun.",
    ],
  ];
  const menu = $("langs"),
    opts = [...menu.children],
    trigger = $("language");
  const tags = opts.map((o) =>
    o.querySelector(".ls-tag").textContent.trim().toLowerCase(),
  );
  let lang = 0;
  const tr = (i) => dict[lang][i];
  function setLang(i) {
    lang = i;
    menu.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    opts.forEach((o, j) => {
      o.setAttribute("aria-selected", String(i === j));
      o.tabIndex = i === j ? 0 : -1;
    });
    const opt = opts[i];
    trigger.replaceChildren(
      opt.querySelector(".ls-flag").cloneNode(true),
      opt.querySelector(".ls-name").textContent,
      " ▾",
    );
    menu.setAttribute("aria-label", tr(19));
    trigger.title = tr(19);
    $("pickLabel").textContent = tr(0);
    $("swap").textContent = tr(1);
    $("zoom").parentElement.firstChild.textContent = tr(2);
    $("delay").parentElement.firstChild.textContent = tr(3);
    ["test", "go", "stop"].forEach((id, j) => ($(id).textContent = tr(j + 4)));
    $("close").setAttribute("aria-label", tr(7));
    p.title = tr(8);
    $("detail").parentElement.firstChild.textContent = tr(20);
    $("mix").parentElement.firstChild.textContent = tr(21);
    models.forEach(({ out }, j) => {
      out.title = tr(j < 3 ? 17 : 18) + " " + ((j % 3) + 1);
      out.setAttribute("aria-label", out.title);
    });
    if (running && !bar.hidden) say(tr(22));
    else if ($("info").textContent)
      say($("options").disabled && !running ? tr(9) : "");
  }
  function hide() {
    menu.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
  }
  trigger.onclick = () => {
    if (!menu.hidden) return hide();
    menu.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    opts[lang].focus();
  };
  opts.forEach((o, i) => {
    o.onclick = () => {
      setLang(i);
      helpLabel();
      trigger.focus();
    };
    o.onkeydown = (e) => {
      if (["Enter", " "].includes(e.key)) o.click();
      else if (e.key === "Escape") {
        hide();
        trigger.focus();
      } else if (["ArrowUp", "ArrowDown"].includes(e.key))
        opts[(i + (e.key === "ArrowUp" ? 10 : 1)) % 11].focus();
      else return;
      e.preventDefault();
    };
  });
  root.addEventListener("focusout", (e) => {
    if (!menu.contains(e.relatedTarget) && e.relatedTarget !== trigger) hide();
  });
  root.addEventListener("pointerdown", (e) => {
    if (!menu.contains(e.target) && !trigger.contains(e.target)) hide();
  });
  setLang(tags.indexOf(currentLanguage));
  const guideText = [
    [
      "Tour rápido",
      "Pular",
      "Voltar",
      "Próximo",
      "Entendi",
      "Escolha uma imagem do seu dispositivo. Ela é convertida para as cores do jogo. Neste tour, vamos usar um exemplo.",
      "Arraste a imagem e use a roda do mouse para ajustar o zoom. Reduza o detalhe para criar blocos maiores ou misture tons para simular mais cores.",
      "Confira o recorte nos escudos e estandartes antes de desenhar. As prévias são aproximadas.",
      "Deixe em 0 ms para desenhar rápido. Teste um pixel antes de desenhar tudo. Mantenha a aba ativa e, no fim, envie para aprovação.",
    ],
    [
      "Quick tour",
      "Skip",
      "Back",
      "Next",
      "Done",
      "Choose an image from your device. It will use the game’s colors. This tour uses a sample.",
      "Drag to crop and scroll to zoom. Lower detail for larger pixels or blend shades to simulate more colors.",
      "Check the crop on shields and banners. These previews are approximate.",
      "Use 0 ms for speed. Test one pixel first. Keep the tab active while drawing, then submit for approval.",
    ],
    [
      "Kurztour",
      "Überspringen",
      "Zurück",
      "Weiter",
      "Fertig",
      "Wähle ein Bild. Die Farben werden ans Spiel angepasst. Hier siehst du ein Beispiel.",
      "Ziehe das Bild und zoome mit dem Mausrad. Weniger Details ergeben größere Pixel. Mische Töne für mehr Farben.",
      "Prüfe den Ausschnitt auf Schilden und Bannern. Die Vorschau ist eine Annäherung.",
      "0 ms ist am schnellsten. Teste einen Pixel. Lass den Tab aktiv und reiche das Bild danach zur Genehmigung ein.",
    ],
    [
      "快速指南",
      "跳过",
      "上一步",
      "下一步",
      "完成",
      "选择本地图片，自动转换为游戏颜色。这里使用示例图。",
      "拖动裁剪，滚轮缩放。降低细节可放大色块，混合色调可模拟更多颜色。",
      "预览盾牌和旗帜上的裁剪效果，仅供参考。",
      "0 毫秒最快。先测试一个像素。绘制时保持标签页处于活动状态，完成后提交审核。",
    ],
    [
      "Visite rapide",
      "Passer",
      "Retour",
      "Suite",
      "Terminer",
      "Choisissez une image. Ses couleurs seront adaptées au jeu. Voici un exemple.",
      "Glissez pour recadrer et zoomez avec la molette. Réduisez le détail pour agrandir les pixels ou mélangez les tons.",
      "Vérifiez le cadrage sur les boucliers et les bannières. Les aperçus sont approximatifs.",
      "0 ms est le plus rapide. Testez un pixel. Gardez cet onglet actif puis envoyez le dessin pour approbation.",
    ],
    [
      "Краткий тур",
      "Пропустить",
      "Назад",
      "Далее",
      "Готово",
      "Выберите изображение. Цвета подстроятся под палитру игры. Здесь показан пример.",
      "Перетаскивайте картинку и меняйте масштаб колёсиком. Уменьшите детализацию для крупных пикселей или смешайте тона.",
      "Проверьте кадрирование на щитах и знамёнах. Вид приблизительный.",
      "0 мс — самый быстрый режим. Проверьте один пиксель. Оставьте вкладку активной, затем отправьте герб на одобрение.",
    ],
    [
      "Hướng dẫn nhanh",
      "Bỏ qua",
      "Quay lại",
      "Tiếp",
      "Xong",
      "Chọn ảnh trên thiết bị. Màu sẽ khớp với bảng màu của trò chơi. Đây là ảnh mẫu.",
      "Kéo để cắt và cuộn để thu phóng. Giảm chi tiết để tạo ô lớn hoặc trộn màu để mô phỏng thêm sắc độ.",
      "Xem trước ảnh trên khiên và cờ. Kết quả thực tế có thể khác.",
      "0 ms là nhanh nhất. Thử một điểm ảnh. Giữ thẻ hoạt động khi vẽ rồi gửi để phê duyệt.",
    ],
    [
      "Guía rápida",
      "Omitir",
      "Atrás",
      "Siguiente",
      "Listo",
      "Elige una imagen. Se adaptará a los colores del juego. Aquí usamos un ejemplo.",
      "Arrastra para recortar y usa la rueda para el zoom. Baja el detalle para ampliar los píxeles o mezcla tonos.",
      "Revisa el recorte en escudos y estandartes. Las vistas previas son aproximadas.",
      "0 ms es lo más rápido. Prueba un píxel. Mantén la pestaña activa y al terminar envía el diseño para su aprobación.",
    ],
    [
      "Guía rápida",
      "Omitir",
      "Atrás",
      "Siguiente",
      "Listo",
      "Elige una imagen. Se adaptará a los colores del juego. Aquí usamos un ejemplo.",
      "Arrastra para recortar y usa la rueda para el zoom. Baja el detalle para ampliar los píxeles o mezcla tonos.",
      "Revisa el recorte en escudos y estandartes. Las vistas previas son aproximadas.",
      "0 ms es lo más rápido. Prueba un píxel. Mantén la pestaña activa y al terminar envía el diseño para su aprobación.",
    ],
    [
      "クイックガイド",
      "スキップ",
      "戻る",
      "次へ",
      "完了",
      "画像を選ぶとゲームの色に変換されます。ここではサンプルを使います。",
      "ドラッグで位置を調整し、ホイールで拡大縮小します。細かさを下げると大きなドットになり、混色で色合いを増やせます。",
      "盾と旗で切り抜きを確認します。プレビューは目安です。",
      "0 ms が最速です。まず1ピクセルをテストします。描画中はタブを開いたままにし、完了後に承認を申請してください。",
    ],
    [
      "Hızlı tur",
      "Atla",
      "Geri",
      "İleri",
      "Bitti",
      "Bir resim seçin. Renkler oyuna uyarlanır. Turda örnek bir resim kullanılır.",
      "Kırpmak için sürükleyin, yakınlaştırmak için tekerleği kullanın. Büyük pikseller için ayrıntıyı azaltın veya tonları karıştırın.",
      "Kalkan ve sancaklardaki yaklaşık görünümü kontrol edin.",
      "En hızlı ayar 0 ms. Bir piksel deneyin. Çizim sırasında sekmeyi etkin tutun ve bitince onaya gönderin.",
    ],
  ];
  detect();
  loadModels();
  setLang(lang);
  if ($("options").disabled) host.dataset.failed = "1";
  const help = $("help"),
    guide = $("guide"),
    card = $("card"),
    main = root.querySelector("main");
  let step = 0,
    savedScroll = 0,
    previousFocus,
    guideDone = false;
  function helpLabel() {
    help.title = guideText[lang][0];
    help.setAttribute("aria-label", help.title);
  }
  function finishGuide() {
    if (!guide.open) return;
    guideDone = true;
    guide.close();
    window.removeEventListener("resize", placeGuide);
    if (!img) {
      $("crop").hidden = true;
      $("upload").hidden = false;
    }
    main.scrollTop = savedScroll;
    chrome.storage.local.set({ tourSeen: true }).catch(() => {});
    (previousFocus || help).focus({ preventScroll: true });
  }
  function placeGuide() {
    if (!guide.open) return;
    const group = [
      [img ? $("swap") : $("upload")],
      [p, $("mix").parentElement],
      [$("models")],
      [$("delay").parentElement, root.querySelector("footer")],
    ][step];
    const bounds = main.getBoundingClientRect();
    const first = group[0],
      last = group[group.length - 1];
    main.scrollTop +=
      (first.getBoundingClientRect().top +
        last.getBoundingClientRect().bottom -
        bounds.top -
        bounds.bottom) /
      2;
    const a = first.getBoundingClientRect(),
      b = last.getBoundingClientRect();
    const left = Math.min(a.left, b.left) - 4,
      right = Math.max(a.right, b.right) + 4;
    const top = Math.max(a.top, bounds.top) - 4,
      bottom = Math.min(b.bottom, bounds.bottom) + 4;
    Object.assign($("spot").style, {
      left: left + "px",
      top: top + "px",
      width: right - left + "px",
      height: bottom - top + "px",
    });
    const w = card.offsetWidth,
      h = card.offsetHeight;
    const side = left > w + 34;
    const x = side ? left - w - 20 : (innerWidth - w) / 2;
    const y = side
      ? (top + bottom - h) / 2
      : top > h + 25
        ? top - h - 14
        : bottom + 14;
    card.style.left = Math.max(8, x) + "px";
    card.style.top = Math.max(8, Math.min(innerHeight - h - 10, y)) + "px";
  }
  function showStep(i) {
    if (i > 3) return finishGuide();
    step = Math.max(0, i);
    const t = guideText[lang];
    $("crop").hidden = !img && step === 0;
    $("upload").hidden = !$("crop").hidden;
    $("tourTitle").textContent = t[0] + "  ·  " + (step + 1) + "/4";
    $("tips").textContent = t[5 + step];
    $("skipTour").textContent = t[1];
    $("backTour").textContent = t[2];
    $("backTour").hidden = !step;
    $("nextTour").textContent = t[step === 3 ? 4 : 3];
    placeGuide();
    $("nextTour").focus({ preventScroll: true });
  }
  function beginGuide() {
    if (running || guide.open || $("options").disabled || !host.isConnected)
      return;
    hide();
    savedScroll = main.scrollTop;
    previousFocus = root.activeElement;
    if (!img) {
      const ctx = p.getContext("2d");
      ctx.fillStyle = "#152249";
      ctx.fillRect(0, 0, 64, 64);
      const tiles = [
        "01110001110",
        "12221012221",
        "12322122221",
        "12222222221",
        "01222222210",
        "00122222100",
        "00012221000",
        "00001210000",
        "00000100000",
      ];
      tiles.forEach((line, y) =>
        [...line].forEach((v, x) => {
          if (+v) {
            ctx.fillStyle = ["", "#f0d68c", "#ce4741", "#fff4dc"][+v];
            ctx.fillRect(10 + x * 4, 14 + y * 4, 4, 4);
          }
        }),
      );
      previews();
    }
    skin(card, editor.closest(".qw-window"));
    const primary = editor.querySelector(
      ".li-ce-side .qw-btn.is-primary:not(:disabled)",
    );
    if (primary) {
      skin($("nextTour"), primary);
      $("nextTour").style.color = getComputedStyle(primary).color;
    }
    const font = getComputedStyle(root.querySelector("section")).fontFamily;
    guide.style.fontFamily = font;
    card.style.fontFamily = font;
    guide.showModal();
    showStep(0);
    window.addEventListener("resize", placeGuide);
    document.fonts.ready.then(placeGuide);
  }
  help.onclick = beginGuide;
  $("skipTour").onclick = finishGuide;
  $("backTour").onclick = () => showStep(step - 1);
  $("nextTour").onclick = () => showStep(step + 1);
  guide.oncancel = (e) => {
    e.preventDefault();
    finishGuide();
  };
  guide.onkeydown = (e) => {
    if (["ArrowLeft", "ArrowRight", "Escape"].includes(e.key)) {
      e.preventDefault();
      e.stopPropagation();
      if (e.key === "Escape") finishGuide();
      else showStep(step + (e.key === "ArrowRight" ? 1 : -1));
    }
  };
  helpLabel();
  host.restore = (current, tag) => {
    if (
      !current ||
      current !== c ||
      colors.length !== 32 ||
      colors.some((color) => !color.el.isConnected)
    )
      return false;
    if (!guide.open) present();
    host.syncLanguage(tag);
    if (!guide.open && !running) {
      hide();
      main.scrollTop = 0;
    }
    return true;
  };
  host.syncLanguage = (tag) => {
    const i = tags.indexOf(tag);
    if (i < 0 || i === lang) return;
    setLang(i);
    helpLabel();
    if (guide.open) showStep(step);
  };
  chrome.storage.local.get("tourSeen").then(({ tourSeen }) => {
    helpLabel();
    if (
      host.isConnected &&
      !tourSeen &&
      !guideDone &&
      !img &&
      !host.dataset.failed
    )
      beginGuide();
  });
})();
