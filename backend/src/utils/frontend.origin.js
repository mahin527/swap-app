const localFrontendHosts = new Set(["localhost", "127.0.0.1"]);

export const getFrontendOrigin = (requestOrigin) => {
  const configuredUrl = new URL("http://localhost:8012");

  const configuredOrigin = configuredUrl.origin;

  if (!requestOrigin) return configuredOrigin;

  try {
    const requestedUrl = new URL(requestOrigin);
    const isSameOrigin = requestedUrl.origin === configuredOrigin;
    const isLocalhostAlias =
      requestedUrl.protocol === "http:" &&
      configuredUrl.protocol === "http:" &&
      requestedUrl.port === "8012" &&
      configuredUrl.port === "8012" &&
      localFrontendHosts.has(requestedUrl.hostname) &&
      localFrontendHosts.has(configuredUrl.hostname);

    return isSameOrigin || isLocalhostAlias
      ? requestedUrl.origin
      : configuredOrigin;
  } catch (error) {
    console.log(error);
    return configuredOrigin;
  }
};
