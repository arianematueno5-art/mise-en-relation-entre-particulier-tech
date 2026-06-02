import { Resend } from "resend";
import { activationMailTemplate } from "../templatesMail/activationMail";
import { loginAlertMailTemplate } from "../templatesMail/loginAlertMail";

const resend = new Resend(process.env.RESEND_API_KEY);

export class MailService {
  static async sendActivationMail(email: string, url: string) {
    if (
      !process.env.RESEND_API_KEY ||
      process.env.RESEND_API_KEY === "YOUR_RESEND_API_KEY" ||
      process.env.RESEND_API_KEY === "<your_resend_api_key>"
    ) {
      throw new Error("RESEND_API_KEY invalide ou manquante");
    }

    try {
      const { data, error } = await resend.emails.send({
        from: process.env.EMAIL_FROM!,
        to: [email],
        subject: "Activation du compte",
        html: activationMailTemplate(url),
      });

      if (error) {
        console.error("Error sending activation email:", error);
        throw new Error(`Echec envoi email activation: ${error.message}`);
      }

      console.log("Email sent:", data);
    } catch (error: any) {
      console.error("Error sending activation email:", error);
      throw new Error(error?.message || "Echec envoi email activation");
    }
  }

  static async sendLoginAlertMail(
    email: string,
    firstName: string | null | undefined,
    loginDateIso: string
  ) {
    try {
      if (
        !process.env.RESEND_API_KEY ||
        process.env.RESEND_API_KEY === "<your_resend_api_key>"
      ) {
        throw new Error("RESEND_API_KEY invalide ou manquante");
      }

      const { data, error } = await resend.emails.send({
        from: process.env.EMAIL_FROM!,
        to: [email],
        subject: "Alerte connexion a votre compte",
        html: loginAlertMailTemplate(firstName, loginDateIso),
      });

      console.log("Login alert email sent:", data);

      if (error) {
        console.error("Error sending login alert email:", error);
        throw new Error(`Echec envoi email connexion: ${error.message}`);
      }
    } catch (error: any) {
      console.error("Error sending login alert email:", error);
      throw new Error(error?.message || "Echec envoi email connexion");
    }
  }
}
