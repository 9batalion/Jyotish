import { test, expect } from '@playwright/test';
test('mobile shell and hash navigation', async ({ page }) => { await page.goto('/jyotish/'); await expect(page.getByRole('heading', { name: 'Jyotish', exact: true })).toBeVisible(); await page.getByRole('link',{name:'Kundali'}).click(); await expect(page.getByRole('heading',{name:'Kundali'})).toBeVisible(); });
