# CVWO Web Forum

A student forum being developed for the CVWO AY26/27 winter assignment.

Discussions will be organised into broad topics such as Modules,
Campus Life and Food. Each topic will contain posts, and each post
will have its own comments.

## Author

Lee Zee Han

## Project status

The React-TypeScript starter runs locally. User stories, the data
model, interface plan and annotated wireframes have been documented.

The Go API, SQLite integration, authentication and forum features
remain planned work.

## Planned features

- Browse topics, posts and comments without logging in.
- Register an account using a username and password.
- Log in and log out.
- Create posts within topics and comment on posts.
- Edit and delete my own posts and comments.
- Allow administrators to create, edit and delete topics.
- Enforce authentication, roles and ownership permissions in the backend.
- Display validation errors and confirm destructive actions.

The initial version will focus on text-based discussions.

## Planned technologies

| Area | Technology |
|---|---|
| Frontend | React and TypeScript |
| Frontend tooling | Vite |
| Backend | Go |
| Database | SQLite |
| Frontend/backend communication | RESTful APIs using JSON |

Vite provides the React-TypeScript setup and local development server.

I plan to use SQLite for the initial version to keep local database
setup straightforward while learning SQL and Go database access.
Before deployment, I will check that the hosting arrangement preserves
the database file.

## Permissions and deletion rules

- Everyone can read topics, posts and comments.
- Only logged-in users can create posts and comments.
- Direct editing and deletion of posts and comments are restricted
  to their logged-in authors.
- Only administrators can create, edit or delete topics.
- New registrations receive the student role and cannot grant
  themselves administrator privileges.
- All permissions will be checked by the backend, independently
  of which buttons the interface displays.
- Deleting a topic will also delete its posts and their comments.
- Deleting a post will also delete its comments.
- Confirmation messages will explain when associated content
  will be removed.

Passwords will be processed using an established password-hashing
library. Plain-text passwords will never be stored or logged.

## Running the frontend starter

### Prerequisites

- Node.js
- npm

### Setup

```bash
git clone https://github.com/lucashanz/cvwo-forum.git
cd cvwo-forum/frontend
npm install
npm run dev
```

Open the Local URL printed in the terminal.

These instructions currently run the frontend starter. Backend and
database setup instructions will be added as they are implemented.

## Planning documentation

- [User stories](docs/user-stories.md)
- [Data model and rules](docs/data-model.md)
- [Interface plan](docs/ui-plan.md)
- [Wireframes](docs/wireframes.png)
- [Editable wireframes](docs/wireframes.excalidraw)

## Planned database schema

The diagram below represents the initial logical model. Its type labels
are conceptual and will be aligned with the SQLite implementation.

```mermaid
erDiagram
    users {
        int id PK
        string username UK
        string password_hash
        string role
        datetime created_at
    }

    topics {
        int id PK
        string name
        string description
        datetime created_at
        datetime updated_at
    }

    posts {
        int id PK
        int topic_id FK
        int author_id FK
        string title
        string body
        datetime created_at
        datetime updated_at
    }

    comments {
        int id PK
        int post_id FK
        int author_id FK
        string body
        datetime created_at
        datetime updated_at
    }

    users ||..o{ posts : writes
    users ||..o{ comments : writes
    topics ||..o{ posts : contains
    posts ||..o{ comments : contains
```

Posts and comments reference their authors by ID rather than repeating
account information. A comment's topic can be found through its parent
post, so comments do not need a separate topic reference.

## First implementation milestone

1. Display the topic-list screen using sample data.
2. Implement `GET /api/topics` in Go.
3. Connect the endpoint to SQLite and return topic IDs, names and
   descriptions as JSON.
4. Connect React to the endpoint and display loading, empty and
   error states.

Authentication and content-writing operations will follow.

## Planned checks

- Reject protected actions from unauthenticated users.
- Use two accounts to check that one user cannot change another
  user's content, including through direct API requests.
- Reject blank submissions and handle missing records.
- Check that cascading deletion removes the intended records.
- Check the main flows in Chrome and Firefox.

These checks have not yet been completed.

## AI usage

ChatGPT has been used to explain Git and web development concepts,
discuss user stories and database/interface decisions, research
technical choices, and assist with drafting and reviewing the planning
documentation and mid-assignment write-up.

This section will be updated as the project develops.