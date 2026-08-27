import { describe, it, expect } from "vitest";
import { classifyWebsiteStatus } from "./website-detector";

describe("classifyWebsiteStatus", () => {
  it("classifica domínio próprio como HAS_SITE", () => {
    const result = classifyWebsiteStatus(["www.empresa.com.br"]);
    expect(result.status).toBe("HAS_SITE");
  });

  it("nunca marca HAS_SITE quando também há um domínio social — domínio próprio sempre vence", () => {
    const result = classifyWebsiteStatus([
      "https://instagram.com/empresa",
      "www.empresa.com.br",
    ]);
    expect(result.status).toBe("HAS_SITE");
  });

  it("classifica apenas Instagram como NO_SITE (rede social não conta como site)", () => {
    const result = classifyWebsiteStatus(["https://instagram.com/empresa"]);
    expect(result.status).toBe("NO_SITE");
  });

  it("classifica Facebook, Maps e diretórios BR como NO_SITE", () => {
    expect(classifyWebsiteStatus(["https://www.facebook.com/perfil"]).status).toBe("NO_SITE");
    expect(
      classifyWebsiteStatus(["https://www.google.com/maps/place/x"]).status,
    ).toBe("NO_SITE");
    expect(classifyWebsiteStatus(["https://www.olx.com.br/anuncio"]).status).toBe("NO_SITE");
  });

  it("classifica ausência de campos como NO_SITE", () => {
    expect(classifyWebsiteStatus([]).status).toBe("NO_SITE");
  });

  it("classifica campo malformado/ambíguo como NEEDS_VERIFICATION, nunca como SEM SITE por engano", () => {
    const result = classifyWebsiteStatus(["pagina-em-construcao"]);
    expect(result.status).toBe("NEEDS_VERIFICATION");
  });

  it("prioriza NEEDS_VERIFICATION sobre NO_SITE quando há campo ambíguo junto de rede social", () => {
    const result = classifyWebsiteStatus([
      "https://instagram.com/empresa",
      "linktr/empresa",
    ]);
    expect(result.status).toBe("NEEDS_VERIFICATION");
  });
});
