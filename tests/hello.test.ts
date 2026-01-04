import { test, expect } from '@playwright/test';
import { HelloWorld } from '../src/index';

test.describe('HelloWorld Class Tests', () => {
  test('should greet with default name', () => {
    const hello = new HelloWorld();
    expect(hello.greet()).toBe('Hello, World!');
  });
  
  test('should greet with custom name', () => {
    const hello = new HelloWorld('Jenkins');
    expect(hello.greet()).toBe('Hello, Jenkins!');
  });
  
  test('greetWithTime should include time', () => {
    const hello = new HelloWorld();
    const greeting = hello.greetWithTime();
    expect(greeting).toContain('Hello, World!');
    expect(greeting).toContain('The time is');
  });
});

test.describe('Web Tests', () => {
  test('basic test', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    
    // 检查页面标题
    const title = await page.title();
    expect(title).toContain('Playwright');
    
    // 检查导航栏
    const navTitle = page.locator('.navbar__title');
    await expect(navTitle).toHaveText('Playwright');
    
    // 截图（用于报告）
    await page.screenshot({ path: 'test-results/homepage.png' });
  });
  
  test('search functionality', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    
    // 点击搜索按钮
    await page.getByRole('button', { name: 'Search' }).click();
    
    // 输入搜索词
    await page.getByPlaceholder('Search docs').fill('test');
    
    // 验证搜索结果
    await expect(page.getByRole('option', { name: 'Writing Tests' })).toBeVisible();
  });
});