import type { StoredRequest, ResponseData } from '../types/request.types';

export async function executeRequest(request: StoredRequest): Promise<ResponseData> {
  const startTime = performance.now();

  // Build URL with query params
  let url = request.url;
  if (request.queryParams.length > 0) {
    const validParams = request.queryParams.filter(p => p.key && p.value);
    if (validParams.length > 0) {
      const searchParams = new URLSearchParams();
      validParams.forEach(p => searchParams.append(p.key, p.value));
      url += (url.includes('?') ? '&' : '?') + searchParams.toString();
    }
  }

  // Build headers
  const headers: Record<string, string> = {};
  request.headers.forEach(h => {
    if (h.key && h.value) {
      headers[h.key] = h.value;
    }
  });

  // Add Authorization header if token exists
  if (request.authToken) {
    headers['Authorization'] = `Bearer ${request.authToken}`;
  }

  // Build request options
  const options: RequestInit = {
    method: request.method,
    headers,
  };

  // Add body for methods that support it
  if (['POST', 'PUT', 'PATCH'].includes(request.method) && request.bodyContent) {
    if (request.bodyType === 'json') {
      options.body = request.bodyContent;
      if (!headers['Content-Type']) {
        headers['Content-Type'] = 'application/json';
      }
    } else if (request.bodyType === 'raw-text') {
      options.body = request.bodyContent;
    }
    // form-data is handled differently with FormData API
  }

  try {
    const response = await fetch(url, options);
    const endTime = performance.now();
    const timeElapsed = Math.round(endTime - startTime);

    // Get response headers
    const responseHeaders: Record<string, string> = {};
    response.headers.forEach((value, key) => {
      responseHeaders[key] = value;
    });

    // Get response body
    let body = '';
    const contentType = response.headers.get('Content-Type') || '';

    if (contentType.includes('application/json')) {
      try {
        body = await response.json();
        body = JSON.stringify(body, null, 2);
      } catch {
        body = await response.text();
      }
    } else {
      body = await response.text();
    }

    return {
      status: response.status,
      statusText: response.statusText,
      body,
      headers: responseHeaders,
      timeElapsed,
      timestamp: Date.now(),
    };
  } catch (error) {
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Network error: Failed to fetch. Check CORS settings and URL.');
    }

    throw error;
  }
}
