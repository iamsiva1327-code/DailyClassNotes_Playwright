# ServiceNow API with Playwright — Interview Questions & Theory

## 1. Basic API Questions

### 1. What is an API?

API stands for Application Programming Interface. It allows two software systems to communicate through defined requests and responses.

### 2. What is API testing?

API testing validates backend API behavior by sending requests and validating responses such as status codes, response body, headers, authentication, and business behavior.

### 3. What is an API client?

An API client is the application or tool that sends requests.

Examples:

- Postman
- Playwright
- curl
- REST Assured

### 4. What is an API server?

The server receives the request, processes it, and returns a response. In this example, ServiceNow is the API server.

### 5. What is an API endpoint?

An endpoint is a specific API location used to perform an operation.

Example:

```text
/api/now/table/incident
```

---

## 2. HTTP Questions

### 6. What is an HTTP method?

An HTTP method tells the server what operation the client wants to perform.

Common methods:

```text
GET
POST
PUT
PATCH
DELETE
```

### 7. What is the difference between GET and POST?

GET is generally used to retrieve data.

POST is generally used to create or submit data.

### 8. What is the difference between PUT and PATCH?

PUT generally represents replacement/update semantics.

PATCH is generally used for partial updates.

### 9. What is DELETE?

DELETE is used to remove a resource.

---

## 3. URL and Parameters

### 10. What is a URL?

URL stands for Uniform Resource Locator and identifies where a resource can be accessed.

### 11. What is a URI?

URI stands for Uniform Resource Identifier and identifies a resource. A URL is a type of URI.

### 12. What is a path parameter?

A path parameter identifies a specific resource.

Example:

```text
/api/now/table/incident/abc123
```

Here `abc123` is the incident identifier.

### 13. What is a query parameter?

A query parameter is commonly used for filtering, searching, sorting, pagination, or controlling a response.

Example:

```text
/api/now/table/incident?sysparm_limit=10
```

### 14. What is the difference between path and query parameters?

| Path Parameter | Query Parameter |
|---|---|
| Identifies a resource | Controls/filters a request |
| Part of the path | Appears after `?` |
| `/incident/123` | `/incident?limit=10` |

---

## 4. Headers and Authentication

### 15. What is a request header?

A request header provides additional information about a request.

Examples:

```text
Content-Type
Authorization
```

### 16. What is Content-Type?

It tells the server the format of the request body.

Example:

```text
Content-Type: application/json
```

### 17. What is authentication?

Authentication verifies identity.

### 18. What is authorization?

Authorization determines what an authenticated client is allowed to access or perform.

### 19. What is a Bearer token?

A bearer token is an access token sent through the Authorization header.

Example:

```text
Authorization: Bearer <token>
```

---

## 5. ServiceNow Program Questions

### 20. Explain the complete flow of the ServiceNow automation.

The flow is:

```text
Generate OAuth Token
        ↓
Create Incident
        ↓
Capture sys_id
        ↓
Retrieve Incident
        ↓
Update Incident
        ↓
Delete Incident
```

The current program contains token generation, create, retrieve, and update. Delete needs to be added if it is not already present.

### 21. Why is the token generated first?

Because the incident APIs require authentication. The access token is generated first and then used in the Authorization header of subsequent requests.

### 22. Where is the token stored?

The current code stores it in:

```typescript
let token: any;
```

A better TypeScript declaration is:

```typescript
let token: string;
```

### 23. Where does the token come from?

It is extracted from the token response:

```typescript
token = responseBody.access_token;
```

### 24. Why is `sys_id` important?

`sys_id` identifies the specific ServiceNow incident created by the test.

### 25. Where is `sys_id` captured?

```typescript
sys_id = responseBody.result.sys_id;
```

### 26. Why do retrieve and update use `sys_id`?

Because those operations need to target the specific incident created earlier.

---

## 6. Playwright API Questions

### 27. Can Playwright be used for API testing?

Yes. Playwright provides API testing support through its request fixture.

### 28. What is the `request` fixture?

It provides an API request context that can send HTTP requests without opening a browser page.

### 29. What API methods can Playwright use?

```typescript
request.get()
request.post()
request.put()
request.patch()
request.delete()
```

### 30. Why do we use `await`?

API requests are asynchronous operations. `await` waits for the Promise to resolve before continuing.

### 31. What does `response.json()` do?

It parses the JSON response body.

```typescript
const responseBody = await response.json();
```

### 32. What does `response.status()` do?

It returns the HTTP status code.

---

## 7. Serial Execution Questions

### 33. Why is `test.describe.serial()` used?

The tests are dependent:

```text
Token
 ↓
Create
 ↓
Retrieve
 ↓
Update
 ↓
Delete
```

The later tests require values generated by earlier tests, so serial execution preserves the required order.

### 34. What happens if the create test fails?

The `sys_id` may not be generated, so retrieve/update/delete tests that depend on it can fail.

### 35. Why might individual API requests work but a collection fail?

Investigate:

1. Request order
2. Token persistence
3. `sys_id` persistence
4. Environment variables
5. Authentication
6. Previous request failures
7. Expired token
8. Endpoint/method configuration

The key issue is often state or variable propagation between dependent requests.

---

## 8. Status Code Questions

### 36. What does 200 mean?

Successful request.

### 37. What does 201 mean?

Resource successfully created.

### 38. What does 204 mean?

Successful processing with no response body. It is commonly used for successful deletes, although the actual API behavior should be verified.

### 39. What does 400 mean?

Bad Request.

### 40. What does 401 mean?

Unauthorized. Authentication is missing, invalid, or not accepted.

### 41. What does 403 mean?

Forbidden. The request is understood but the client does not have sufficient permission.

### 42. What does 404 mean?

Not Found.

### 43. What does 405 mean?

Method Not Allowed. The endpoint exists, but the HTTP method is not allowed for that endpoint.

---

## 9. Assertion Questions

### 44. Is `console.log(response.status())` an assertion?

No. It only prints the status.

Use:

```typescript
expect(response.status()).toBe(200);
```

### 45. Why are assertions important?

Assertions determine whether actual behavior matches expected behavior.

### 46. What should you validate after creating an incident?

Validate:

- Status code
- `sys_id`
- Expected incident fields

Example:

```typescript
expect(response.status()).toBe(201);
expect(responseBody.result.sys_id).toBeTruthy();
```

### 47. What should you validate after retrieving an incident?

Validate the status, expected `sys_id`, and expected incident fields.

### 48. What should you validate after updating?

Validate the status and the updated field value.

---

## 10. Scenario-Based Questions

### 49. Token generation succeeds but create returns 401. What will you check?

Check:

1. Token was captured.
2. Authorization header is correct.
3. `Bearer` is included.
4. Token has not expired.
5. Correct ServiceNow instance is used.
6. User/client has required permissions.

### 50. Create returns 201 but retrieve returns 404. What will you check?

Check:

1. `sys_id` extraction.
2. `sys_id` value passed in the URL.
3. Correct instance.
4. Incident creation.
5. Correct endpoint.

### 51. Retrieve works but update returns 405. What will you check?

Check the HTTP method and endpoint. Verify whether PUT or PATCH is supported by the target ServiceNow endpoint.

### 52. Postman works but Playwright fails. What will you compare?

Compare:

- URL
- Method
- Headers
- Authorization
- Content-Type
- Body
- Query parameters
- Path parameters
- Environment variables
- Request order

### 53. How would you debug an API test failure?

Check:

1. URL
2. Method
3. Headers
4. Body
5. Status code
6. Response body
7. Authentication
8. Token/sys_id values
9. Execution order
10. Environment configuration

---

## 11. Coding Questions

### 54. How do you send a POST request?

```typescript
const response = await request.post(url, {
    headers: headers,
    data: payload
});
```

### 55. How do you send a GET request?

```typescript
const response = await request.get(url, {
    headers: headers
});
```

### 56. How do you send a PUT request?

```typescript
const response = await request.put(url, {
    headers: headers,
    data: payload
});
```

### 57. How do you send a PATCH request?

```typescript
const response = await request.patch(url, {
    headers: headers,
    data: payload
});
```

### 58. How do you send a DELETE request?

```typescript
const response = await request.delete(url, {
    headers: headers
});
```

### 59. How do you extract `sys_id` from the response?

```typescript
const responseBody = await response.json();
const sysId = responseBody.result.sys_id;
```

### 60. How do you pass a dynamic `sys_id` in a URL?

```typescript
const url = `${baseUrl}/api/now/table/incident/${sys_id}`;
```

---

## 12. Advanced Questions

### 61. Why should API tests be independent where possible?

Independent tests are easier to run in parallel, debug, retry, and maintain.

Dependent CRUD flows are useful for validating an end-to-end business flow, but excessive dependencies can make a suite fragile.

### 62. What is the difference between API and UI testing?

| API Testing | UI Testing |
|---|---|
| Tests backend/API behavior | Tests user interface |
| Generally faster | Generally slower |
| No browser required | Browser often required |
| Validates request/response | Validates user-facing behavior |

### 63. Why use Playwright for API testing?

Playwright supports both browser and API testing, allowing one framework to handle UI automation, API calls, authentication setup, test data preparation, and API validation.

### 64. What is APIRequestContext?

It is Playwright's API request context used to send HTTP requests and maintain request-related configuration/state.

### 65. How would you improve this ServiceNow test?

I would:

1. Use `string` instead of `any`.
2. Add status code assertions.
3. Add response body assertions.
4. Externalize credentials.
5. Store the base URL in configuration/environment variables.
6. Reuse common headers.
7. Create reusable API utilities where appropriate.
8. Consider PATCH for partial updates.
9. Add the delete operation.
10. Add cleanup where appropriate.
11. Avoid logging sensitive values.

---

## 13. Interview Explanation — Short Version

> I automated ServiceNow REST API operations using Playwright with TypeScript. First, I generate an OAuth access token and store it. I then use the Bearer token to create an incident through the ServiceNow Table API. From the create response, I capture the incident's sys_id. I use that sys_id to retrieve and update the incident. The tests are executed serially because later operations depend on values generated by earlier requests. I validate status codes and response body values using Playwright assertions. For production implementation, I would externalize credentials into environment variables or CI/CD secrets rather than hardcoding them.

---

## 14. Quick Interview Revision

```text
API
 ↓
Request
 ├── Method
 ├── URL
 ├── Headers
 ├── Parameters
 └── Body
 ↓
Server
 ↓
Response
 ├── Status Code
 ├── Headers
 └── Body
```

ServiceNow:

```text
OAuth Token
    ↓
Bearer Token
    ↓
POST Incident
    ↓
sys_id
    ↓
GET Incident
    ↓
PUT/PATCH Incident
    ↓
DELETE Incident
```

Key Playwright APIs:

```typescript
request.get()
request.post()
request.put()
request.patch()
request.delete()
response.status()
response.json()
expect()
```

Key interview concepts:

```text
API
HTTP
Endpoint
URL
URI
Path Parameter
Query Parameter
Headers
Request Body
Response Body
Authentication
Authorization
Bearer Token
OAuth
CRUD
Status Codes
Assertions
APIRequestContext
test.describe.serial()
Dynamic sys_id
Environment Variables
```
