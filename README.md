# GuardBilling – Full Stack Application

A modern, full-stack Guard Billing and Booking System built with **TypeScript**, **Express.js**, **Prisma**, **React.js**, **Vite**, and **Tailwind CSS**. This platform facilitates user authentication, role-based dashboards, booking guards (bouncers), and overall admin/user management.

---

## 🚀 Features

- 🔐 User authentication (register/sign in)
- 🧑‍💼 Role management (admin, user, bouncer)
- ✅ Booking, canceling, and viewing bouncer/guard reservations
- 📊 User and bouncer dashboards
- 💾 Persistent storage with Prisma and PostgreSQL (or another SQL DB)
- ⚙️ RESTful API with backend validation
- 🖥️ Modern, responsive frontend built with React + Vite + Tailwind CSS

---

## 📁 Folder Structure

GuardBilling/
│
├── backend/ # Node.js + Express API server
│ ├── dist/
│ ├── node_modules/
│ ├── prisma/ # Prisma schema & migrations
│ ├── src/
│ │ ├── Controllers/
│ │ │ ├── middlewares/
│ │ │ └── authorizations/
│ │ ├── routes/ # Route definitions
│ │ │ ├── bouncerRoutes.ts
│ │ │ ├── bookingRoutes.ts
│ │ │ ├── userRoutes.ts
│ │ │ └── TS (index.ts)
│ │ └── index.ts # Backend entry point
│ ├── .env
│ ├── package.json
│ └── tsconfig.json
│
├── frontend/ # React + TypeScript + Vite frontend
│ ├── node_modules/
│ ├── public/
│ ├── src/
│ │ ├── pages/ # Page components (User, Admin, Bouncer dashboards)
│ │ ├── components/ # (Optional: reusable UI components)
│ │ ├── Auth.tsx, etc. # Authentication and page helpers
│ │ ├── App.tsx # Main app wrapper
│ │ └── main.tsx / index.tsx
│ ├── package.json
│ ├── tsconfig.json
│ ├── vite.config.ts
│ └── index.html
│
├── .gitignore
└── README.md



---

## ⚙️ Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React, TypeScript, Vite, Tailwind |
| Backend   | Node.js, Express, Prisma ORM      |
| Database  | PostgreSQL (or any SQL DB)        |
| Styling   | Tailwind CSS                      |
| Auth      | Custom/JWT                        |

---

## 🧑‍💻 Getting Started

### 1. Clone the Repository

git clone <your-repo-url>
cd GuardBilling


---

### 2. Backend Setup

cd backend
npm install



- **Set environment variables** in `.env` file:
  - `DATABASE_URL`: Your PostgreSQL (or supported DB) connection string
  - `JWT_SECRET`: Your JWT secret key

- **Run Prisma migrate and generate clients:**
npx prisma generate
npx prisma migrate dev --name init



- **Start the backend:**
npm run dev



---

### 3. Frontend Setup

Open a new terminal window/tab and run:

cd frontend
npm install
npm run dev


---

## 🗄️ Environment Variables

- Configure the following in your `backend/.env`:
  - `DATABASE_URL=your_postgres_connection_string`
  - `JWT_SECRET=your_jwt_secret`
- (Frontend environment variables as needed, e.g., for API URL.)

---

## 🌐 API Endpoints

| Method | Endpoint                      | Description                |
|--------|-------------------------------|----------------------------|
| POST   | `/users/register`             | Register a new user        |
| POST   | `/users/login`                | User authentication        |
| GET    | `/bouncers/available`         | Get available bouncers     |
| POST   | `/bookings`                   | Book a bouncer/guard       |
| GET    | `/bookings`                   | View bookings              |
| ...    | ...                           | ...                        |

> _See route files for full list and details._

---

## 📊 Dashboards & Roles

- **User Dashboard**: View, create, and manage bouncer bookings.
- **Admin Dashboard**: User and bouncer management, system overview.
- **Bouncer Dashboard**: Review assigned bookings and schedules.

---

## 🙋‍♂️ Author

Feel free to contribute, open issues, or suggest improvements for this project!

---

**Happy building! 🚀**
