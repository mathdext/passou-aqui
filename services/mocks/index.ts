import type { Services } from "../contracts";
import { mockEmails } from "./email.mock";
import { mockOrders } from "./orders.mock";
import { mockPayments } from "./payments.mock";
import { mockPreviews } from "./preview.mock";
import { mockUploadStorage } from "./upload-storage.mock";
import { mockVideos } from "./video-generation.mock";

export const mockServices: Services = {
  uploads: mockUploadStorage,
  previews: mockPreviews,
  orders: mockOrders,
  payments: mockPayments,
  videos: mockVideos,
  emails: mockEmails,
};
