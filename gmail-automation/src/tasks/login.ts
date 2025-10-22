import { PuppeteerBrowser } from '../browser/puppeteer';
import { UserCredentials } from '../types';

export async function login(credentials: UserCredentials): Promise<void> {
    const browser = new PuppeteerBrowser();
    await browser.launchBrowser();

    try {
        await browser.navigateTo('https://gmail.com');
        await browser.page.type('input[type="email"]', credentials.email);
        await browser.page.click('#identifierNext');
        await browser.page.waitForTimeout(2000); // Wait for transition

        await browser.page.type('input[type="password"]', credentials.password);
        await browser.page.click('#passwordNext');
        await browser.page.waitForNavigation();
    } catch (error) {
        console.error('Login failed:', error);
    } finally {
        await browser.closeBrowser();
    }
}