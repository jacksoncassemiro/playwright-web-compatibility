import { test } from "@playwright/test";

test("inspecionar navegador", async ({ page }) => {
	// Altere a URL para a página que deseja inspecionar
	await page.goto("http://localhost:3000/");

	// Navegador fica aberto para inspeção manual
	await page.pause();
});
