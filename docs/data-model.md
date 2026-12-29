# Data Model

## Tables

### Users
| Column          | Type      | Purpose |
|-----------------|-----------|---------|
| `id`            | Integer   | Primary key |
| `username`      | Text      | Unique login name |
| `password_hash` | Text      | Securely hashed password |
| `role`          | Text      | `student` or `admin`; defaults to `student` |
| `created_at`    | Timestamp | When the account was created |

### Topics
| Column       | Type      | Purpose |
|--------------|-----------|---------|
| `id`         | Integer   | Primary key |
| `name`       | Text      | Category name, such as “Campus Life” |
| `description`| Text      | What belongs in this category |
| `created_at` | Timestamp | When the topic was created |
| `updated_at` | Timestamp | When it was last edited |

### Posts
| Column         | Type      | Purpose |
|----------------|-----------|---------|
| `id`           | Integer   | Primary key |
| `topic_id`     | Integer   | Foreign key; references the topic containing this post |
| `author_id`    | Integer   | Foreign key; references the user who wrote it |
| `title`        | Text      | Post heading |
| `body`         | Text      | Post content |
| `created_at`   | Timestamp | When it was posted |
| `updated_at`   | Timestamp | When it was last edited |

### Comments
| Column        | Type      | Purpose |
|---------------|-----------|---------|
| `id`          | Integer   | Primary key |
| `post_id`     | Integer   | Foreign key; references the post being discussed |
| `author_id`   | Integer   | Foreign key; references the user who wrote it |
| `body`        | Text      | Comment content |
| `created_at`  | Timestamp | When it was posted |
| `updated_at`  | Timestamp | When it was last edited |

## Relationships
| Relationship             | Meaning |
|--------------------------|---------|
| One user → many posts    | A user can write several posts; each post has one author |
| One user → many comments | A user can write several comments; each comment has one author |
| One topic → many posts   | A topic can contain several posts; each post belongs to one topic |
| One post → many comments | A post can have several comments; each comment belongs to one post |

## Rules

### Accounts

- Each user has a unique username.
- Passwords are stored as secure hashes, never as plain text.
- Each user has a role: student or admin.
- Newly registered accounts receive the student role.
- Users cannot grant themselves administrator privileges.

### Permissions

- Everyone can browse topics, posts, and comments.
- Only logged-in users can create posts and comments.
- Only the logged-in author can directly edit or delete
  their own post or comment.
- Only administrators can create, edit, or delete topics.
- The backend enforces all permissions.
- When creating a post or comment, the backend identifies
  its author from the logged-in account.

### Relationships (Explicit)

- Each post belongs to exactly one existing topic.
- Each post has exactly one existing user as its author.
- Each comment belongs to exactly one existing post.
- Each comment has exactly one existing user as its author.
- A user can author multiple posts and comments.
- A topic can contain zero or more posts.
- A post can contain zero or more comments.

### Deletion

- Administrators can delete topics even when they contain posts.
- Deleting a topic permanently deletes all posts within it
  and all comments on those posts.
- Deleting a post permanently deletes all its comments.
- Before deleting a topic or post, the interface asks for
  confirmation and explains that associated content will
  also be deleted.
- Before deleting a comment, the interface asks for confirmation.

### Validation

- Usernames and passwords cannot be empty.
- Topic names cannot be empty.
- Post titles and bodies cannot be empty.
- Comment bodies cannot be empty.
- Required text fields containing only whitespace are rejected.

## Database diagram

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