# Security Checklist

- [ ] **Always validate data on the server, not just client-side.**  
      _Current status: Not implemented in this ws5._  
      This demo only performs client-side validation in JavaScript. There is no real server-side validation; data is sent to a public test API (jsonplaceholder). In production, always validate all data on the server to prevent malicious or malformed input.

- [ ] **Avoid storing sensitive data (for example, passwords) in localStorage or logs.**  
      _Current status: Not secure in this ws5._  
      The demo saves the password field in localStorage as part of the draft autosave feature, and logs it to the console when saving/restoring drafts and on submission. This is insecure and should never be done in a real application. Passwords and other sensitive data must not be stored in localStorage or output to logs.

- [ ] **Use HTTPS and keep Application Programming Interface (API) keys on the server.**  
      _Current status: Not applicable in this ws5._  
      The demo uses a public test API endpoint (jsonplaceholder) over HTTPS, but does not use any API keys. In a real app, API keys and secrets must never be exposed in client-side code; always keep them on the server and use HTTPS for all network requests.
