import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test('home page loads', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h2')).toContainText('Home');
  });

  test('nav links work', async ({ page }) => {
    await page.goto('/');
    await page.click('a[routerLink="/register"]');
    await expect(page).toHaveURL(/register/);
    await page.click('a[routerLink="/login"]');
    await expect(page).toHaveURL(/login/);
    await page.click('a[routerLink="/employees"]');
    await expect(page).toHaveURL(/employees/);
  });
});

test.describe('Register form', () => {
  test('submit disabled when empty', async ({ page }) => {
    await page.goto('/register');
    await expect(page.locator('button[type="submit"]')).toBeDisabled();
  });

  test('shows invalid after touching fields', async ({ page }) => {
    await page.goto('/register');
    await page.fill('#username', 'a');
    await page.fill('#password', 'b');
    await page.fill('#username', '');
    await expect(page.locator('span, small').first()).toBeVisible();
  });

  test('submits a new employee', async ({ page }) => {
    await page.goto('/register');
    await page.fill('#username', 'E2E');
    await page.fill('#password', 'pw');
    const [response] = await Promise.all([
      page.waitForResponse(r => r.url().includes('/employees') && r.request().method() === 'POST'),
      page.click('button[type="submit"]')
    ]);
    expect(response.status()).toBe(201);
  });
});

test.describe('Employees', () => {
  test('lists employees from JSON server', async ({ page }) => {
    await page.goto('/employees');
    await expect(page.locator('text=Axle')).toBeVisible();
  });
});

test.describe('Login', () => {
  test('valid credentials redirect home', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#login-username', 'Axle');
    await page.fill('#login-password', '1234');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/home/);
  });

  test('invalid credentials stay on login', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#login-username', 'Axle');
    await page.fill('#login-password', 'wrong');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/login/);
  });
});
