class PuppeteerBrowser {
    private browser: any;
    private page: any;

    async launchBrowser() {
        const puppeteer = require('puppeteer');
        this.browser = await puppeteer.launch({ headless: false });
        this.page = await this.browser.newPage();
    }

    async closeBrowser() {
        await this.browser.close();
    }

    async navigateTo(url: string) {
        await this.page.goto(url, { waitUntil: 'networkidle2' });
    }

    getPage() {
        return this.page;
    }
}

export default PuppeteerBrowser;