# Hasu Creations

Hasu Creations is a premium e-commerce platform dedicated to handcrafted corsets and dresses, designed for the modern romantic. This project showcases a sophisticated frontend built with Next.js and a robust backend powered by Django.

## 🌟 Main Features

### Frontend
-   **Elegant User Interface**: A visually stunning design with smooth animations and a responsive layout.
-   **Product Catalog**: Browse a curated collection of corsets, dresses, and accessories with filtering options.
-   **User Accounts**: Secure registration and login functionality with profile management.
-   **Shopping Cart**: Seamless cart management for a smooth checkout experience.
-   **Dark Mode**: Fully supported dark mode for a comfortable viewing experience.

### Backend
-   **RESTful API**: A robust API built with Django REST Framework to serve data to the frontend.
-   **Secure Authentication**: JWT (JSON Web Token) authentication for secure user sessions.
-   **Order Management**: Comprehensive system to handle customer orders and statuses.
-   **Review System**: backend support for product reviews and ratings.
-   **API Documentation**: Auto-generated API documentation using `drf-spectacular`.

## 🛠️ Tools

### Frontend
-   **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **Animations**: [Framer Motion](https://www.framer.com/motion/)
-   **Icons**: [Lucide React](https://lucide.dev/)
-   **State Management**: React Context API

### Backend
-   **Framework**: [Django 5](https://www.djangoproject.com/)
-   **API Toolkit**: [Django REST Framework](https://www.django-rest-framework.org/)
-   **Authentication**: [SimpleJWT](https://django-rest-framework-simplejwt.readthedocs.io/)
-   **Database**: SQLite (Development) / PostgreSQL (Production ready)
-   **Documentation**: [drf-spectacular](https://drf-spectacular.readthedocs.io/)

## 🚀 Getting Started

Follow these instructions to set up the project locally.

### Prerequisites

-   Node.js (v18 or higher)
-   Python (v3.10 or higher)
-   npm, yarn, pnpm, or bun

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/yourusername/hasu-creations.git
    cd hasu-creations
    ```

2.  **Backend Setup**:
    ```bash
    cd backend
    python -m venv venv
    source venv/bin/activate  # On Windows: venv\Scripts\activate
    pip install -r requirements.txt
    python manage.py migrate
    python manage.py runserver
    ```
    The backend will be available at `http://localhost:8000`.

3.  **Frontend Setup**:
    Open a new terminal window.
    ```bash
    cd frontend
    npm install
    npm run dev
    ```
    The frontend will be available at `http://localhost:3000`.

## 📂 Project Structure

```
hasu-creations/
├── backend/            # Django backend
│   ├── hasu_backend/   # Project settings
│   ├── products/       # Product management app
│   ├── users/          # User management app
│   ├── orders/         # Order management app
│   └── reviews/        # Review management app
└── frontend/           # Next.js frontend
    ├── app/            # App Router pages
    ├── components/     # Reusable UI components
    ├── context/        # Global state (Auth, Cart)
    └── lib/            # Utilities and constants
```

## 📜 Scripts

### Frontend
-   `npm run dev`: Runs the development server.
-   `npm run build`: Builds the application for production.
-   `npm run start`: Starts the production server.
-   `npm run lint`: Runs the linter.

### Backend
-   `python manage.py runserver`: Starts the development server.
-   `python manage.py migrate`: Applies database migrations.
-   `python manage.py createsuperuser`: Creates an admin user.
