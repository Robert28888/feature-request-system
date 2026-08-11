# Simple Feature Request App — TODO

## Goal

Create a small practice project where users can submit feature requests.

Use:

- Next.js
- TypeScript
- PostgreSQL
- Docker Compose

Keep it simple. No authentication, no admin panel, no complicated permissions.

---

## 0. Fork the repository

- [ ] Open the repository on GitHub
- [ ] Click **Fork**
- [ ] Select your GitHub account
- [ ] Keep the repository name or choose a new one
- [ ] Click **Create fork**
- [ ] Clone your fork:

```bash
git clone https://github.com/YOUR_USERNAME/REPOSITORY_NAME.git
cd REPOSITORY_NAME
```

- [ ] Add the original repository as `upstream`:

```bash
git remote add upstream https://github.com/ORIGINAL_OWNER/REPOSITORY_NAME.git
git remote -v
```

- [ ] Create a work branch:

```bash
git switch -c feature/feature-request-system
```

- [ ] Push changes to your fork:

```bash
git add .
git commit -m "Build feature request system"
git push -u origin feature/feature-request-system
```

- [ ] Open GitHub and create a pull request from your fork

---

## 1. Create the Next.js app

- [ ] Create a Next.js project
- [ ] Use TypeScript
- [ ] Use the App Router
- [ ] Add a simple clean UI
- [ ] Tailwind CSS can be used

---

## 2. Create the feature request form

Create a page where the user can submit a feature request.

The form needs:

### What do you want?

Textarea example:

```text
I want dark mode in the application.
```

### Why do you want it?

Textarea example:

```text
Because I often use the application at night.
```

### Submit button

```text
Submit Request
```

Both fields are required.

---

## 3. PostgreSQL database

Use PostgreSQL.

PostgreSQL should run in Docker.

Create a table for feature requests.

Example fields:

```text
id
request
reason
created_at
```

Example:

```text
id: 1

request:
I want dark mode.

reason:
It is easier to use at night.

created_at:
2026-08-11
```

You can use Prisma to connect Next.js to PostgreSQL.

---

## 4. Save the request

When the user presses:

```text
Submit Request
```

the app should:

1. Check that both fields are filled in
2. Send the data to the backend
3. Save it into PostgreSQL
4. Show a success message

Example:

```text
Feature request submitted successfully.
```

---

## 5. API

Create a simple API route.

### Create request

```http
POST /api/feature-requests
```

Example body:

```json
{
  "request": "I want dark mode.",
  "reason": "It is easier to use at night."
}
```

Save this data into PostgreSQL.

---

## 6. Show submitted requests

Create a page:

```text
/feature-requests
```

Show all saved requests.

Example:

```text
--------------------------------

Feature Request

What:
I want dark mode.

Why:
It is easier to use at night.

Submitted:
11 August 2026

--------------------------------
```

Newest requests should appear first.

---

## 7. Docker

Use Docker Compose.

It should contain:

```text
Next.js app
PostgreSQL
```

The project should start with:

```bash
docker compose up -d
```

PostgreSQL data should use a Docker volume so the requests are not deleted when the containers restart.

---

## 8. Environment variables

Do not hardcode the database password.

Create:

```text
.env
```

Example:

```env
POSTGRES_USER=feature_user
POSTGRES_PASSWORD=password
POSTGRES_DB=feature_requests

DATABASE_URL=postgresql://feature_user:password@postgres:5432/feature_requests
```

---

## 9. Basic validation

Do not allow the form to submit when:

- the request field is empty
- the reason field is empty

Show a simple error message.

Example:

```text
Please fill in all fields.
```

---

# Finished project should do this

```text
Open website

↓

Enter what feature you want

↓

Explain why you want it

↓

Press Submit

↓

Save it into PostgreSQL

↓

Show success message

↓

Display the request in the request list
```

---

# Do not add yet

For this practice project, do NOT add:

- authentication
- user accounts
- roles
- comments
- voting
- email notifications
- complicated admin pages

Focus on getting the basic flow working correctly.

---

# Definition of Done

The project is finished when:

- [ ] Next.js runs
- [ ] PostgreSQL runs in Docker
- [ ] The user can submit a feature request
- [ ] The user can explain why they want it
- [ ] The request is saved in PostgreSQL
- [ ] Saved requests are displayed on a page
- [ ] Empty forms cannot be submitted
- [ ] The whole project starts with Docker Compose
