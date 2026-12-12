# NF Browser · Kyoto

[English](#english) · [Português](#português) · [Artwork](#artwork)

## Português

Na [demonstração do painel de IA](https://browser.nflab.org/#agent), o comando `nf-browser text` lê o conteúdo principal da aba. O [exemplo em Swift](../examples/KyotoGuide.swift) passa o texto do roteiro ao modelo local do macOS pelo framework Foundation Models. Ele confere se os bairros e as paradas aparecem na ordem do texto antes de imprimir o resultado.

Para experimentar, abra o [roteiro de Kyoto](https://browser.nflab.org/kyoto/?lang=pt) no NF Browser. Se já usa um agente no painel, peça a ele que leia a aba com `nf-browser text` e organize as seis paradas por dia. A ferramenta escolhida usa sua própria conta e as permissões do seu usuário no Mac. Confira qual comando está configurado antes de abrir o painel, pois ele inicia o comando selecionado.

### Reproduzir a captura

O exemplo local é opcional. Para executá-lo, use macOS 26 ou posterior, um Mac com o modelo do Apple Intelligence disponível e uma versão do Xcode com o framework Foundation Models. O navegador tem [requisitos de instalação próprios](https://browser.nflab.org/#install).

1. Salve [KyotoGuide.swift](../examples/KyotoGuide.swift) em uma pasta e leia o arquivo antes de compilar. No Terminal, entre nessa pasta e execute o bloco abaixo.
2. Deixe o roteiro na aba ativa. No painel do agente, selecione **Shell** e cole a última linha impressa pelo bloco. Para repetir o exemplo pelo seletor do painel, use **+ → Add Custom CLI** e salve a mesma linha com o nome **IA local**.
3. Compare a resposta com o roteiro. A saída pode variar conforme o modelo. O exemplo só processa a página de Kyoto.

```sh
xcrun swiftc -parse-as-library KyotoGuide.swift -o kyoto-guide &&
  printf 'nf-browser text | "%s/kyoto-guide"\n' "$PWD"
```

Para testar outros recursos, abra a [lista de viagem](https://browser.nflab.org/kyoto/packing/?lang=pt) sobre o roteiro com o Peek ou mantenha as duas abas lado a lado. A lista começa com dois itens marcados e vale para essa página.

## English

In the [AI panel demo](https://browser.nflab.org/en/#agent), `nf-browser text` reads the main content of the active tab. A [sample Swift command](../examples/KyotoGuide.swift) sends the itinerary text to the on-device macOS model through Foundation Models. Before printing a result, it checks that the districts and stops appear in order on the page.

Open the [Kyoto itinerary](https://browser.nflab.org/kyoto/) in NF Browser. If you already use an agent in the panel, ask it to read the tab with `nf-browser text` and group the six stops by day. Your chosen tool uses its own sign-in and your Mac user permissions. Review the configured command first, as opening the panel starts the selected command.

### Reproduce the screenshot

The optional local example needs macOS 26 or later, a Mac with the Apple Intelligence model available and an Xcode toolchain with Foundation Models. See the [separate browser build requirements](https://browser.nflab.org/en/#install).

1. Save [KyotoGuide.swift](../examples/KyotoGuide.swift) in a folder and review the file. In Terminal, change to that folder and run the block below.
2. Keep the itinerary active. Select **Shell** in the agent panel and paste the line printed by the block. To run it again from the selector, use **+ → Add Custom CLI** and save the same line as **Local AI**.
3. Check the result against the original itinerary. Output can vary by model. The sample only processes the Kyoto page.

```sh
xcrun swiftc -parse-as-library KyotoGuide.swift -o kyoto-guide &&
  printf 'nf-browser text | "%s/kyoto-guide"\n' "$PWD"
```

Open the [packing list](https://browser.nflab.org/kyoto/packing/) over the itinerary with Peek or keep the two tabs side by side. Two sample items start checked. Changes last for this page view.

## Screenshots

The [product images](../public/browser/media/) show the [native macOS app](https://github.com/yanffernandes/nfbrowser/tree/4fd99f9728137e5840a58a88898fb5a76aa0c727) in an isolated demo profile with sample Spaces, pinned sites and tabs. The sidebar, terminal, Peek and Split View are native UI. The terminal prompt and output come from the sample command. NF Browser supports connecting other tools, including Codex CLI and Claude Code, which require separate setup.

## Artwork

The [Kyoto cover illustration](../public/kyoto/kyoto.png) was generated with the built-in ImageGen tool. The [sample page](../public/kyoto/index.html) adds the type and layout. The final illustration prompt was

> Create a single full-bleed, wordless, landscape 3:2 editorial illustration for the cover of a travel journal about Kyoto, Japan. This will appear as artwork inside a web page. An expressive contemporary Japanese woodblock print on fine textured paper with bold clear silhouettes that remain clear even in a very small thumbnail. A large, architectural five-storey Yasaka pagoda rises on the right third, in deep midnight indigo ink with a few warm vermilion accents and delicate cutout details. A luminous cream disk of sun in a persimmon-red sunset sky sits to the upper right of center near the pagoda. A few tiny birds. Across the bottom, layers of dark inky blue traditional tiled rooftops, a few narrow lit windows and the arching shape of a pine frame a misty valley of blue mountains and warm salmon sunset light in the distance. Restrained broad areas of rich color, atmospheric overlapping planes, subtly imperfect printed textures and beautifully hand-carved lines. Put the essential pagoda and sun within the center-right 55% of the canvas to survive a taller crop. Keep the upper left quadrant calm, spacious and uncluttered in warm vermilion, where the website will later put its title. No lettering at all, no symbols, seals, text, watermarks, title, decorative border, margins, frames, laptop, screenshots, or interface.
