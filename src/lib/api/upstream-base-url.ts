export function getStorefrontApiUpstreamBaseUrl() {
  return (
    process.env.API_URL ||
    process.env.API_PROXY_TARGET_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    'http://localhost:5000/api/v1'
  );
}
