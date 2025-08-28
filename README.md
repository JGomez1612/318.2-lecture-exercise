### Express JS

### Learning Objectives
- Create an Express application.
- Implement Express routing.
- Explain the usage of route paths.
- Create routes with route parameters.
- Create Express middleware.
- Use Express middleware, including third-party middleware.
- Summarize common middleware use cases.
- Explain the purpose of template engines.
- Create and register a basic template engine.
- Use response object methods to generate rendered template views.
- Use response object methods to send JSON data responses to client requests


### Express Routing
- Express routes have the following structure:
    - app.method(path, handler)
        - app is the instance of Express.
        - method is the HTTP request method, in lowercase (GET, POST, DELETE, etc.).
        - path is the URL path on the server.
        - handler is the function executed when the route is matched.   