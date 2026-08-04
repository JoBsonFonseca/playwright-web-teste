const { test, expect } = require('@playwright/test');
const { fakerPT_BR: faker } = require('@faker-js/faker');

test.describe('Cenários com Dados Dinâmicos', () => {
  
  let senhaAleatoria;
  let emailAleatorio;

  test.beforeEach(async ({ page }) => {
    emailAleatorio = faker.internet.email(); 
    senhaAleatoria = faker.internet.password({ length: 6 });
    await page.goto('/login');
  }); 

  test('Login com sucesso com dados dinamico', async ({ page }) => {
    await page.locator('#user').fill(emailAleatorio);
    await page.locator('#password').fill(senhaAleatoria);
    await page.getByRole('button', { name: 'login' }).click();
    
    await expect(page.getByText(emailAleatorio)).toBeVisible();
  });

  test('Login com e-mail invalido', async ({ page }) => {
    await page.locator('#user').fill('jobson@moreninho');
    await page.locator('#password').fill(senhaAleatoria);
    await page.getByRole('button', { name: 'login' }).click();
    
    await expect(page.getByText('E-mail inválido.')).toBeVisible();
  });

  test('Login com senha invalida < 3 digitos', async ({ page }) => {
    await page.locator('#user').fill(emailAleatorio);
    await page.locator('#password').fill('joB');
    await page.getByRole('button', { name: 'login' }).click();
    
    await expect(page.getByText('Senha inválida.')).toBeVisible();
  });
});
