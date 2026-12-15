import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://qa-cart.com/');
  await page.getByRole('textbox', { name: 'Username or email address' }).click();
  await page.getByRole('textbox', { name: 'Username or email address' }).fill('rajexpia@gmail.com');
  await page.getByRole('textbox', { name: 'Username or email address' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password  Required' }).fill('Rajexpia@1234');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByRole('heading', { name: 'My account' })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Account pages' }).getByRole('link', { name: 'Log out' })).toBeVisible();

  // navigate to the product filter page
  await page.getByRole('link', { name: 'DemoShop' }).click();
 
  await page.getByRole('textbox', { name: 'Filter products by maximum' }).click();
  await page.getByRole('textbox', { name: 'Filter products by maximum' }).fill('$25');
  await expect(page.getByRole('button', { name: 'Add to cart: “Cashew Butter”' })).toBeVisible();
  await page.getByRole('button', { name: 'Add to cart: “Cashew Butter”' }).click();
  await expect(page.getByRole('button', { name: 'Add to cart: “Cashew Butter”' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'View Shopping Cart, 1 items' })).toBeVisible();
  await page.getByRole('link', { name: 'View Shopping Cart, 1 items' }).click();
  await expect(page.getByText('$25.00').nth(3)).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Cart totals' })).toBeVisible();
  await expect(page.getByRole('row', { name: 'Total $25.00', exact: true }).locator('bdi')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Proceed to checkout' })).toBeVisible();
  await page.getByRole('link', { name: 'Proceed to checkout' }).click();
  //checout page
  await expect(page.getByRole('heading', { name: 'Checkout' })).toBeVisible();
  await expect(page.locator('tbody').getByRole('cell', { name: '$' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Place order' })).toBeVisible();
  await page.getByRole('button', { name: 'Place order' }).click();
  await page.goto('https://qa-cart.com/checkout-2/order-received/8728/?key=wc_order_jhLMKOmNlAjxp');
  await expect(page.getByText('Order number:')).toBeVisible();
  await expect(page.getByText('8728')).toBeVisible();
  

});