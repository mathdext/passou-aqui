import type { EmailService } from "../contracts";

/** MOCK: nenhum e-mail é enviado. */
export const mockEmails: EmailService = {
  async sendOrderCreated() {
    return { delivered: false };
  },
  async sendVideosReady() {
    return { delivered: false };
  },
};
