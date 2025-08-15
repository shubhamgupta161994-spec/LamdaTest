import { Page, expect } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('https://www.lambdatest.com/selenium-playground/');
    await expect(this.page).toHaveURL(/selenium-playground/);
  }

  async openSimpleFormDemo() {
    await this.page.getByRole('link', { name: 'Simple Form Demo' }).click();
    await expect(this.page).toHaveURL(/simple-form-demo/);
  }

  async openDragDropSliders() {
    await this.page.getByRole('link', { name: 'Drag & Drop Sliders' }).click();
    await expect(this.page).toHaveURL(/drag-drop-range-sliders-demo/);
  }

  async openInputFormSubmit() {
    await this.page.getByRole('link', { name: 'Input Form Submit' }).click();
    await expect(this.page).toHaveURL(/input-form-demo/);
  }
}
