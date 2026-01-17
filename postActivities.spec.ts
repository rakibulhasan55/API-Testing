import { test, expect } from '@playwright/test';

const URL = 'https://fakerestapi.azurewebsites.net/api/v1/Activities';
const HEADERS = { 'Content-Type': 'application/json', accept: 'application/json' };

/*   test.describe('POST /Activities (PlaywrightEA MCP server)', () => {
  test('positive: create activity returns 200 and echoes the created resource', async ({ request }) => {
    const requestBody = {
      id: 444,
      title: 'string',
      dueDate: '2025-10-07T18:49:32.771Z',
      completed: true,
    };
 
    const response = await request.post(URL, { data: requestBody, headers: HEADERS });
    console.log(`POST ${URL} -> status: ${response.status()}`);
    expect(response.status(), 'expected status 200').toBe(200);

    const body = await response.json();
    console.log('Response body (json):', JSON.stringify(body, null, 2));

    // Validate the response body strictly equals the request body for this API
    expect(body).toEqual(requestBody);
  }); */

  test('negative: missing required field (title) should not create resource', async ({ request }) => {
    // Some APIs will accept partial payloads; this test asserts that missing a typically required
    // field should not return a successful 200/201. We check for a non-success status (>=400).
    const requestBody = {
      id: 445,
      // title missing
      dueDate: '2025-10-07T18:49:32.771Z',
      completed: false,
    };

    const response = await request.post(URL, { data: requestBody, headers: HEADERS });
    console.log(`POST ${URL} (missing title) -> status: ${response.status()}`);

    // Expect a client error or server rejection. If the API unexpectedly accepts it (status 200),
    // the test will fail so the behavior is explicit.
    expect(response.status()).toBeGreaterThanOrEqual(400);
  });

  test('negative: invalid data type for id should return a 4xx error', async ({ request }) => {
    const requestBody = {
      // id intentionally wrong type
      id: 'not-a-number',
      title: 'bad id type',
      dueDate: '2025-10-07T18:49:32.771Z',
      completed: false,
    };

    const response = await request.post(URL, { data: requestBody, headers: HEADERS });
    console.log(`POST ${URL} (invalid id type) -> status: ${response.status()}`);

    // The API should reject invalid types with a 4xx status. Assert that it's not a success.
    expect(response.status()).toBeGreaterThanOrEqual(400);
    expect(response.status()).toBeLessThan(500);
  });
});
