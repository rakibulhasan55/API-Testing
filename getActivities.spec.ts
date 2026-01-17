import { test, expect } from '@playwright/test';

// API test: GET /Activities
test('GET Activities - verify 200 and log response body', async ({ request }) => {
  const url = 'https://fakerestapi.azurewebsites.net/api/v1/Activities';

  // Perform GET request
  const response = await request.get(url);

  // Log status and headers for debugging
  console.log(`GET ${url} -> status: ${response.status()}`);
  // Playwright returns headers as a plain object; log directly for debugging
  console.log('Response headers:', response.headers());

  // Assert status code
  expect(response.status(), 'expected status 200').toBe(200);

  // Parse body (may be array)
  const body = await response.json();

  // Log full body (stringified) for debugging and CI visibility
  console.log('Response body:', JSON.stringify(body, null, 2));

  // Basic validations on body
  expect(body, 'response body should be an array').toBeTruthy();
  expect(Array.isArray(body), 'body should be an array').toBe(true);

  if (body.length > 0) {
    const first = body[0];
    // Check common fields exist and types are reasonable
    expect(first).toHaveProperty('id');
    expect(typeof first.id === 'number' || typeof first.id === 'string').toBeTruthy();
    if (first.title !== undefined) expect(typeof first.title).toBe('string');
  }
});
