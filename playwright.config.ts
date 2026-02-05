import { defineConfig, devices } from "@playwright/test";

/**
 * Configuração Playwright - Múltiplos Navegadores
 *
 * - Chromium, Firefox, WebKit → Instalados com `yarn setup`
 * - Google Chrome / Edge → Usam versões do sistema (via channel)
 *
 * Docs: https://playwright.dev/docs/browsers
 */

export default defineConfig({
	projects: [
		// Desktop - Chromium (padrão)
		{
			name: "chromium",
			use: { ...devices["Desktop Chrome"] },
		},

		// Desktop - Google Chrome (usa Chrome do sistema se instalado)
		{
			name: "google-chrome",
			use: { ...devices["Desktop Chrome"], channel: "chrome" },
		},

		// Desktop - Microsoft Edge (usa Edge do sistema se instalado)
		{
			name: "microsoft-edge",
			use: { ...devices["Desktop Edge"], channel: "msedge" },
		},

		// Desktop - Firefox
		{
			name: "firefox",
			use: { ...devices["Desktop Firefox"] },
		},

		// Desktop - WebKit (aproximação do Safari - NÃO é o Safari real)
		{
			name: "webkit",
			use: { ...devices["Desktop Safari"] },
		},
		// Mobile S (320px)
		{
			name: "mobile-s-chrome",
			use: { ...devices["Galaxy S9+"] }, // 320x658
		},
		{
			name: "mobile-s-chrome-landscape",
			use: { ...devices["Galaxy S9+ landscape"] }, // 658x320
		},
		{
			name: "mobile-s-safari",
			use: { ...devices["iPhone SE"] }, // 320x568
		},
		{
			name: "mobile-s-safari-landscape",
			use: { ...devices["iPhone SE landscape"] }, // 568x320
		},
		// Mobile M (375px)
		{
			name: "mobile-m-chrome",
			use: { ...devices["Pixel 5"] }, // 393x727 (mais próximo)
		},
		{
			name: "mobile-m-chrome-landscape",
			use: { ...devices["Pixel 5 landscape"] }, // 802x293
		},
		{
			name: "mobile-m-safari",
			use: { ...devices["iPhone SE (3rd gen)"] }, // 375x667
		},
		{
			name: "mobile-m-safari-landscape",
			use: { ...devices["iPhone SE (3rd gen) landscape"] }, // 667x375
		},
		// Mobile L (425px)
		{
			name: "mobile-l-chrome",
			use: { ...devices["Pixel 2"] }, // 411x731 (mais próximo)
		},
		{
			name: "mobile-l-chrome-landscape",
			use: { ...devices["Pixel 2 landscape"] }, // 731x411
		},
		{
			name: "mobile-l-safari",
			use: { ...devices["iPhone 12 Pro Max"] }, // 428x746 (mais próximo)
		},
		{
			name: "mobile-l-safari-landscape",
			use: { ...devices["iPhone 12 Pro Max landscape"] }, // 832x378
		},
		// Tablet (768px)
		{
			name: "tablet-chrome",
			use: { ...devices["Galaxy Tab S4"] }, // 712x1138 (mais próximo)
		},
		{
			name: "tablet-chrome-landscape",
			use: { ...devices["Galaxy Tab S4 landscape"] }, // 1138x712
		},
		{
			name: "tablet-safari",
			use: { ...devices["iPad Mini"] }, // 768x1024
		},
		{
			name: "tablet-safari-landscape",
			use: { ...devices["iPad Mini landscape"] }, // 1024x768
		},
	],
});
