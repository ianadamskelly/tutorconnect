# 🎓 TutorConnect

[![Laravel](https://img.shields.io/badge/Laravel-12.x-FF2D20?style=for-the-badge&logo=laravel)](https://laravel.com)
[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com)

**TutorConnect** is a modern, full-stack marketplace designed to bridge the gap between passionate educators and students in need of personalized support. Built with a focus on ease of use, security, and academic excellence, it empowers teachers to manage their offerings and helps parents find the perfect educational match for their children.

---

## ✨ Features

- 👤 **Dual User Roles**: Specialized dashboards for both Tutors (Teachers) and Parents (Students).
- 🛠️ **Teacher Dashboard**: Create, manage, and track tutoring offers with ease.
- 🛒 **Parent Marketplace**: Advanced filtering and browsing to find specialized tuition.
- 🤖 **AI-Powered Support**: Integrated AI tools for generating professional tutoring descriptions.
- 📱 **Responsive Design**: Fully optimized for mobile, tablet, and desktop viewing.
- 🎨 **Modern Interface**: Sleek UI built with Tailwind CSS and Framer Motion for smooth interactions.

---

## 🚀 Tech Stack

- **Backend**: [Laravel 12](https://laravel.com) (PHP 8.2+)
- **Frontend**: [React 18](https://reactjs.org) with [Inertia.js](https://inertiajs.com)
- **Styling**: [Tailwind CSS](https://tailwindcss.com)
- **Icons**: [Lucide React](https://lucide.dev)
- **Animations**: [Motion](https://motion.dev) (formerly Framer Motion)
- **Database**: SQLite (default) / MySQL

---

## 🛠️ Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/tutorconnect.git
   cd tutorconnect
   ```

2. **Install PHP dependencies**:
   ```bash
   composer install
   ```

3. **Install JS dependencies**:
   ```bash
   npm install
   ```

4. **Environment Setup**:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

5. **Database Setup**:
   ```bash
   touch database/database.sqlite
   php artisan migrate --seed
   ```

6. **Run the application**:
   ```bash
   # Terminal 1: Vite dev server
   npm run dev

   # Terminal 2: Laravel local server
   php artisan serve
   ```

---

## 📂 Project Structure

- `app/Http/Controllers`: Backend logic and API endpoints.
- `resources/js/Pages`: React components for each page.
- `resources/js/Components`: Reusable UI elements (Navbar, Footer, etc.).
- `routes/web.php`: Application routing.
- `database/migrations`: Database schema definitions.

---

## 🤝 Credits

Developed by **Ian Adams**, Founder of [Kuza Kizazi](https://kuzakizazi.com).

---

## 📄 License

The Laravel framework is open-source software licensed under the [MIT license](https://opensource.org/licenses/MIT).
