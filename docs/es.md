![Legends Idle Banner Designer](banner.png)

**Guías** · [🇺🇸 English](../README.md) · [🇧🇷 Português](pt.md) · [🇲🇽 🇪🇸 Español](es.md)

# Legends Idle Banner Designer

Convierte una imagen en un **escudo de 64 × 64 píxeles** con los 32 colores del juego. Comprueba el recorte y prueba un píxel antes de dibujar. Tú decides si lo envías para aprobación.

**[Descargar extensión ZIP](https://github.com/fabriciopereiradiniz/legends-idle-banner-designer/releases/latest/download/Legends-Idle-Banner-Designer.zip)** · [Todas las versiones](https://github.com/fabriciopereiradiniz/legends-idle-banner-designer/releases)
**Idiomas de la extensión (11)**

🇧🇷 Português · 🇺🇸 English · 🇩🇪 Deutsch · 🇨🇳 中文 · 🇫🇷 Français · 🇷🇺 Русский  
🇻🇳 Tiếng Việt · 🇲🇽 Español LATAM · 🇪🇸 Español España · 🇯🇵 日本語 · 🇹🇷 Türkçe


**Proyecto independiente.** Sin relación con Riot Games, League of Legends ni el equipo de Legends Idle. Las marcas y los materiales de terceros pertenecen a sus respectivos titulares. [Licencia y avisos](../LICENSE).

Herramienta no oficial para ordenador. Consulta las reglas del juego y usa imágenes que tengas permiso para utilizar. Los GIF muestran ejemplos ilustrativos.

## Instalación

1. En **Assets**, descarga **Legends-Idle-Banner-Designer.zip**. Los archivos “Source code” incluyen todo el repositorio.
2. En Windows, haz clic derecho en el ZIP y selecciona **Extraer todo**. En macOS, haz doble clic. Guarda la carpeta en un lugar fijo como Documentos.
3. Pega la dirección de tu navegador en la barra de direcciones y activa el **Modo de desarrollador**.
4. Pulsa **Cargar sin empaquetar** y elige la carpeta que contiene **manifest.json**. Si descargaste el código fuente, elige la subcarpeta **extension**.
5. Fija el icono de la criatura azul desde el menú de extensiones. Recarga el juego si ya estaba abierto.

| Navegador | Dirección |
|---|---|
| [Google Chrome](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world) | `chrome://extensions/` |
| [Microsoft Edge](https://learn.microsoft.com/en-us/microsoft-edge/extensions-chromium/getting-started/part1-simple-extension) | `edge://extensions/` |
| [Opera](https://help.opera.com/en/extensions/testing/) | `opera:extensions` |
| Brave | `brave://extensions/` |

Chrome, Edge y Opera siguen su orden de uso mundial en ordenadores en noviembre de 2026. Brave aparece aparte sin clasificación. [Statcounter](https://gs.statcounter.com/browser-market-share/desktop).

![Instalación ilustrada en Chrome](install-es.gif)

## Uso

1. Abre [Legends Idle](https://legendsidle.lol/) y pulsa el icono de la extensión. Si hace falta, abre **Clan → Escudo** y vuelve a pulsarlo. Necesitas permiso para editar.
2. Elige un PNG, JPEG, WebP o GIF estático. Arrastra para recortar y usa la rueda para acercar o alejar. Los píxeles transparentes conservan el dibujo anterior.
3. Baja **Detalle** para obtener bloques más grandes o activa **Mezclar tonos** para simular colores intermedios. Las vistas previas son aproximadas.
4. **Probar** pinta un píxel real. Pulsa **Dibujar** cuando estés listo. Con **0 ms** se seleccionan automáticamente el cubo y los lápices de 4, 2 y 1 px. Un intervalo positivo usa el lápiz de 1 px.
5. Mantén la pestaña activa. **Parar** o **Esc** detiene el dibujo sin deshacer lo pintado. Revisa el resultado y envíalo para aprobación en el juego.

![Guía ilustrada del editor](use-es.gif)

## Ayuda y privacidad

- Si no encuentras manifest.json, extrae el archivo. Si ves README.md, entra en extension.
- Si faltan píxeles, aumenta el intervalo. Pulsa **?** para repetir la guía.
- Para actualizar, sustituye los archivos en la misma carpeta, pulsa **Recargar** en el gestor de extensiones y actualiza el juego.
- La conversión es local. El juego recibe los trazos. **activeTab** y **scripting** abren el panel en el juego al pulsar el icono. **storage** guarda el idioma y el estado de la guía. La versión pública usa un icono y una ventana propios y no incluye fuentes ni texturas del juego.
