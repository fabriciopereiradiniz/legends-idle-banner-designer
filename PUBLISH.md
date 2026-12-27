# Publicar manualmente no GitHub

## Primeira publicação

1. Crie um repositório em [github.com/new](https://github.com/new) com o nome **legends-idle-banner-designer** na conta **fabriciopereiradiniz**. Escolha Public para permitir downloads públicos. Deixe o repositório vazio.
2. Na página do repositório, escolha **uploading an existing file**. Arraste o conteúdo da pasta do projeto, incluindo **docs** e **extension**. README.md deve ficar na raiz. Não envie a pasta de trabalho do Codex, o pacote local PixelIdle nem o ZIP da release nessa etapa.
3. Clique em **Commit changes**. Confira se o README mostra o banner. Os links de download começam a funcionar após a primeira publicação.
4. Se usar outra conta ou outro nome de repositório, ajuste os links em README.md, docs/en.md e docs/es.md.
5. O projeto é independente. Leia a [licença de uso](LICENSE) antes de publicar. Confira se você pode redistribuir o ícone e as imagens de tutorial e se o jogo permite a automação. A licença não substitui essas autorizações.

## Publicar a versão 4.5.0

1. Abra **Releases → Create a new release** ou **Draft a new release**.
2. Em **Choose a tag**, digite **v4.5.0** e crie a tag apontando para o commit que acabou de subir.
3. Use o título **Legends Idle Banner Designer v4.5.0**. Copie o texto de RELEASE.md para a descrição.
4. Arraste **Legends-Idle-Banner-Designer.zip** para a área de anexos da versão. Mantenha esse nome exato em todas as versões. Abra o ZIP antes de publicar e confira se manifest.json está na raiz.
5. Marque a versão como mais recente, sem marcar pré-lançamento. Clique em **Publish release**.
6. Abra o README em uma janela anônima, baixe o ZIP pelo link e confira o arquivo. O GitHub inclui dois arquivos de código-fonte automaticamente.

## Versões seguintes

Altere a versão em extension/manifest.json e atualize RELEASE.md. Na pasta do projeto, com Node.js 20 ou superior e Python 3.10 ou superior instalados, execute os comandos abaixo. Só quem mantém o projeto precisa dessas ferramentas.

```sh
node --check extension/panel.js
node --check extension/popup.js
node test.cjs
python package.py
```

No Windows, se o comando python não funcionar, tente py package.py. O script cria o ZIP na raiz com uma lista fixa de oito arquivos e a licença. Se adicionar um arquivo necessário para a extensão, atualize também FILES em package.py.

Teste a pasta extension em um perfil separado antes de publicar. Confira a primeira abertura do tour, a troca de idioma, as áreas transparentes, o botão Parar e a reabertura do clã. Os 24 cenários em test.cjs simulam o canvas e não cobrem a interface completa do navegador.

Envie as mudanças ao repositório. Repita a publicação manual com uma nova tag e o mesmo nome de ZIP. Não é necessário configurar integrações, fornecer credenciais ao código ou contratar um serviço de automação.

[Guia de releases do GitHub](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository) · [Links para o download mais recente](https://docs.github.com/en/repositories/releasing-projects-on-github/linking-to-releases)
