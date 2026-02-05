# Guia de Navegadores - Referência Técnica

> **Dica:** Para uso básico e scripts, consulte o [README.md](README.md). Este guia foca em detalhes técnicos.

Documentação oficial: https://playwright.dev/docs/browsers

---

## Engines de Navegador: Visão Geral

| Engine               | Navegadores                                      | Disponível no Playwright   |
| -------------------- | ------------------------------------------------ | -------------------------- |
| **WebKit**           | Safari (macOS/iOS), **todos os navegadores iOS** | ✅ Sim (engine modificada) |
| **Blink** (Chromium) | Chrome, Edge, Brave, Opera                       | ✅ Sim                     |
| **Gecko**            | Firefox                                          | ✅ Sim                     |

**Nota iOS:** Apple obriga WebKit em todos os navegadores iOS ([Guidelines 2.5.6](https://developer.apple.com/app-store/review/guidelines/#performance)).

---

## Diferença: Chromium vs Chrome/Edge Branded

### Chromium (padrão - `yarn chrome`)

**O que é:**

- Versão open-source mantida pelo Playwright
- Sempre uma versão **à frente** (N+1) do Chrome comercial

**Quando usar:**

- ✅ Desenvolvimento diário
- ✅ CI/CD
- ✅ Detectar problemas antes do lançamento oficial

**Instalação:** Automática com `yarn setup`

---

### Google Chrome / Microsoft Edge Branded

**O que são:**

- Navegadores **reais** instalados no seu sistema
- Playwright os acessa via `channel` no config

**Quando usar:**

- Testes de **regressão** (validar versão Stable atual)
- **Codecs de mídia proprietários** (licenciamento específico)
- **Políticas enterprise** (Edge corporativo)

**Ref:** https://playwright.dev/docs/browsers#when-to-use-google-chrome--microsoft-edge-and-when-not-to

---

## WebKit vs Safari Real

### ⚠️ WebKit do Playwright NÃO é o Safari

**O que é o WebKit do Playwright:**

- Engine WebKit **modificada com patches do Playwright**
- Executável customizado/compilado pelo time do Playwright
- **NÃO é o Safari real** do macOS/iOS

**Limitações:**

- ❌ Não inclui extensões/features exclusivas do Safari
- ❌ Pode ter diferenças de renderização e comportamento
- ❌ APIs/codecs do Safari podem não estar disponíveis

**Para que serve:**

- ✅ **Aproximação** do Safari para quem não tem macOS/iOS
- ✅ Detectar problemas básicos do WebKit em Windows/Linux
- ✅ Desenvolvimento inicial antes de testes reais

**⛔ Testes reais no Safari:**

- **Safari Desktop:** Requer macOS com Safari instalado
- **Safari Mobile:** Requer dispositivo iOS ou Simulador no macOS
- Playwright **não oferece** canal `safari` como faz com Chrome/Edge

**Conclusão:** Use o WebKit do Playwright como **ferramenta auxiliar**, mas sempre valide no Safari real antes de produção.

**Ref:** https://playwright.dev/docs/browsers#webkit

### 📱 Detalhes Técnicos: iOS e WebKit

**Restrição da Apple (App Store Guidelines 2.5.6):**

```
"Apps that browse the web must use the appropriate WebKit framework"
```

**Consequência técnica:**

| Navegador iOS | Engine Real    | Engine Alternativa Permitida |
| ------------- | -------------- | ---------------------------- |
| Safari        | WebKit         | N/A                          |
| Chrome        | WebKit forçado | ❌ Chromium não permitido    |
| Firefox       | WebKit forçado | ❌ Gecko não permitido       |
| Edge          | WebKit forçado | ❌ Chromium não permitido    |

**Implicação para testes:**

- Renderização idêntica entre todos navegadores iOS
- Bugs de CSS/JS afetam todos navegadores iOS igualmente
- Única diferença: UI/UX do navegador (barra de endereço, menus)

**Referência oficial:** [App Store Review Guidelines - 2.5.6](https://developer.apple.com/app-store/review/guidelines/#performance)

---

## Instalação Chrome/Edge Branded

### ✅ Se já está instalado no PC

Playwright detecta automaticamente. Basta rodar `yarn branded-chrome` ou `yarn branded-edge`.

### ❌ Se não está instalado

**Opção 1 - Como usuário (recomendado):**

- Chrome: https://www.google.com/chrome/
- Edge: https://www.microsoft.com/edge

**Opção 2 - Via Playwright:**

```bash
npx playwright install chrome
npx playwright install msedge
```

⚠️ **Nota:** Instala no local padrão do sistema operacional.

---

## Canais (Versões)

Para testar outras versões (Beta, Dev, Canary), edite [playwright.config.ts](playwright.config.ts):

```typescript
// Chrome Beta
{ name: "chrome-beta", use: { ...devices["Desktop Chrome"], channel: "chrome-beta" } }

// Edge Dev
{ name: "edge-dev", use: { ...devices["Desktop Edge"], channel: "msedge-dev" } }
```

**Canais disponíveis:**

| Chrome          | Edge            | Descrição        |
| --------------- | --------------- | ---------------- |
| `chrome`        | `msedge`        | Stable (padrão)  |
| `chrome-beta`   | `msedge-beta`   | Beta             |
| `chrome-dev`    | `msedge-dev`    | Dev              |
| `chrome-canary` | `msedge-canary` | Canary (nightly) |

---

## Troubleshooting

### Erro: "Browser not found" (branded-chrome/edge)

```bash
# Verifique se está instalado
npx playwright install --list

# Se não estiver, instale
npx playwright install chrome   # ou msedge
```

### Versão do Playwright

```bash
npx playwright --version
```

### Instalar dependências do sistema (Linux)

```bash
npx playwright install-deps
```

### WebKit no Linux com erros

WebKit funciona melhor em **Ubuntu 20.04+ LTS**. Outras distros podem ter bibliotecas faltando.

### Layout não centralizado em modo desktop (headed)

Ao abrir navegadores em modo desktop headed, o conteúdo pode não estar centralizado corretamente na janela.

**Solução:**

1. Abra DevTools (F12)
2. Ative o modo responsivo (Ctrl+Shift+M ou Cmd+Shift+M)
3. Ajuste o viewport para a resolução desejada

Este comportamento está relacionado à emulação de viewport em modo headed. Veja: [Issue #33566](https://github.com/microsoft/playwright/issues/33566)

---

## Estrutura do Projeto

| Navegador      | Tipo       | Engine | Versão | Instalação                                 |
| -------------- | ---------- | ------ | ------ | ------------------------------------------ |
| Chromium       | Playwright | Blink  | N+1    | `yarn setup`                               |
| Google Chrome  | Branded    | Blink  | Stable | Sistema ou `npx playwright install chrome` |
| Microsoft Edge | Branded    | Blink  | Stable | Sistema ou `npx playwright install msedge` |
| Firefox        | Playwright | Gecko  | Latest | `yarn setup`                               |
| WebKit         | Playwright | WebKit | Latest | `yarn setup`                               |

---

## Referências

- [Browsers - Playwright Docs](https://playwright.dev/docs/browsers)
- [Chromium vs Chrome/Edge - When to use](https://playwright.dev/docs/browsers#when-to-use-google-chrome--microsoft-edge-and-when-not-to)
- [Chromium Headless Shell](https://developer.chrome.com/blog/chrome-headless-shell)
- [Device Descriptors Source](https://github.com/microsoft/playwright/blob/main/packages/playwright-core/src/server/deviceDescriptorsSource.json)
