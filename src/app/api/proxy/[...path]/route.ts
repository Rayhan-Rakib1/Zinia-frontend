import { NextRequest, NextResponse } from 'next/server';
import { getStorefrontApiUpstreamBaseUrl } from '@/lib/api/upstream-base-url';

const UPSTREAM_API_BASE_URL = getStorefrontApiUpstreamBaseUrl();

const HOP_BY_HOP_HEADERS = new Set([
  'connection',
  'content-length',
  'content-encoding',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
]);

function buildUpstreamUrl(pathSegments: string[], search: string) {
  const upstreamBase = UPSTREAM_API_BASE_URL.replace(/\/$/, '');
  const upstreamPath = pathSegments.join('/');
  return `${upstreamBase}/${upstreamPath}${search}`;
}

function buildUpstreamHeaders(request: NextRequest) {
  const headers = new Headers(request.headers);

  headers.delete('origin');
  headers.delete('referer');
  headers.delete('host');
  headers.delete('content-length');
  headers.delete('accept-encoding');
  headers.delete('connection');
  headers.delete('x-forwarded-for');
  headers.delete('x-forwarded-host');
  headers.delete('x-forwarded-proto');
  headers.delete('sec-fetch-site');
  headers.delete('sec-fetch-mode');
  headers.delete('sec-fetch-dest');
  headers.delete('sec-fetch-user');

  return headers;
}

async function proxyRequest(
  request: NextRequest,
  context: { params: { path: string[] } } | { params: Promise<{ path: string[] }> }
) {
  const { path } = await Promise.resolve(context.params);
  const upstreamUrl = buildUpstreamUrl(path, request.nextUrl.search);
  const method = request.method.toUpperCase();
  const hasBody = !['GET', 'HEAD'].includes(method);

  const upstreamResponse = await fetch(upstreamUrl, {
    method,
    headers: buildUpstreamHeaders(request),
    body: hasBody ? request.body : undefined,
    duplex: hasBody ? 'half' : undefined,
    redirect: 'manual',
    cache: 'no-store',
  } as RequestInit & { duplex?: 'half' });

  const responseHeaders = new Headers();
  upstreamResponse.headers.forEach((value, key) => {
    const normalizedKey = key.toLowerCase();
    if (
      HOP_BY_HOP_HEADERS.has(normalizedKey) ||
      normalizedKey.startsWith('access-control-')
    ) {
      return;
    }

    if (normalizedKey === 'location') {
      responseHeaders.set(key, value);
      return;
    }

    if (normalizedKey !== 'set-cookie') {
      responseHeaders.set(key, value);
    }
  });

  const response = new NextResponse(upstreamResponse.body, {
    status: upstreamResponse.status,
    headers: responseHeaders,
  });

  const setCookieHeader = upstreamResponse.headers.get('set-cookie');
  if (setCookieHeader) {
    response.headers.append('set-cookie', setCookieHeader);
  }

  return response;
}

export async function GET(
  request: NextRequest,
  context: { params: { path: string[] } } | { params: Promise<{ path: string[] }> }
) {
  return proxyRequest(request, context);
}

export async function POST(
  request: NextRequest,
  context: { params: { path: string[] } } | { params: Promise<{ path: string[] }> }
) {
  return proxyRequest(request, context);
}

export async function PUT(
  request: NextRequest,
  context: { params: { path: string[] } } | { params: Promise<{ path: string[] }> }
) {
  return proxyRequest(request, context);
}

export async function PATCH(
  request: NextRequest,
  context: { params: { path: string[] } } | { params: Promise<{ path: string[] }> }
) {
  return proxyRequest(request, context);
}

export async function DELETE(
  request: NextRequest,
  context: { params: { path: string[] } } | { params: Promise<{ path: string[] }> }
) {
  return proxyRequest(request, context);
}

export async function OPTIONS(
  request: NextRequest,
  context: { params: { path: string[] } } | { params: Promise<{ path: string[] }> }
) {
  return proxyRequest(request, context);
}
