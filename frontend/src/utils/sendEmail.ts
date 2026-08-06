import nodemailer from "nodemailer";

const user = import.meta.env.SMTP_USER as string;
const pass = import.meta.env.SMTP_PASS as string;

export const transport = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
    auth: {
        user: user,
        pass: pass
    },
});