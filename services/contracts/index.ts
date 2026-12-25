import type { EmailService } from "./email";
import type { OrderService } from "./orders";
import type { PaymentService } from "./payments";
import type { PreviewService } from "./preview";
import type { UploadStorageService } from "./upload-storage";
import type { VideoGenerationService } from "./video-generation";

export type * from "./email";
export type * from "./orders";
export type * from "./payments";
export type * from "./preview";
export type * from "./upload-storage";
export type * from "./video-generation";

export interface Services {
  uploads: UploadStorageService;
  previews: PreviewService;
  orders: OrderService;
  payments: PaymentService;
  videos: VideoGenerationService;
  emails: EmailService;
}
