export class CheckoutPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.firstName = page.locator('#fname');
    this.lastName = page.locator('#lname');
    this.companyName = page.locator('#cname');
    this.email = page.locator('#email');
    this.country = page.locator('#country');
    this.city = page.locator('#city');
    this.zipCode = page.locator('#zip');
    this.fullAddress = page.locator('#faddress');
    this.additionalNotes = page.locator('#messages');
    this.saveInAddressBook = page.locator('#materialUnchecked');
    this.saveButton = page.getByRole('button', { name: /^save$/i });
    this.successHeading = page.getByRole('heading', {
      name: 'Billings Information registred with success!',
    });
  }

  async goto() {
    await this.page.goto('/checkout-one');
  }

  /**
   * @param {{
   *  firstName?: string;
   *  lastName?: string;
   *  companyName?: string;
   *  email?: string;
   *  zipCode?: string;
   *  fullAddress?: string;
   *  additionalNotes?: string;
   * }} data
   */
  async fill(data) {
    if (data.firstName !== undefined) await this.firstName.fill(data.firstName);
    if (data.lastName !== undefined) await this.lastName.fill(data.lastName);
    if (data.companyName !== undefined) await this.companyName.fill(data.companyName);
    if (data.email !== undefined) await this.email.fill(data.email);
    if (data.zipCode !== undefined) await this.zipCode.fill(data.zipCode);
    if (data.fullAddress !== undefined) await this.fullAddress.fill(data.fullAddress);
    if (data.additionalNotes !== undefined) await this.additionalNotes.fill(data.additionalNotes);
  }

  async selectCountry(value) {
    await this.country.selectOption(value);
  }

  async selectCityByLabel(label) {
    await this.city.selectOption({ label });
  }

  async toggleSaveInAddressBook(checked = true) {
    if (checked) await this.saveInAddressBook.check();
    else await this.saveInAddressBook.uncheck();
  }

  async save() {
    await this.saveButton.click();
  }
}
