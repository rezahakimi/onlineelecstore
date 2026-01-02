// src/services/MailService.ts
import { injectable } from "tsyringe";
//import nodemailer from "nodemailer";

@injectable()
export class MailService {
   /* private transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST!,
    port: 587,
    auth: {
      user: process.env.SMTP_USER!,
      pass: process.env.SMTP_PASS!,
    },
  }); */

  async sendWelcome(email: string) {
    /* await this.transporter.sendMail({
      to: email,
      subject: "Welcome!",
      text: "Thanks for signing up.",
    }); */
  } 
}
