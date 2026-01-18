# Employee Management System (EMS)

A simple **Employee Management System** built with:

* **Frontend:** Angular (standalone components)
* **Backend:** ASP.NET Core Web API
* **Database:** SQL Server (Entity Framework Core)

The system allows users to **add, view, edit, and delete employees**, with predefined **Department** and **Position** values.

---

## Prerequisites

* Node.js (v18+ recommended)
* Angular CLI
* .NET SDK (8.0 or compatible)
* SQL Server
* Visual Studio / VS Code

---

## Backend Setup (ASP.NET Core)

1. Navigate to the backend project folder:

   ``
   cd EmployeeManagementSystem.Server
   ```

2. Restore dependencies:

   ```
   dotnet restore
   ```

3. Update the database using Entity Framework:

   ```
   dotnet ef database update
   ```

4. Run the backend:

   ```
   dotnet run
   ```

5. Swagger will be available at:

   ```
   https://localhost:{port}/swagger
   ```

---

## Frontend Setup (Angular)

1. Navigate to the frontend project folder:

   ```
   cd EmployeeManagementSystem.client
   ```

2. Install dependencies:

   ```
   npm install
   ```

3. **Important:** Check API URL
   Open:

   ```
   src/environments/environment.ts
   ```

   Make sure the API URL matches your backend URL:

   ```
   export const environment = {
     apiUrl: 'https://localhost:xxxx/api'
   };
   ```

4. Run the Angular app:

   ```
   ng serve
   ```

5. Open browser:

   ```
   http://localhost:4200
   ```

---

## Features

* Employee CRUD (Create, Read, Update, Delete)
* Reactive Forms with validation
* Predefined Department and Position lists
* RESTful API architecture
* CORS configured for Angular frontend

---

## Notes

* Ensure backend is running before starting the frontend
* Check `environment.ts` if API calls fail
* Run `dotnet ef database update` whenever database migrations change

---