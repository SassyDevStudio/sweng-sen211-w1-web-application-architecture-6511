# SEN211 LAB 1 - WRITTEN ANSWERS

## Exercise 1.1: Web Application Request-Response Trace

- Application: Google Search
- Request URL: https://www.google.com/search?q=SEN211
- HTTP Method: GET
- Response Status Code: 200 OK
- Request Content-Type: Not applicable (GET request has no body).
- Response Content-Type: text/html; charset=UTF-8
- Response Payload Format: HTML
- Server: gws

### Three-Tier Architecture

```text
+---------------------------+
| PRESENTATION TIER         |
| Browser (Google Search)   |
| Displays search results   |
+---------------------------+
             |
        HTTP GET Request
             |
             v
+---------------------------+
| APPLICATION TIER          |
| Google Web Server         |
| Processes search request  |
+---------------------------+
             |
       Database Query
             |
             v
+---------------------------+
| DATA TIER                 |
| Google Database           |
| Stores and retrieves data|
+---------------------------+

Response travels back to the browser.
```

## Exercise 1.3: Reflection

Client-side validation should be paired with server-side validation because users can bypass browser validation. Server-side validation protects the application against invalid or malicious data and ensures data integrity and security.
