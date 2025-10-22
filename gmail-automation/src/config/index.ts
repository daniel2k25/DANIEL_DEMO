export const config = {
    gmail: {
        user: process.env.GMAIL_USER || 'your-email@gmail.com',
        password: process.env.GMAIL_PASSWORD || 'your-password',
    },
    puppeteer: {
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
    },
};