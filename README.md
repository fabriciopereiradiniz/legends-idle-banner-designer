![Legends Idle Banner Designer](docs/banner.png)

**Guides** · [🇺🇸 English](README.md) · [🇧🇷 Português](docs/pt.md) · [🇲🇽 🇪🇸 Español](docs/es.md)

# Legends Idle Banner Designer

Turn an image into a **64 × 64 clan crest** using the game's 32 colors. Preview the crop, test one pixel and watch the drawing. You decide whether to submit it.

**[Download extension ZIP](https://github.com/fabriciopereiradiniz/legends-idle-banner-designer/releases/latest/download/Legends-Idle-Banner-Designer.zip)** · [All releases](https://github.com/fabriciopereiradiniz/legends-idle-banner-designer/releases)
**Extension languages (11)**

🇧🇷 Português · 🇺🇸 English · 🇩🇪 Deutsch · 🇨🇳 中文 · 🇫🇷 Français · 🇷🇺 Русский  
🇻🇳 Tiếng Việt · 🇲🇽 Español LATAM · 🇪🇸 Español España · 🇯🇵 日本語 · 🇹🇷 Türkçe


**Independent project.** No affiliation with Riot Games, League of Legends or the Legends Idle team. All third-party assets and trademarks belong to their respective owners. [License and notices](LICENSE).

Unofficial desktop tool. Check the game rules and use artwork you have permission to use. The GIFs illustrate the steps.

## Install

1. Download **Legends-Idle-Banner-Designer.zip** under **Assets** on the release page. The “Source code” downloads include the full repository.
2. Right-click the ZIP and select **Extract all** on Windows, or double-click it on macOS. Keep the extracted folder in a permanent location such as Documents.
3. Paste your browser's address from the table into its address bar. Enable **Developer mode**.
4. Choose **Load unpacked** and select the folder containing **manifest.json**. If you downloaded the source code, choose its **extension** subfolder.
5. Pin the blue creature icon in the extensions menu. Reload the game if it was already open.

| Browser | Address |
|---|---|
| [Google Chrome](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world) | `chrome://extensions/` |
| [Microsoft Edge](https://learn.microsoft.com/en-us/microsoft-edge/extensions-chromium/getting-started/part1-simple-extension) | `edge://extensions/` |
| [Opera](https://help.opera.com/en/extensions/testing/) | `opera:extensions` |
| Brave | `brave://extensions/` |

Chrome, Edge and Opera follow their worldwide desktop usage order in November 2026. Brave is listed separately without a ranking. [Statcounter](https://gs.statcounter.com/browser-market-share/desktop).

![Illustrated Chrome setup](docs/install-en.gif)

## Draw

1. Open [Legends Idle](https://legendsidle.lol/) and click the blue creature icon. If needed, open **Clan → Shield** and try again. You need editing access.
2. Choose a PNG, JPEG, WebP or still GIF. Drag to crop and scroll to zoom. Transparent areas preserve existing pixels.
3. Reduce **Detail** for larger blocks or use **Blend shades** to simulate intermediate colors. The shield and banner previews are approximate.
4. **Test** paints one real pixel. Click **Draw** when ready. At **0 ms** the extension selects the bucket and 4, 2 or 1 px pencils automatically. A positive delay uses the 1 px pencil.
5. Keep the tab active. **Stop** or **Esc** interrupts drawing without undoing previous strokes. Review the result and submit it for approval in the game.

![Illustrated drawing guide](docs/use-en.gif)

## Help and privacy

- Missing manifest? Extract the archive first and select the directory containing manifest.json. If you see README.md, open extension.
- Missing pixels? Increase the delay and keep the game in front. **?** reopens the tour.
- To update, replace the files in the original folder, click **Reload** in the extensions manager and refresh the game.
- Conversion runs locally. The game receives drawing actions. **activeTab** and **scripting** open the panel on the game site when clicked. **storage** saves the game language and tour status. The public build uses a custom icon and popup. Game textures and fonts are not bundled.
