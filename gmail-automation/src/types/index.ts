export interface Email {
    id: string;
    subject: string;
    sender: string;
    recipient: string;
    date: Date;
    body: string;
}

export interface UserCredentials {
    email: string;
    password: string;
}