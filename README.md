# Playwright Web Compatibility

**Reproduza e resolva bugs reportados por usuários de iOS quando você não tem acesso a dispositivos Apple.**

## 🎯 Propósito Principal

### Problema que Resolve

Usuários relatam bugs no **iOS** (iPhone/iPad) em navegadores como Chrome, Safari, Firefox ou Edge, mas o time **não tem dispositivos Apple** para reproduzir e corrigir.

### Por que funciona?

**Todos os navegadores no iOS usam WebKit** (regra da Apple - [veja diretrizes 2.5.6](https://developer.apple.com/app-store/review/guidelines/#:~:text=Apps%20that%20browse%20the%20web%20must%20use%20the%20appropriate%20WebKit%20framework)):

- Chrome no iOS = WebKit
- Firefox no iOS = WebKit
- Edge no iOS = WebKit
- Safari no iOS = WebKit

**Resultado:** Bug no "Chrome do iPhone" é um bug de WebKit. Podemos usar o WebKit do Playwright para reproduzir.

### Como Funciona

1. 🐛 **Usuário relata:** "Site quebrado no Chrome/Safari do iPhone"
2. 🔍 **Reproduzimos:** `yarn safari-m` (Mobile WebKit médio - iOS)
3. 🛠️ **Diagnosticamos:** Inspecionamos o comportamento/layout visualmente
4. ✅ **Corrigimos:** Ajustamos o código no projeto
5. ✅ **Validamos:** Executamos novamente para confirmar

### ⚠️ Limitação Conhecida

O **WebKit do Playwright não é o Safari real** - é uma engine modificada com patches. Serve como **intermediário para reproduzir e corrigir bugs** quando não temos acesso a dispositivos Apple reais.

---

## 🌐 Outros Navegadores Disponíveis

Estes navegadores vêm nativamente com o Playwright e estão disponíveis caso necessário:

- **Chromium** → Desktop Chrome/Edge/Brave (Windows/Linux/Mac)
- **Firefox** → Desktop e Android
- **Chrome/Edge Branded** → Versões reais instaladas no sistema (opcional)

## 🚀 Setup

```bash
git clone <url>
cd playwright-web-compatibility
yarn setup
```

**No Linux**, o comando `setup` já inclui `--with-deps` que instala dependências do sistema automaticamente.

> **Nota**: WebKit no Linux funciona melhor no Ubuntu 20.04+ LTS. Em outras distros pode apresentar erros de bibliotecas faltando.

## � Guia Rápido: Qual comando usar?

| Relato do Usuário   | Comando                 | Motivo                   |
| ------------------- | ----------------------- | ------------------------ |
| "Chrome no iPhone"  | `yarn safari-m/l/s/tab` | iOS = WebKit obrigatório |
| "Safari no iPad"    | `yarn safari-tab`       | iPad = WebKit            |
| "Firefox no iPhone" | `yarn safari-m/l/s`     | iOS força WebKit         |
| "Edge do iPhone"    | `yarn safari-m/l/s`     | iOS = WebKit sempre      |
| "Chrome Desktop"    | `yarn chrome`           | Chromium (Win/Linux/Mac) |
| "Firefox Desktop"   | `yarn firefox`          | Gecko puro               |

## ⚙️ Configuração

Edite a URL diretamente no arquivo `tests/inspect.test.ts`:

```typescript
await page.goto("http://localhost:3000/");
```

## 🔍 Como Usar

Execute o projeto que quer inspecionar **em outro terminal** (ex: `npm run dev`), depois:

### Desktop

```bash
# Chromium (Chrome/Edge/Brave engine)
yarn chrome

# Firefox
yarn firefox

# WebKit (aproximação do Safari - não é o Safari real)
yarn safari
```

### Desktop - Navegadores Branded (Opcional)

Para testar com **Google Chrome ou Microsoft Edge reais** (se já instalados no seu PC):

```bash
# Google Chrome (versão oficial instalada no sistema)
yarn branded-chrome

# Microsoft Edge (versão oficial instalada no sistema)
yarn branded-edge
```

> **Nota**: Esses comandos usam os navegadores já instalados no seu PC. Se não tiver, veja o guia [BROWSERS.md](BROWSERS.md).

### Mobile & Tablet

Padrão: `navegador-tamanho-orientacao`

- **Tamanhos**: `s` (small ~320px), `m` (medium ~375px), `l` (large ~425px), `tab` (tablet ~768px)
- **Orientação**: portrait (padrão) ou `-land` (landscape)

```bash
# Chrome (Android)
yarn chrome-s         # Mobile small portrait (Galaxy S9+ 320x658)
yarn chrome-s-land    # Mobile small landscape
yarn chrome-m         # Mobile medium portrait (Pixel 5 393x727)
yarn chrome-m-land    # Mobile medium landscape
yarn chrome-l         # Mobile large portrait (Pixel 2 411x731)
yarn chrome-l-land    # Mobile large landscape
yarn chrome-tab       # Tablet portrait (Galaxy Tab S4 712x1138)
yarn chrome-tab-land  # Tablet landscape

# Safari (iOS)
yarn safari-s         # Mobile small portrait (iPhone SE 320x568)
yarn safari-s-land    # Mobile small landscape
yarn safari-m         # Mobile medium portrait (iPhone SE 3rd gen 375x667)
yarn safari-m-land    # Mobile medium landscape
yarn safari-l         # Mobile large portrait (iPhone 12 Pro Max 428x746)
yarn safari-l-land    # Mobile large landscape
yarn safari-tab       # Tablet portrait (iPad Mini 768x1024)
yarn safari-tab-land  # Tablet landscape
```

**O navegador abre, carrega sua página e PAUSA** (`page.pause()`).

Você pode:

- ✅ Navegar livremente
- ✅ Interagir com a página
- ✅ Testar formulários, botões, links
- ✅ Verificar layout responsivo
- ✅ Inspecionar elementos

> **⚠️ Problema conhecido - Layout Desktop:**
>
> Ao abrir navegadores em modo desktop, o site pode não estar centralizado corretamente na janela. Este é um comportamento conhecido relacionado à emulação de viewport em modo headed.
>
> **Solução:** Abra o DevTools (F12) e ative o modo de visualização responsiva (Ctrl+Shift+M / Cmd+Shift+M), depois ajuste o viewport para a resolução desejada. Isso corrige o alinhamento do layout.
>
> Referência: [Playwright Issue #33566](https://github.com/microsoft/playwright/issues/33566) - Discussões relacionadas a viewport em modo headed.

### 🔥 Comparar Navegadores Lado a Lado

Abra **múltiplos terminais** simultaneamente:

```bash
# Terminal 1 - Desktop Chrome
yarn chrome

# Terminal 2 - Mobile Safari
yarn safari-m

# Terminal 3 - Tablet landscape
yarn chrome-tab-land
```

Compare o comportamento em tempo real! 🎭

## 📖 Por que apenas 3 engines desktop?

Chrome, Edge, Brave e Opera usam a **mesma engine** (Chromium/Blink). Testar todos é redundante - o comportamento é idêntico.

Testamos apenas as **3 engines principais**:

- **Chromium** (Blink) → Chrome, Edge, Brave, Opera
- **Firefox** (Gecko) → Firefox
- **WebKit** → Safari no macOS/iOS

Para entender a diferença entre **Chromium vs Chrome/Edge branded**, consulte o [Guia de Navegadores](BROWSERS.md).

## 🧪 Testes Automatizados?

Este repositório é apenas para **inspeção visual manual**.

Para testes automatizados (asserções, CI/CD, etc), adicione o Playwright **no próprio repositório do projeto** que você está desenvolvendo.

## 📚 Referências

- [Guia de Navegadores](BROWSERS.md) - Detalhes sobre Chromium vs Chrome/Edge
- [Test Your Site in Every Browser - Joy of Code](https://joyofcode.xyz/test-your-site-in-every-browser)
- [Playwright Docs](https://playwright.dev/)

---

**Método baseado no artigo de Joy of Code** 🎭
