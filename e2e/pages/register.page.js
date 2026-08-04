export class RegisterPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.username = page.locator('#user');
    this.email = page.locator('#email');
    this.password = page.locator('#password');
    this.submit = page.getByRole('button', { name: /cadastrar/i });
  }

  async goto() {
    await this.page.goto('/register');
  }

  /**
   * @param {{ username?: string; email?: string; password?: string }} data
   */
  async fill(data) {
    if (data.username !== undefined) await this.username.fill(data.username);
    if (data.email !== undefined) await this.email.fill(data.email);
    if (data.password !== undefined) await this.password.fill(data.password);
  }

  async submitForm() {
    await this.submit.click();
  }
}

