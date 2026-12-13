export function createProjectImageResponse(
  dataUrl: string,
  cacheControl: string,
): Response {
  const match = dataUrl.match(
    /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/]+={0,2})$/,
  );
  if (!match) {
    throw new Error("Stored project image is not a valid supported data URL.");
  }

  return new Response(Buffer.from(match[2], "base64"), {
    headers: {
      "Cache-Control": cacheControl,
      "Content-Type": match[1],
      "X-Content-Type-Options": "nosniff",
    },
  });
}
