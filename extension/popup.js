(async () => {
  const msg = document.getElementById("msg");
  const { gameLanguage } = await chrome.storage.local.get("gameLanguage");
  const key = (gameLanguage || "en").toLowerCase().split("-")[0];
  document.documentElement.lang = key;
  const closeButton = document.querySelector("button");
  closeButton.onclick = () => window.close();
  closeButton.setAttribute(
    "aria-label",
    {
      pt: "Fechar",
      de: "Schließen",
      es: "Cerrar",
      ja: "閉じる",
      zh: "关闭",
      ru: "Закрыть",
      fr: "Fermer",
      vi: "Đóng",
      tr: "Kapat",
    }[key] || "Close",
  );
  const label =
    {
      pt: "Abra o Legends Idle",
      de: "Legends Idle öffnen",
      fr: "Ouvrir Legends Idle",
      zh: "打开 Legends Idle",
      ru: "Открыть Legends Idle",
      es: "Abrir Legends Idle",
      vi: "Mở Legends Idle",
      ja: "Legends Idle を開く",
      tr: "Legends Idle oyununu aç",
    }[key] || "Open Legends Idle";
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!/^https:\/\/(www\.)?legendsidle\.lol(?:\/|$)/i.test(tab?.url || "")) {
    const a = document.createElement("a");
    a.href = "https://legendsidle.lol/";
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = label;
    msg.replaceChildren(a);
    return;
  }
  try {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["panel.js"],
    });
    window.close();
  } catch {
    msg.textContent =
      key === "pt"
        ? "Recarregue o jogo e tente novamente."
        : "Reload the game and try again.";
  }
})();
