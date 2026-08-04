import { test, expect } from '@playwright/test';
import { fakerPT_BR as faker } from '@faker-js/faker';
import { RegisterPage } from './pages/register.page.js';

function buildPassword() {
  return `Qa${faker.internet.password({ length: 8, memorable: true })}#1`;
}

test.describe('Cadastro de usuário', () => {
  test('cadastrar usuário com sucesso', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await registerPage.goto();

    const username = faker.internet.username().replace(/[^a-zA-Z0-9_]/g, '_');
    const email = faker.internet.email();
    const password = buildPassword();

    await registerPage.fill({ username, email, password });
    await registerPage.submitForm();

    await expect(page.getByText(`Bem-vindo ${username}`)).toBeVisible();
  });

  test('não deve cadastrar com e-mail vazio', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await registerPage.goto();

    await registerPage.fill({
      username: faker.internet.username().replace(/[^a-zA-Z0-9_]/g, '_'),
      password: buildPassword(),
    });
    await registerPage.submitForm();

    await expect(page.getByText('O campo e-mail deve ser')).toBeVisible();
  });

  test('não deve cadastrar com nome vazio', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await registerPage.goto();

    await registerPage.fill({ email: faker.internet.email(), password: buildPassword() });
    await registerPage.submitForm();

    await expect(page.getByText('O campo nome deve ser')).toBeVisible();
  });

  test('não deve cadastrar com senha vazia', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await registerPage.goto();

    await registerPage.fill({
      username: faker.internet.username().replace(/[^a-zA-Z0-9_]/g, '_'),
      email: faker.internet.email(),
    });
    await registerPage.submitForm();

    await expect(page.getByText('O campo senha deve ter pelo')).toBeVisible();
  });

  test('não deve cadastrar com e-mail inválido', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await registerPage.goto();

    await registerPage.fill({
      username: faker.internet.username().replace(/[^a-zA-Z0-9_]/g, '_'),
      email: '2323',
      password: buildPassword(),
    });
    await registerPage.submitForm();

    await expect(page.getByText('O campo e-mail deve ser')).toBeVisible();
  });

  test('não deve cadastrar com senha inválida', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await registerPage.goto();

    await registerPage.fill({
      username: faker.internet.username().replace(/[^a-zA-Z0-9_]/g, '_'),
      email: faker.internet.email(),
      password: 'joBsn',
    });
    await registerPage.submitForm();

    await expect(page.getByText('O campo senha deve ter pelo')).toBeVisible();
  });
});
