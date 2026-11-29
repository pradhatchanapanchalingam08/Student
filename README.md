# Student ERP - Beginner Web Project

A simple multi-page student record management website built using **HTML, CSS and vanilla JavaScript**.

## Pages

- `index.html` - Dashboard with student statistics and recently added records.
- `students.html` - Add, view, edit, delete and search student records.
- `about.html` - Student profile, personal details and achievements showcase. Replace sample text with real details.

## Features

- Separate Dashboard, Students and About pages with a shared navigation bar
- Hover effects, active navigation indicator and responsive layout
- CRUD operations for student records
- Search by register number, name, email or department
- Form validation and duplicate register number/email checks
- Browser localStorage saves student records between page visits
- No framework or installation required

## Run

1. Extract the ZIP.
2. Open the folder in VS Code.
3. Open `index.html` with Live Server, or double-click it to open in a browser.
4. Use the navigation bar to move between Dashboard, Students and About.

## Push to GitHub

Create an empty GitHub repository, then run these commands in PowerShell from this folder:

```powershell
git init
git add .
git commit -m "Initial commit - Student ERP multi-page website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the remote URL with your repository URL.

## Important limitation

This is a beginner frontend demo. Student records are stored only in the current browser's localStorage. There is no backend, database, login or multi-user sync. The About page contains sample profile details; replace them with information you are allowed to publish. Do not use this demo to store real confidential student information.
