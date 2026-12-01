# ServiceNow API with Playwright — Complete Theory & Reference Notes

## 1. Overview

This document explains the ServiceNow API automation program using Playwright Test with TypeScript.

The flow is:

1. Generate an OAuth access token
2. Create a ServiceNow incident
3. Retrieve the created incident
4. Update the incident
5. Delete the incident

The current program shown contains token generation, create, retrieve, and update. A delete test can be added to complete the CRUD flow.

---

## 2. Basic API Terms

### API

API stands for **Application Programming Interface**. It allows software systems to communicate with each other using defined requests and responses.

### API Client

The application that sends API requests.

Examples:

- Postman
- Playwright
- curl
- REST Assured

In this program, Playwright is the API client.

### API Server

The system that receives the request, processes it, and returns a response.

Here, ServiceNow is the API server.

### Request

An API request can contain:

- HTTP method
- URL/endpoint
- Headers
- Query parameters
- Path parameters
- Request body
- Authentication

### Response

An API response normally contains:

- Status code
- Response headers
- Response body

---

## 3. HTTP Methods

| Method | Common Purpose |
|---|---|
| GET | Retrieve data |
| POST | Create/submit data |
| PUT | Replace/update a resource |
| PATCH | Partially update a resource |
| DELETE | Delete a resource |
| HEAD | Retrieve headers without a response body |
| OPTIONS | Check supported communication methods |

The program mainly uses:

```text
POST → Create
GET → Retrieve
PUT → Update
DELETE → Delete
```

---

## 4. Endpoint

An endpoint is a specific API location used to perform an operation.

Examples:

```text
/oauth_token.do
```

and:

```text
/api/now/table/incident
```

For one specific incident:

```text
/api/now/table/incident/{sys_id}
```

---

## 5. URL, URI, Path Parameter and Query Parameter

### URL

Example:

```text
https://dev426992.service-now.com/api/now/table/incident
```

URL identifies where a resource can be accessed.

### URI

URI stands for Uniform Resource Identifier. It identifies a resource. A URL is a type of URI.

### Path Parameter

A path parameter identifies a specific resource.

Example:

```text
/api/now/table/incident/abc123
```

Here `abc123` is the incident identifier.

In the program:

```typescript
`https://dev426992.service-now.com/api/now/table/incident/${sys_id}`
```

### Query Parameter

Query parameters are generally used for filtering, searching, sorting, pagination, or controlling a response.

Example:

```text
/api/now/table/incident?sysparm_limit=10
```

---

## 6. Headers

Headers provide additional information about a request or response.

The program uses:

```text
Content-Type
Authorization
```

### Content-Type

```text
Content-Type: application/json
```

This tells the server that the request body is JSON.

### Authorization

```text
Authorization: Bearer <access_token>
```

This supplies the access token to protected ServiceNow APIs.

---

## 7. Authentication and Authorization

### Authentication

Authentication answers:

> Who are you?

Examples include username/password, OAuth, API keys, and tokens.

### Authorization

Authorization answers:

> What are you allowed to do?

A successfully authenticated user/client may still lack permission for a particular operation.

---

## 8. Bearer Token

A bearer token is an access token sent in the Authorization header.

Example:

```text
Authorization: Bearer <token>
```

The token is sensitive information and should not be committed to Git or printed unnecessarily.

---

## 9. OAuth Token Generation

The program first sends a POST request to:

```text
/oauth_token.do
```

The request uses form data such as:

```text
client_id
client_secret
username
password
grant_type
```

The response contains:

```text
access_token
```

The program stores this value in:

```typescript
token
```

The token is then used in later requests.

---

## 10. CRUD

CRUD means:

| CRUD | HTTP Method | Operation |
|---|---|---|
| C | POST | Create |
| R | GET | Read |
| U | PUT/PATCH | Update |
| D | DELETE | Delete |

The complete ServiceNow flow is:

```text
Generate Token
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

---

## 11. Playwright API Testing

Playwright supports API testing through its request fixture.

Example:

```typescript
async ({ request }) => {
```

Common methods:

```typescript
request.get()
request.post()
request.put()
request.patch()
request.delete()
```

No browser page is required for these API calls.

---

## 12. POST Request

The create incident operation uses POST.

Example:

```typescript
const response = await request.post(url, {
    headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
    },
    data: {
        "short_description": "VDI issue using playwright API"
    }
});
```

POST is commonly used to create a resource.

---

## 13. Form Data vs JSON Data

The OAuth request uses:

```typescript
form: {
    "client_id": "...",
    "client_secret": "...",
    "username": "...",
    "password": "...",
    "grant_type": "password"
}
```

The incident request uses:

```typescript
data: {
    "short_description": "VDI issue using playwright API"
}
```

In this program:

| Playwright option | Purpose |
|---|---|
| `form` | Form URL encoded request data |
| `data` | Request body data, commonly JSON |

---

## 14. Response JSON

The program uses:

```typescript
const responseBody = await response.json();
```

This parses the JSON response so its fields can be accessed.

For example:

```typescript
responseBody.result.sys_id
```

---

## 15. Status Codes

The program uses:

```typescript
response.status()
```

Common HTTP status codes:

| Status | Meaning |
|---|---|
| 200 | OK |
| 201 | Created |
| 202 | Accepted |
| 204 | No Content |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 405 | Method Not Allowed |
| 409 | Conflict |
| 500 | Internal Server Error |
| 502 | Bad Gateway |
| 503 | Service Unavailable |

Important:

```typescript
console.log(response.status());
```

only prints the status.

It does not assert it.

For validation:

```typescript
expect(response.status()).toBe(200);
```

---

## 16. Create Incident

The create endpoint is:

```text
/api/now/table/incident
```

The request sends:

```json
{
  "short_description": "VDI issue using playwright API"
}
```

After creation, the response contains the incident information.

The program captures:

```typescript
sys_id = responseBody.result.sys_id;
```

The `sys_id` identifies the created incident.

---

## 17. Retrieve Incident

The retrieve request uses the generated `sys_id`:

```typescript
const response = await request.get(
    `https://dev426992.service-now.com/api/now/table/incident/${sys_id}`,
    {
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    }
);
```

Purpose:

> Retrieve the specific incident created earlier.

---

## 18. Update Incident

The current program uses PUT:

```typescript
const response = await request.put(
    `https://dev426992.service-now.com/api/now/table/incident/${sys_id}`,
    {
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        data: {
            "short_description": "VDI issue using playwright API was rectified now for 2nd time"
        }
    }
);
```

The updated response is then parsed and the updated description is read.

---

## 19. PUT vs PATCH

PUT generally represents replacement/update semantics.

PATCH is generally used for partial updates.

Because this example changes only `short_description`, PATCH may be a better semantic choice depending on the ServiceNow API behavior and project convention.

Example:

```typescript
await request.patch(url, {
    headers: headers,
    data: {
        short_description: "Updated description"
    }
});
```

Always follow the API documentation for the specific endpoint.

---

## 20. Delete Incident

A delete request can follow this pattern:

```typescript
const response = await request.delete(
    `https://dev426992.service-now.com/api/now/table/incident/${sys_id}`,
    {
        headers: {
            "Authorization": `Bearer ${token}`
        }
    }
);
```

A successful delete may return 204 No Content, depending on API behavior. Verify the actual response from the target ServiceNow instance.

---

## 21. Why `test.describe.serial()` Is Used

The tests have dependencies:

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

The create test needs the token.

The retrieve, update, and delete tests need the `sys_id`.

Therefore, execution order matters.

The program uses:

```typescript
test.describe.serial(...)
```

to execute the tests in sequence.

---

## 22. Shared Variables

The current code declares:

```typescript
let token: any;
let sys_id: any;
```

A better TypeScript version is:

```typescript
let token: string;
let sys_id: string;
```

because both values are expected to be strings.

---

## 23. Why a Collection Can Fail When Individual Requests Work

For a dependent API flow, later requests require values generated earlier.

Example:

```text
Generate Token
      ↓
token
      ↓
Create Incident
      ↓
sys_id
      ↓
Retrieve / Update / Delete
```

If a collection runner does not preserve the token or `sys_id`, later requests can fail.

Other causes can include:

- Incorrect request order
- Missing environment variables
- Wrong environment selected
- Expired token
- Authentication mismatch
- Previous request failure
- Incorrect endpoint or HTTP method
- Incorrect variable scope

The important concept is:

> Dependent requests require state to be available to subsequent requests.

---

## 24. API Assertions

A good API automation test should validate the response instead of only printing it.

Example:

```typescript
expect(response.status()).toBe(201);
```

Validate the response body too:

```typescript
expect(responseBody.result.sys_id).toBeTruthy();
```

And a field:

```typescript
expect(responseBody.result.short_description)
    .toBe("VDI issue using playwright API");
```

---

## 25. Recommended Validations

### Token

Validate:

- Successful status
- `access_token` exists

### Create

Validate:

- Expected status
- `sys_id` exists
- Expected description

### Retrieve

Validate:

- Expected status
- Correct `sys_id`
- Expected description

### Update

Validate:

- Expected status
- Updated description

### Delete

Validate:

- Expected successful delete response

Optionally retrieve the incident afterward and verify the expected not-found behavior.

---

## 26. Test Data and Secrets

The sample code contains sensitive-looking values such as:

```text
client_secret
password
```

Do not hardcode real credentials in production automation.

Use:

- `.env`
- environment variables
- CI/CD secret variables

Example:

```text
SERVICENOW_BASE_URL=...
SERVICENOW_CLIENT_ID=...
SERVICENOW_CLIENT_SECRET=...
SERVICENOW_USERNAME=...
SERVICENOW_PASSWORD=...
```

Also use:

```text
.env.example
```

for documenting required variables without exposing real values.

Never commit real credentials to GitHub.

If real credentials have already been exposed, rotate them.

---

## 27. Recommended Project Structure

```text
Playwright-API-Project/
│
├── tests/
│   └── servicenow/
│       └── incident.spec.ts
│
├── utils/
│   └── apiUtils.ts
│
├── fixtures/
│
├── .env
├── .env.example
├── .gitignore
├── playwright.config.ts
├── package.json
└── README.md
```

---

## 28. Important Learning Points

1. API automation can be performed without browser UI automation.
2. Playwright provides an API request fixture.
3. Authentication can be performed before business API calls.
4. Tokens can be reused for subsequent requests.
5. IDs returned from create operations can be reused for retrieve/update/delete.
6. Dependent tests require controlled execution order.
7. Status codes should be asserted, not only printed.
8. Response bodies should be validated.
9. Sensitive credentials should not be hardcoded.
10. API automation should validate business behavior.

---

## 29. Quick Revision

```text
API
 |
 +-- Request
 |    +-- Method
 |    +-- URL
 |    +-- Headers
 |    +-- Parameters
 |    +-- Body
 |
 +-- Response
      +-- Status Code
      +-- Headers
      +-- Body
```

ServiceNow:

```text
POST Token
     ↓
Access Token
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

---

## 30. Interview-Level Summary

> I automated ServiceNow REST API operations using Playwright with TypeScript. The flow starts by generating an OAuth access token using the ServiceNow token endpoint. I store the access token and use it as a Bearer token for subsequent API calls. I then create an incident using POST, capture the generated sys_id from the response, and use that sys_id to retrieve and update the incident. The tests are executed serially because the later operations depend on values generated by earlier requests. I validate response status codes and response body values using Playwright assertions. For production use, I would externalize credentials into environment variables or CI/CD secrets rather than hardcoding them.
