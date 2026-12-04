# 1. Data
- Used mockaroo - https://www.mockaroo.com/ for Mock Hardcoded Data

- The data is hardcoded into `data.json` so that server loads it once and we use it throughout our process.

# 2. IDs
- IDs in the mock data are generated in a numerical ascending order.
- Further IDs are created using a `cnt` counter which has a base value of the length of the data `cnt = tasks.length`, it increments everytime a new id is created.

# 3. Lookups
- `find` is used in GET and PUT because we need the entire data to work with.
- `findIndex` and `splice` is used in DELETE because we need the data's index to delete it using splice command.

# 4. Validation
- `task_id` needs to be unique at every point therefore while working for thousands of data, generating unique data points is less practical therefore it is automated and guarranteed to be different every time.

# 5. Errors
- The error handlers and middleware is placed at the last with the structure.
1. Express
2. Routes
3. Error Handlers

# 6. Trade-offs
- Data Resets on every server restart therefore the changes isnt saved.
- It can be improved with creating a `newdata.json` in which we can store our changes without touching our original data.