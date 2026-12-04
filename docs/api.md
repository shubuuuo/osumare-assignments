# REST API - JSON
## BASE URL - http://localhost:8000

### All The Fields:

|Name|type|Required?|
|----|----|--------|
|task_id|Number|Ignored|
|title|String|Required|
|description|String|Required|
|assigned_to|String|Optional|
|assigned_at|String|Optional|
|deadline|String|Optional|
|status|String|Optional|

### Error Code Meaning
|Code|Meaning|
|---|-------|
|200|OK|
|201|Created|
|400|Bad Request|
|404|Not Found|
|500|Internal Server Error|


# List of Actions

## 1. GET `/tasks`

Retrieve a list of all tasks.

**Example:**
```http
GET http://localhost:8000/tasks
```

**Success:** `200`

**Error Code:** `500`

**Response:**
```json
[
    {
        "task_id": 2,
        "title": "semper est quam pharetra magna ac consequat metus sapien",
        "description": "Curabitur convallis. Duis consequat dui nec nisi volutpat eleifend. Donec ut dolor. Morbi vel lectus in quam fringilla rhoncus. Mauris enim leo, rhoncus sed, vestibulum sit amet, cursus id, turpis. Integer aliquet, massa id lobortis convallis, tortor risus dapibus augue, vel accumsan tellus nisi eu orci.",
        "assigned_to": "Zahara Kleinholz",
        "assigned_at": "28/05/2024",
        "deadline": "03/06/2026",
        "status": "in-progress"
    },
    {},
    {}...
]
```

---

## 2. GET `/tasks/:id`

Retrieve a specific task by ID.

**Examples:**
- `GET /tasks/1`: Retrieve the task with ID 1.
- `GET /tasks/2`: Retrieve the task with ID 2.

### Dynamic Path Parameters

| Parameter | Description |
|---|---|
| `:id` | Variable / Dynamic |

**Example:**
```http
GET http://localhost:8000/tasks/1
```

**Success:** `200`

**Error Code:** `404`

**Response:**
```json
[
    {
        "task_id": 2,
        "title": "semper est quam pharetra magna ac consequat metus sapien",
        "description": "Curabitur convallis. Duis consequat dui nec nisi volutpat eleifend. Donec ut dolor. Morbi vel lectus in quam fringilla rhoncus. Mauris enim leo, rhoncus sed, vestibulum sit amet, cursus id, turpis. Integer aliquet, massa id lobortis convallis, tortor risus dapibus augue, vel accumsan tellus nisi eu orci.",
        "assigned_to": "Zahara Kleinholz",
        "assigned_at": "28/05/2024",
        "deadline": "03/06/2026",
        "status": "in-progress"
    }
]
```

---

## 3. POST `/tasks`

Create a new task.

**Example:**
```http
POST http://localhost:8000/tasks
```

**Success:** `201`

**Error Code:** `400`

**Input:**
```json
[
    {
        "title": "hello",
        "description": "i am here, whats up",
        "assigned_to": "Pokemon",
        "assigned_at": "02/11/2023",
        "deadline": "02/11/2025",
        "status": "done"
    }
]
```

**Output:**
```json
[
    {
        "message": "Task created successfully",
        "task": {
            "title": "hello",
            "description": "i am here, whats up",
            "assigned_to": "Pokemon",
            "assigned_at": "02/11/2023",
            "deadline": "02/11/2025",
            "status": "done",
            "task_id": 1002
        }
    }
]
```

---

## 4. PUT `/tasks/:id`

Update an existing task by ID.

**Examples:**
- `PUT /tasks/1`: Update the task with ID 1.
- `PUT /tasks/2`: Update the task with ID 2.

**Example:**
```http
PUT http://localhost:8000/tasks/1
```

**Success:** `200`

**Error Code:** `404`

**Input:**
```json
[
    {
        "title": "hello",
        "description": "i am here, whats up"
    }
]
```

**Output:**
```json
[
    {
        "task_id": 4,
        "title": "hello",
        "description": "i am here, whats up",
        "assigned_to": "Jone Phalip",
        "assigned_at": "13/06/2024",
        "deadline": "03/02/2026",
        "status": "done"
    }
]
```

---

## 5. DELETE `/tasks/:id`

Delete a task by ID.

**Example:**
```http
DELETE http://localhost:8000/tasks/1
```

**Success:** `200`

**Error Code:** `404`

**Output:**
```json
[
    [
        {
            "task_id": 4,
            "title": "hello",
            "description": "i am here, whats up",
            "assigned_to": "Jone Phalip",
            "assigned_at": "13/06/2024",
            "deadline": "03/02/2026",
            "status": "done"
        }
    ]
]
```
