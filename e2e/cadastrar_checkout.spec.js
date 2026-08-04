import { test, expect } from '@playwright/test';
import { fakerPT_BR as faker } from '@faker-js/faker';
import { CheckoutPage } from './pages/checkout.page.js';

test.describe('Checkout', () => {
  test('cadastrar checkout sucesso', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.goto();

    await checkoutPage.fill({
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      companyName: faker.company.name(),
      email: faker.internet.email(),
      zipCode: faker.location.zipCode(),
      fullAddress: faker.location.secondaryAddress(),
      additionalNotes: 'tchau brigadu',
    });

    await checkoutPage.selectCountry('usa');
    await checkoutPage.selectCityByLabel('Aland Islands');
    await checkoutPage.toggleSaveInAddressBook(true);
    await checkoutPage.save();

    await expect(checkoutPage.successHeading).toBeVisible();
  });
});
