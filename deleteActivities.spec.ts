import { test, expect } from '@playwright/test';

// API test: DELETE /Activities/1 - expect status 201
test('DELETE /Activities/1 - expect status 201', async ({ request }) => {
  const url = 'https://fakerestapi.azurewebsites.net/api/v1/Activities/1';

  const response = await request.delete(url, {
    headers: {
      'accept': 'application/json',
    },
  });

  console.log(`DELETE ${url} -> status: ${response.status()}`);
  expect(response.status(), 'expected status 201').toBe(201);
});
