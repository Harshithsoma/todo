# Shared Todo App

A simple shared todo website using HTML, CSS, JavaScript, GitHub Pages, and Firebase Firestore.

## Features

- Add new todos
- Move todos between To Do, In Progress, and Done
- Delete todos
- Shared database using Firebase Firestore
- Deployable on GitHub Pages

## Setup

1. Create a Firebase project.
2. Create a Firestore Database.
3. Copy your Firebase web app config.
4. Paste it inside `script.js`.
5. Upload all files to GitHub.
6. Enable GitHub Pages.

## Firestore Rules for Testing

Use these rules only for learning/testing:

```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /todos/{todoId} {
      allow read, write: if true;
    }
  }
}
```

Warning: These rules allow anyone with your website link to read, add, update, and delete todos.
