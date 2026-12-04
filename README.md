# Osumare Assignment

## Project Structure

```text
.
├── backend/
│   ├── node_modules/
│   ├── .gitignore
│   ├── data.json
│   ├── index.json
│   └── package.json
│
├── docs/
│   ├── api.md
│   ├── decisions.md
│   ├── frontend.md
│   └── structure.md
│
├── frontend/
│   ├── css/
│   ├── html/
│   └── js/
│
├── .gitignore
└── README.md
```

## Backend Setup

Follow the steps below to install and run the backend server locally.

### 1. Navigate to the Backend Directory

```bash
cd backend
```

### 2. Install Dependencies

Using pnpm:

```bash
pnpm install
```

Or using npm:

```bash
npm install
```

### 3. Start the Server

Using pnpm:

```bash
pnpm start
```

The backend server will start at:

```text
http://localhost:8000
```

##  API Testing

You can test the REST API endpoints using [Postman](https://www.postman.com/).

### Testing Instructions

1. Start the backend server.
2. Open Postman.
3. Select the required HTTP method:
   - `GET` – Retrieve tasks
   - `POST` – Create a new task
   - `PUT` – Update an existing task
   - `DELETE` – Delete a task
4. Enter the API endpoint:

   ```text
   http://localhost:8000/tasks
   ```

5. For `POST` and `PUT` requests, provide the required data in the request body.
6. Send the request and inspect the response.

For detailed endpoint documentation, request formats, and examples, refer to:

**[`docs/api.md`](docs/api.md)**

## Frontend

The frontend is organized into separate directories for better maintainability and separation of concerns.

| Directory | Description |
|---|---|
| `frontend/index.html` | Contains the HTML structure and page layouts. |
| `frontend/style.css` | Contains stylesheets responsible for the application's UI and design. |
| `frontend/script.js` | Contains JavaScript logic and frontend functionality. |

Refer to **[`docs/frontend.md`](docs/frontend.md)** for additional frontend documentation.

Initiliazation:
1. Start the Live Server:

   ```text
   Open Live Server
   ```

## Documentation

The `docs/` directory contains detailed project documentation.

| File | Description |
|---|---|
| `api.md` | API endpoints, HTTP methods, request formats, and responses. |
| `decisions.md` | Technical decisions and implementation rationale. |
| `frontend.md` | Frontend architecture and implementation details. |
| `structure.md` | Overview of the project structure and organization. |

## Important Note

**Data Persistence:** The application currently uses in-memory storage.

- Changes made through API requests are not permanently stored.
- All modifications are lost when the backend server is restarted.
- The application resets to its initial data state after every restart.

## Getting Started

To run the project locally:

1. Clone or download the repository.
2. Install the backend dependencies.
3. Start the backend server.
4. Open the frontend files in a browser.
5. Use Postman to test the available API endpoints.

---
