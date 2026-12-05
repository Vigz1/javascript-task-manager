
# JavaScript Task Manager

A simple, responsive task management application built with HTML, CSS, and JavaScript. It allows users to organise tasks, track completed work, and manage their daily activities.

## Features

- Add new tasks.
- Edit existing tasks.
- Mark tasks as completed.
- Delete active and completed tasks.
- View all tasks, active tasks, or completed tasks using filters.
- Toggle filters on and off.
- Track total and completed task counts.
- Automatically save tasks using browser localStorage.
- Restore saved tasks when the page is reopened.
- Responsive layout for desktop, tablet, and mobile screens.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Browser localStorage
- Git and GitHub
- Vercel

## Live Demo

Try the application here:

https://javascript-task-manager-olive.vercel.app/

## GitHub Repository

https://github.com/Vigz1/javascript-task-manager
## How to Use

1. Open the application in your browser.
2. Enter a task in the input field.
3. Click **Add Task** or press Enter.
4. Use **Edit** to rename a task.
5. Use **Complete** to mark a task as finished.
6. Use **Delete** to remove a task.
7. Use the filter buttons to view all, active, or completed tasks.

Your tasks are automatically saved in your browser and remain available after refreshing or reopening the application in the same browser.

## How It Works

Tasks are stored as an array of JavaScript objects.

Each task contains:
- `name`: The task description.
- `completed`: A Boolean value indicating whether the task is complete.

The application uses `JSON.stringify()` to convert the task array into a string before saving it with `localStorage.setItem()`.

When the application opens, `localStorage.getItem()` retrieves the saved data, and `JSON.parse()` converts it back into an array of objects.

## Project Structure

```text
javascript-task-manager/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Running the Project Locally

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` using Live Server or your preferred local web server.
4. Start managing your tasks.

## Responsive Design

The application was tested at the following viewport widths:

- Mobile: 375px
- Tablet: 768px
- Desktop: 1440px

## Learning Outcomes

This project demonstrates practical use of:

- JavaScript arrays and objects.
- Array methods such as `push()` and `filter()`.
- DOM manipulation.
- Event listeners.
- Conditional logic.
- JSON data conversion.
- Browser localStorage.
- Responsive CSS and media queries.
