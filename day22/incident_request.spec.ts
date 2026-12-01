// Import Playwright test and expect.
import test, { expect } from "@playwright/test";

// Store the bearer token generated from the authentication API.
let token: string;

// Store the sys_id generated when the incident is created.
let sys_id: string;

// Execute the dependent API tests sequentially.
test.describe.serial("Test to execute the incidents in serial mode", () => {

    // Generate the bearer token.
    test("Test to generate bearer token", async ({ request }) => {

        // Send a POST request to generate the OAuth token.
        const response = await request.post(
            "https://dev426992.service-now.com/oauth_token.do",
            {
                // Send the required content type.
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                },

                // Send the OAuth credentials as form data.
                form: {
                    "client_id": "YOUR_CLIENT_ID",
                    "client_secret": "YOUR_CLIENT_SECRET",
                    "username": "YOUR_USERNAME",
                    "password": "YOUR_PASSWORD",
                    "grant_type": "password"
                }
            }
        );

        // Verify that token generation was successful.
        expect(response.status()).toBe(200);

        // Convert the response into JSON.
        const responseBody = await response.json();

        // Store the generated access token.
        token = responseBody.access_token;

        // Print the response for debugging.
        console.log(responseBody);

        // Print the generated token for learning/debugging.
        console.log(token);
    });

    // Create a new incident.
    test("Test to create incident", async ({ request }) => {

        // Send a POST request to create the incident.
        const response = await request.post(
            "https://dev426992.service-now.com/api/now/table/incident",
            {
                // Send the required request headers.
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },

                // Send the incident details in the request body.
                data: {
                    "short_description": "VDI issue using Playwright API"
                }
            }
        );

        // Verify that the incident was created successfully.
        expect(response.status()).toBe(201);

        // Convert the response into JSON.
        const responseBody = await response.json();

        // Extract the sys_id from the created incident.
        sys_id = responseBody.result.sys_id;

        // Print the generated sys_id.
        console.log("The current sys_id is: " + sys_id);

        // Print the complete response for debugging.
        console.log(responseBody);
    });

    // Retrieve the incident using the generated sys_id.
    test("Test to retrieve incident", async ({ request }) => {

        // Send a GET request using the stored sys_id.
        const response = await request.get(
            `https://dev426992.service-now.com/api/now/table/incident/${sys_id}`,
            {
                // Send the required request headers.
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        // Verify that the incident was retrieved successfully.
        expect(response.status()).toBe(200);

        // Convert the response into JSON.
        const responseBody = await response.json();

        // Print the retrieved incident.
        console.log(responseBody);

        // Verify that the retrieved sys_id matches the created incident.
        expect(responseBody.result.sys_id).toBe(sys_id);
    });

    // Update the existing incident.
    test("Test to update an incident", async ({ request }) => {

        // Send a PATCH request to update the short description.
        const response = await request.patch(
            `https://dev426992.service-now.com/api/now/table/incident/${sys_id}`,
            {
                // Send the required request headers.
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },

                // Send the field that needs to be updated.
                data: {
                    "short_description": "VDI issue using Playwright API was rectified now for 2nd time"
                }
            }
        );

        // Verify that the incident was updated successfully.
        expect(response.status()).toBe(200);

        // Convert the response into JSON.
        const responseBody = await response.json();

        // Extract the updated short description.
        const updatedDescription =
            responseBody.result.short_description;

        // Print the updated description.
        console.log("The updated description is: " + updatedDescription);

        // Verify that the description was actually updated.
        expect(updatedDescription).toBe(
            "VDI issue using Playwright API was rectified now for 2nd time"
        );
    });
});