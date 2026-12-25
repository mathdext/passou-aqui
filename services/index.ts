import type { Services } from "./contracts";
import { mockServices } from "./mocks";

/**
 * Ponto único de troca entre serviços demonstrativos e reais.
 *
 * Para integrar, crie uma implementação de cada contrato (por exemplo em
 * services/live) e devolva-a aqui quando NEXT_PUBLIC_SERVICES_MODE for "live".
 * Chaves secretas ficam no servidor: as implementações do navegador devem
 * chamar rotas em app/api, e não os provedores diretamente.
 */
function resolveServices(): Services {
  if (process.env.NEXT_PUBLIC_SERVICES_MODE === "live") {
    throw new Error(
      "NEXT_PUBLIC_SERVICES_MODE=live exige as implementações reais em services/index.ts.",
    );
  }
  return mockServices;
}

export const services = resolveServices();
