import { PuppeteerBrowser } from './browser/puppeteer';
import { login } from './tasks/login';
import { fetchEmails } from './tasks/fetchEmails';
import { GmailService } from './services/gmailService';
import { config } from './config';

async function main() {
    const browser = new PuppeteerBrowser();
    
    try {
        await browser.launchBrowser();
        await login(config.userCredentials, browser);
        const gmailService = new GmailService(browser);
        const emails = await gmailService.getEmails();
        console.log(emails);
    } catch (error) {
        console.error('Error during automation:', error);
    } finally {
        await browser.closeBrowser();
    }
}

main();