import { getRequest } from "@tanstack/react-start/server";

export class CrossSiteRequestError extends Error {
  constructor(message = "Cross-site request blocked") {
    super(message);
    this.name = "CrossSiteRequestError";
  }
}

export function assertSameSiteRequest(): void {
  const request = getRequest();
  const origin = request.headers.get("origin");
  if (!origin) return;
  const requestOrigin = new URL(request.url).origin;
  if (origin !== requestOrigin) throw new CrossSiteRequestError("Cross-site request blocked");
}
