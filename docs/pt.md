![Legends Idle Banner Designer](banner.png)

**Guias** · [🇺🇸 English](../README.md) · [🇧🇷 Português](pt.md) · [🇲🇽 🇪🇸 Español](es.md)

# Legends Idle Banner Designer

Transforme uma imagem em um brasão de **64 × 64 pixels** com as **32 cores do jogo**. Confira o recorte, teste um pixel e acompanhe o desenho. Só você envia o resultado para aprovação.

**[Baixar a extensão em ZIP](https://github.com/fabriciopereiradiniz/legends-idle-banner-designer/releases/latest/download/Legends-Idle-Banner-Designer.zip)** · [Todas as versões](https://github.com/fabriciopereiradiniz/legends-idle-banner-designer/releases)
**Idiomas da extensão (11)**

🇧🇷 Português · 🇺🇸 English · 🇩🇪 Deutsch · 🇨🇳 中文 · 🇫🇷 Français · 🇷🇺 Русский  
🇻🇳 Tiếng Việt · 🇲🇽 Español LATAM · 🇪🇸 Español España · 🇯🇵 日本語 · 🇹🇷 Türkçe


**Projeto independente.** Sem vínculo com a Riot Games, League of Legends ou a equipe de Legends Idle. Marcas e materiais de terceiros pertencem aos respectivos titulares. [Licença e créditos](../LICENSE).

Ferramenta para computador. Confira as regras do jogo e use imagens que você tenha autorização para usar. Os GIFs são ilustrações do processo.

## 1. Baixar e instalar

1. Clique em **Baixar a extensão em ZIP**. Na página de uma versão, abra **Assets** e escolha **Legends-Idle-Banner-Designer.zip**. Os arquivos “Source code” incluem o repositório inteiro.
2. No Windows, clique com o botão direito no ZIP e escolha **Extrair tudo**. No macOS, clique duas vezes. Guarde a pasta em um local fixo, como Documentos.
3. Copie o endereço do seu navegador da tabela abaixo e cole na barra de endereços. Ative **Modo do desenvolvedor**.
4. Clique em **Carregar sem compactação** ou **Carregar extensão descompactada**. Escolha a pasta onde você vê **manifest.json**. Se baixou o código-fonte, entre na subpasta **extension**.
5. Abra o menu de extensões na barra do navegador e fixe o ícone da criatura azul com um pincel. Se o jogo já estiver aberto, recarregue a página.

| Navegador | Endereço |
|---|---|
| [Google Chrome](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world) | `chrome://extensions/` |
| [Microsoft Edge](https://learn.microsoft.com/en-us/microsoft-edge/extensions-chromium/getting-started/part1-simple-extension) | `edge://extensions/` |
| [Opera](https://help.opera.com/en/extensions/testing/) | `opera:extensions` |
| Brave | `brave://extensions/` |

Chrome, Edge e Opera seguem a ordem de uso mundial no desktop entre esses três em novembro de 2026. O Brave aparece à parte, sem posição atribuída. [Statcounter](https://gs.statcounter.com/browser-market-share/desktop).

![Instalação ilustrada no Chrome](install-pt.gif)

## 2. Criar seu brasão

1. Entre no [Legends Idle](https://legendsidle.lol/) e clique no ícone da extensão. Se o editor não abrir, entre em **Clã → Escudo** e clique novamente. Você precisa ter acesso à edição.
2. Clique em **Escolher imagem**. Use PNG, JPEG, WebP ou GIF estático. Arraste para posicionar e role para dar zoom. As partes transparentes deixam o desenho anterior intacto.
3. Reduza **Detalhe** para formar blocos maiores. **Misturar tons** alterna cores da paleta. Confira as prévias aproximadas dos escudos e estandartes.
4. **Testar** pinta um pixel de verdade. Se estiver certo, clique em **Desenhar**. Com **0 ms**, a extensão escolhe entre balde e lápis de 4, 2 e 1 px. Um intervalo positivo usa o lápis de 1 px.
5. Mantenha a aba ativa. **Parar** ou **Esc** interrompe o desenho sem desfazer o que já foi pintado. Confira o resultado e clique em **Enviar para aprovação** no jogo.

![Uso ilustrado do editor](use-pt.gif)

## Dúvidas comuns

- **Não acho o manifest.json.** Extraia o ZIP e abra a pasta interna. Se vir README.md, entre em extension.
- **O desenho ficou incompleto.** Mantenha o jogo em primeiro plano, aumente o intervalo e tente novamente. O botão **?** repete o tour.
- **Como atualizo?** Extraia a versão nova na mesma pasta, substitua os arquivos, clique em **Recarregar** no gerenciador de extensões e atualize o jogo. Mantenha a pasta no computador.
- **Onde fica minha imagem?** A conversão ocorre no navegador. A extensão não envia o arquivo a um servidor próprio. O jogo recebe os comandos de desenho. O armazenamento local guarda o idioma e a conclusão do tour.

## Permissões e código

**activeTab** e **scripting** permitem abrir o painel ao clicar no ícone no domínio do jogo. **storage** guarda as duas preferências. A versão pública só mostra um link para o jogo quando usada em outro site.

O painel usa os estilos disponíveis no próprio jogo. O pacote usa o ícone da criatura azul e não inclui os arquivos de fonte nem as texturas do jogo. Os GIFs reproduzem o visual do painel para orientar a instalação e o uso.
