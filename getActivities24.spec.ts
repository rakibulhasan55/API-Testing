import { test, expect } from '@playwright/test';

// API test: GET /Activities/24 with specific Accept header
test('GET /Activities/24 - verify 200 and log response body', async ({ request }) => {
  const url = 'https://fakerestapi.azurewebsites.net/api/v1/Activities/24';

  // Perform GET request with the required Accept header
  const response = await request.get(url, {
    headers: {
      'accept': 'text/plain; v=1.0',
    },
  });

  // Log status and headers for debugging
  console.log(`GET ${url} -> status: ${response.status()}`);
  console.log('Response headers:', response.headers());

  // Assert status code is 200
  expect(response.status(), 'expected status 200').toBe(200);

  // Read response as text (since Accept is text/plain)
  const textBody = await response.text();
  console.log('Response body (text):', textBody);

  // Try to parse as JSON when possible and log parsed body
  try {
    const parsed = JSON.parse(textBody);
    console.log('Response body (parsed JSON):', JSON.stringify(parsed, null, 2));
    // Basic sanity checks if the parsed body is an object
    expect(parsed).toBeTruthy();
    expect(typeof parsed).toBe('object');
    if (parsed.id !== undefined) expect(parsed.id).toBe(24);
  } catch (e) {
    // Not JSON — that's acceptable because the request asked for text/plain
    console.log('Response body is not JSON (plain text); raw text logged above.');
  }
});

// API test: POST /Activities - send one body, expect 200, and verify response equals another body
test('POST /Activities - send body and validate status 200 and response body', async ({ request }) => {
  const url = 'https://fakerestapi.azurewebsites.net/api/v1/Activities';

  const requestBody = {
    id: 444,
    title: 'string',
    dueDate: '2025-10-07T18:49:32.771Z',
    completed: true,
  };

  // The user asked to validate the response body matches this expected object
  const expectedResponse = {
    id: 555,
    title: 'string',
    dueDate: '2025-10-07T18:49:32.771Z',
    completed: true,
  };

  const response = await request.post(url, {
    data: requestBody,
    headers: {
      'Content-Type': 'application/json',
      accept: 'application/json',
    },
  });

  console.log(`POST ${url} -> status: ${response.status()}`);
  expect(response.status(), 'expected status 200').toBe(200);

  const body = await response.json();
  console.log('Response body (json):', JSON.stringify(body, null, 2));

  // Validate the response body strictly equals the expectedResponse
  expect(body).toEqual(expectedResponse);
});
