import type { Upload } from "@/types";

/**
 * Armazenamento da foto enviada.
 * Integração prevista: Cloudflare R2 ou Supabase Storage, com URL assinada.
 */
export interface UploadStorageService {
  /** Lê, valida e guarda a foto. Rejeita com PhotoError se for inválida. */
  save(file: File): Promise<Upload>;
  loadSample(): Promise<Upload>;
}
