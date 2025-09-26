# Python Eval API

This is a simple Node.js API server that executes Python code sent via HTTP POST requests. It is designed to be run in a Docker container and used as a backend for a React app or other frontend.

## Features
- Accepts Python code via `/api/run-python` POST endpoint
- Executes code using Python installed in the environment
- Returns output or error in JSON response

## Usage

### Install dependencies
```
npm install
```

### Start the server
```
npm start
```

### Sample Request
```
POST /api/run-python
Content-Type: application/json

{
  "code": "print('Hello, world!')"
}
```

### Sample Response
```
{
  "output": "Hello, world!\n"
}
```

or if there is an error:

```
{
  "error": "Traceback (most recent call last):\n  File \"<string>\", line 1, in <module>\nNameError: name 'prin' is not defined\n"
}
```

## Docker
Make sure your Dockerfile installs Python (e.g., `apt-get install -y python3`).
