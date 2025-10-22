export async function fetchEmails(browser: any): Promise<any[]> {
    const page = await browser.newPage();
    await page.goto('https://mail.google.com/');

    // Wait for the inbox to load
    await page.waitForSelector('div[role="main"]');

    // Extract email data
    const emails = await page.evaluate(() => {
        const emailElements = document.querySelectorAll('div.xT');
        return Array.from(emailElements).map(email => {
            const subject = email.querySelector('h3')?.innerText;
            const sender = email.querySelector('span[email]')?.innerText;
            const date = email.querySelector('span.xW')?.innerText;
            return { subject, sender, date };
        });
    });

    await page.close();
    return emails;
}