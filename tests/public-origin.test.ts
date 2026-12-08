import { describe, expect, it } from "vitest";
import { publicOrigin } from "@/lib/public-origin";

/**
 * The site is usually reached through a reverse proxy. A redirection built
 * from the internal address of the server would send the visitor to
 * `127.0.0.1`, so the headers of the proxy have to be honoured.
 */

function request(headers: Record<string, string>) {
  return new Request("http://127.0.0.1:3000/fr", { headers });
}

describe("public origin", () => {
  it("uses the host header when the site is reached directly", () => {
    expect(publicOrigin(request({ host: "www.drbenaicha.com" }))).toBe(
      "https://www.drbenaicha.com",
    );
  });

  it("uses the forwarded host and protocol behind a proxy", () => {
    expect(
      publicOrigin(
        request({
          host: "127.0.0.1:3000",
          "x-forwarded-host": "www.drbenaicha.com",
          "x-forwarded-proto": "https",
        }),
      ),
    ).toBe("https://www.drbenaicha.com");
  });

  it("takes the first value of a list of forwarded hosts", () => {
    expect(
      publicOrigin(
        request({
          host: "127.0.0.1:3000",
          "x-forwarded-host": "www.drbenaicha.com, internal.local",
          "x-forwarded-proto": "https, http",
        }),
      ),
    ).toBe("https://www.drbenaicha.com");
  });

  it("keeps HTTPS for a public host even when the proxy speaks HTTP", () => {
    // The proxy terminates TLS and talks plain HTTP to the application: the
    // redirection must still point at the address the visitor uses.
    expect(
      publicOrigin(
        request({
          host: "127.0.0.1:3000",
          "x-forwarded-host": "www.drbenaicha.com",
          "x-forwarded-proto": "http",
        }),
      ),
    ).toBe("https://www.drbenaicha.com");

    expect(
      publicOrigin(
        request({
          host: "127.0.0.1:3000",
          "x-forwarded-host": "www.drbenaicha.com",
        }),
      ),
    ).toBe("https://www.drbenaicha.com");
  });

  it("keeps HTTP for a local address", () => {
    expect(
      publicOrigin(request({ host: "127.0.0.1:3000" })),
    ).toBe("http://127.0.0.1:3000");
    expect(
      publicOrigin(request({ host: "localhost:3502" })),
    ).toBe("http://localhost:3502");
    expect(
      publicOrigin(request({ host: "169.254.0.21:3502" })),
    ).toBe("http://169.254.0.21:3502");
  });
});
