import { login } from '../../src/tasks/login';
import { fetchEmails } from '../../src/tasks/fetchEmails';
import { PuppeteerBrowser } from '../../src/browser/puppeteer';
import { UserCredentials } from '../../src/types';

describe('Gmail Automation Integration Tests', () => {
    let browser: PuppeteerBrowser;
    const userCredentials: UserCredentials = {
        email: process.env.GMAIL_EMAIL,
        password: process.env.GMAIL_PASSWORD,
    };

    beforeAll(async () => {
        browser = new PuppeteerBrowser();
        await browser.launchBrowser();
    });

    afterAll(async () => {
        await browser.closeBrowser();
    });

    test('User can log in to Gmail', async () => {
        const result = await login(userCredentials.email, userCredentials.password);
        expect(result).toBe(true);
    });

    test('User can fetch emails', async () => {
        await login(userCredentials.email, userCredentials.password);
        const emails = await fetchEmails();
        expect(emails).toBeInstanceOf(Array);
        expect(emails.length).toBeGreaterThan(0);
    });
});