const translations = {
  en: {
    guide: "Guide",
    tag: "Unofficial desktop extension",
    download: "Download ZIP",
    how: "How to install",
    desc: "Turn an image into a clan crest. Crop it, preview it on shields and banners, then let the extension draw it in the game.",
    grid: "Pixel canvas",
    colors: "Game colors",
    langs: "Languages",
    install: "Install",
    use: "Draw",
    browser: "Browser",
    copy: "Copy",
    copied: "Copied!",
    select: "Select address",
    pause: "Pause GIF",
    play: "Play GIF",
    ex: "Example in Chrome",
    art: "Drawing a clan crest",
    releases: "All releases",
    license: "License",
    notice:
      "Independent community project. No affiliation with Riot Games, League of Legends or Legends Idle. All third-party rights belong to their respective owners.",
    setup: [
      "Download the ZIP and extract it to a permanent folder. Keep the folder after installation.",
      "Copy the address above into your browser’s address bar and press Enter. Enable Developer mode.",
      "Click Load unpacked. Select the extracted folder containing manifest.json.",
      "Pin the blue creature icon in the extensions menu and reload Legends Idle.",
    ],
    draw: [
      "Open Clan → Shield in Legends Idle and click the blue creature icon. You need editing access.",
      "Choose your image. Drag to crop and scroll to zoom. Check the shield and banner previews.",
      "Test paints one real pixel. Choose Draw to continue. At 0 ms the extension picks the tools automatically.",
      "Keep the tab active. Stop or Esc interrupts drawing without undoing existing strokes. Review your crest and submit it for approval in the game.",
    ],
  },
  pt: {
    guide: "Guia",
    tag: "Extensão não oficial para computador",
    download: "Baixar ZIP",
    how: "Como instalar",
    desc: "Transforme sua imagem em um brasão de clã. Ajuste o recorte, veja como fica nos escudos e estandartes e deixe a extensão desenhar no jogo.",
    grid: "Tela em pixels",
    colors: "Cores do jogo",
    langs: "Idiomas",
    install: "Instalar",
    use: "Desenhar",
    browser: "Navegador",
    copy: "Copiar",
    copied: "Copiado!",
    select: "Selecione o endereço",
    pause: "Pausar GIF",
    play: "Ver GIF",
    ex: "Exemplo no Chrome",
    art: "Desenho do brasão no jogo",
    releases: "Todas as versões",
    license: "Licença",
    notice:
      "Projeto independente, sem vínculo com a Riot Games, League of Legends ou Legends Idle. Os direitos de terceiros pertencem aos respectivos titulares.",
    setup: [
      "Baixe o ZIP e extraia tudo em uma pasta fixa. Mantenha essa pasta no computador após a instalação.",
      "Cole o endereço acima na barra de endereços do navegador e pressione Enter. Ative o Modo do desenvolvedor.",
      "Clique em Carregar sem compactação e selecione a pasta extraída que contém o arquivo manifest.json.",
      "Fixe o ícone da criatura azul no menu de extensões e recarregue o Legends Idle.",
    ],
    draw: [
      "Abra Clã → Escudo no Legends Idle e clique no ícone da criatura azul. Você precisa ter permissão para editar o brasão.",
      "Escolha uma imagem. Arraste para recortar e use a roda do mouse para ajustar o zoom. Confira as prévias.",
      "Testar pinta um pixel de verdade. Clique em Desenhar para continuar. Com 0 ms, as ferramentas são escolhidas automaticamente.",
      "Mantenha a aba ativa. Parar ou Esc interrompe sem desfazer o desenho. Confira o resultado e envie para aprovação no jogo.",
    ],
  },
  es: {
    guide: "Guía",
    tag: "Extensión no oficial para ordenador",
    download: "Descargar ZIP",
    how: "Cómo instalar",
    desc: "Convierte una imagen en el escudo de tu clan. Ajusta el recorte, comprueba cómo queda en escudos y estandartes y deja que la extensión dibuje en el juego.",
    grid: "Lienzo en píxeles",
    colors: "Colores del juego",
    langs: "Idiomas",
    install: "Instalar",
    use: "Dibujar",
    browser: "Navegador",
    copy: "Copiar",
    copied: "¡Copiado!",
    select: "Selecciona la dirección",
    pause: "Pausar GIF",
    play: "Ver GIF",
    ex: "Ejemplo en Chrome",
    art: "Dibujo del escudo",
    releases: "Versiones",
    license: "Licencia",
    notice:
      "Proyecto independiente sin relación con Riot Games, League of Legends ni Legends Idle. Los derechos de terceros pertenecen a sus respectivos titulares.",
    setup: [
      "Descarga el ZIP y extrae los archivos en una carpeta fija. Consérvala después de instalar.",
      "Pega la dirección anterior en la barra del navegador y pulsa Enter. Activa el Modo de desarrollador.",
      "Pulsa Cargar sin empaquetar y elige la carpeta extraída que contiene manifest.json.",
      "Fija el icono de la criatura azul en el menú de extensiones y recarga Legends Idle.",
    ],
    draw: [
      "Abre Clan → Escudo en Legends Idle y pulsa el icono de la criatura azul. Necesitas permiso para editar.",
      "Elige una imagen. Arrastra para recortar y usa la rueda para el zoom. Revisa las vistas previas.",
      "Probar pinta un píxel real. Pulsa Dibujar para continuar. Con 0 ms, la extensión elige las herramientas automáticamente.",
      "Mantén la pestaña activa. Parar o Esc interrumpe el dibujo sin deshacer los trazos. Revisa el resultado y envíalo para aprobación en el juego.",
    ],
  },
};
const addresses = {
  chrome: "chrome://extensions/",
  edge: "edge://extensions/",
  opera: "opera:extensions",
  brave: "brave://extensions/",
};
const $ = (id) => document.getElementById(id);
const locale = navigator.language.split("-")[0];
$("lang").value = Object.hasOwn(translations, locale) ? locale : "en";
let mode = "install",
  playing = !matchMedia("(prefers-reduced-motion: reduce)").matches;
const words = () => translations[$("lang").value];
function video() {
  const image = $("demo"),
    t = words();
  image.alt = $("caption").textContent = mode === "install" ? t.ex : t.art;
  const src = mode + "-" + $("lang").value + ".gif";
  const poster = $("still");
  if (playing) {
    image.src = src;
    image.hidden = false;
    poster.hidden = true;
  } else {
    const ctx = poster.getContext("2d");
    poster.setAttribute("aria-label", image.alt);
    const snap = () => {
      if (!playing && image.getAttribute("src") === src) {
        ctx.drawImage(image, 0, 0);
        image.hidden = true;
        poster.hidden = false;
      }
    };
    if (image.getAttribute("src") === src && image.naturalWidth) snap();
    else {
      image.addEventListener("load", snap, { once: true });
      image.src = src;
    }
  }
  $("play").textContent = playing ? t.pause : t.play;
}
function render() {
  const t = words();
  document.documentElement.lang = $("lang").value;
  document
    .querySelectorAll("[data-t]")
    .forEach((el) => (el.textContent = t[el.dataset.t]));
  for (const id of ["install", "use"])
    $(id).setAttribute("aria-pressed", String(mode === id));
  $("browserTools").hidden = mode !== "install";
  $("steps").replaceChildren(
    ...(mode === "install" ? t.setup : t.draw).map((s) => {
      const li = document.createElement("li");
      li.textContent = s;
      return li;
    }),
  );
  video();
}
$("lang").onchange = render;
for (const id of ["install", "use"])
  $(id).onclick = () => {
    mode = id;
    render();
  };
document.querySelector(".secondary").onclick = () => {
  mode = "install";
  render();
};
$("browser").onchange = () => {
  $("address").textContent = addresses[$("browser").value];
  $("copy").textContent = words().copy;
};
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("address").textContent);
    $("copy").textContent = words().copied;
  } catch {
    const r = document.createRange();
    r.selectNodeContents($("address"));
    const s = getSelection();
    s.removeAllRanges();
    s.addRange(r);
    $("copy").textContent = words().select;
  }
  setTimeout(() => ($("copy").textContent = words().copy), 2200);
};
$("play").onclick = () => {
  playing = !playing;
  video();
};
render();
