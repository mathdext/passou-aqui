import { readPhoto, readSamplePhoto } from "@/lib/photo";
import type { UploadStorageService } from "../contracts";

/** MOCK: a foto é lida no navegador e nunca é enviada. */
export const mockUploadStorage: UploadStorageService = {
  save: readPhoto,
  loadSample: readSamplePhoto,
};
