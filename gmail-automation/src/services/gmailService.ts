import { fetchEmails } from '../tasks/fetchEmails';
import { UserCredentials } from '../types';

export class GmailService {
    private userCredentials: UserCredentials;

    constructor(credentials: UserCredentials) {
        this.userCredentials = credentials;
    }

    async getEmails() {
        return await fetchEmails(this.userCredentials);
    }

    async markAsRead(emailId: string) {
        // Implementation for marking an email as read will go here
    }
}