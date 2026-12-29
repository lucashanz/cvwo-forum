# Screen Plan

## Main Forum Screens

| Screen                   | What appears | Available actions |
|--------------------------|--------------|---|
| **Topic list**           | Topic names and descriptions | Everyone can open a topic. Administrators can create, edit and delete topics. |
| **Posts within a topic** | Topic heading and a list of post titles, authors and dates | Everyone can open a post. Logged-in users can create a post. |
| **Post details**         | Post title, body, author, date and comments | Logged-in users can comment. Authors can edit/delete their own posts and comments. |

## Account Screens

### Register

- Username field.
- Password field.
- Register button.
- Link to the login screen.
- Display validation errors, such as a username already being taken.

### Login

- Username field.
- Password field.
- Login button.
- Link to the registration screen.
- Display an error when the credentials are incorrect.

## Forms

| Form              | Fields             | Submit button |
|-------------------|--------------------|---------------|
| Register          | Username, password | Register |
| Login             | Username, password | Log in |
| Create/edit topic | Name, description  | Create topic / Save changes |
| Create/edit post  | Title, body        | Publish / Save changes |
| Add/edit comment  | Body               | Post comment / Save changes |

## Shared navigation

- The forum name links to the topic list.
- Logged-out visitors see Login and Register links.
- Logged-in users see their username and a Logout button.
- Administrator controls appear only for administrators.
- Post/comment editing controls appear only for their authors.
- The backend independently checks these permissions.

## Feedback

- Show a loading message while retrieving data.
- Show an explanatory message when a topic has no posts.
- Show an explanatory message when a post has no comments.
- Display errors when an action fails.
- Confirm deletion and explain when associated content
  will also be deleted.
