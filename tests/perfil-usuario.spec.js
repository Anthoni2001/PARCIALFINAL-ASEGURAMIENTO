import { test, expect } from '@playwright/test';

function randomUser() {
  return 'user' + Date.now() + Math.floor(Math.random() * 1000);
}

test.describe('Profile Update Suite', () => {

  test.beforeEach(async ({ page }, testInfo) => {
    const username = randomUser();
    const password = 'P@ssword123!';

    // Guardar user/pass para los tests
    testInfo.attachments = [
      { name: 'username', body: username },
      { name: 'password', body: password }
    ];

    // Ir a REGISTER
    await page.goto('/register');

    // Llenar el formulario con selectores correctos
    await page.fill('input[placeholder="Login"]', username);
    await page.fill('input[placeholder="First Name"]', 'Test');
    await page.fill('input[placeholder="Last Name"]', 'User');
    await page.fill('input[placeholder="Password"]', password);
    await page.fill('input[placeholder="Confirm Password"]', password);

    // Click en Register
    await page.click('button.btn.btn-default');

    // Validación
    await expect(page.locator('.result')).toContainText('successful');
  });

  // ============================================================
  test('Actualizar perfil correctamente', async ({ page }, testInfo) => {
    const username = testInfo.attachments.find(a => a.name === 'username').body.toString();
    const password = testInfo.attachments.find(a => a.name === 'password').body.toString();

    await page.goto('/login');

    await page.fill('input[placeholder="Login"]', username);
    await page.fill('input[placeholder="Password"]', password);
    await page.click('button.btn.btn-default');

    await page.goto('/profile');

    await page.fill('#age', '25');
    await page.fill('#address', 'Guatemala');

    await page.click('button.btn.btn-success');

    await expect(page.locator('.result')).toContainText('Profile saved');
  });

  // ============================================================
  test('Validar error de edad inválida', async ({ page }, testInfo) => {
    const username = testInfo.attachments.find(a => a.name === 'username').body.toString();
    const password = testInfo.attachments.find(a => a.name === 'password').body.toString();

    await page.goto('/login');

    await page.fill('input[placeholder="Login"]', username);
    await page.fill('input[placeholder="Password"]', password);
    await page.click('button.btn.btn-default');

    await page.goto('/profile');

    await page.fill('#age', '-5');
    await page.click('button.btn.btn-success');

    await expect(page.locator('.result')).toContainText('invalid');
  });

});
