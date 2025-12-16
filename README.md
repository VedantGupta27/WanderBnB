# 🗺️ WanderBnB: Seamless Global Accommodation Booking

[![Visit WanderBnB Live Demo](https://img.shields.io/badge/VISIT%20WANDERBNB%20LIVE-DEMO-B0401A?style=for-the-badge)](https://wanderbnb-ntr9.onrender.com/listings)

---

## 🛠️ Technology Stack

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![EJS](https://img.shields.io/badge/EJS-Node.js-3C3C3C?style=flat-square&logo=nodedotjs&logoColor=white)](https://ejs.co/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Cloudinary](https://img.shields.io/badge/Cloudinary-3448C5?style=flat-square&logo=Cloudinary&logoColor=white)](https://cloudinary.com/)

---

## 🌟 Project Overview

**WanderBnB** is a modern, full-stack web application designed to connect travelers with unique and comfortable accommodations around the world. It provides a user-friendly interface for browsing, searching, and booking places to stay, as well as an easy, authenticated way for hosts to manage their properties.

The application is deployed and hosted reliably on **Render**.

### 🔗 Live Application Link
Click the logo link below to explore the properties immediately:
<a href="https://wanderbnb-ntr9.onrender.com/listings" target="_blank">
  **🏠 WanderBnB Live Application**
</a>

---

## ✨ Core Features

WanderBnB offers a robust set of functionalities, ensuring a rich experience for both guests and hosts:

### 1. **Authentication & Authorization**
* **Secure Sign-up/Login:** Robust, cookie-based authentication using Express Sessions and Passport.js for secure user sessions.
* **User Roles:** Separate experiences and permissions for guests (travelers) and hosts (property owners).

### 2. **Property Management (CRUD)**
* **Full CRUD Operations:** Hosts can effortlessly **C**reate, **R**ead, **U**pdate, and **D**elete their property listings via a dedicated dashboard.
* **Rich Media Handling:** Integrated service (e.g., Cloudinary) for efficient and high-performance property image uploads and storage.

### 3. **Search & Discovery**
* **Advanced Filtering:** Users can filter listings based on criteria such as **location, property type, and price range.**
* **Geospatial Search:** Integration with services like Mapbox to visually locate properties and search based on area.

### 4. **Booking & Reviews**
* **Seamless Booking Flow:** Guests can reserve properties with a clear, step-by-step booking and checkout process.
* **Rating System:** Guests can leave detailed ratings and reviews for properties, contributing to a community-driven reputation system.

---

## 🛠️ Technology Stack (Node.js/Express Full Stack)

This project leverages the power of the **MongoDB, Express, and Node.js (MEN)** stack, using **EJS** as the primary view engine, to deliver a fast, responsive, and scalable application.

| Component | Technology | Role & Key Libraries |
| :--- | :--- | :--- |
| **View Engine** | **EJS (Embedded JavaScript)** | Used for server-side rendering, generating dynamic HTML views from the Express server. |
| **Backend** | **Node.js & Express.js** | Provides the powerful runtime environment and robust framework for creating RESTful APIs and handling server-side logic. |
| **Database** | **MongoDB Atlas** | Cloud-hosted, flexible NoSQL database for persistent and scalable storage of users, listings, and reviews. |
| **Authentication** | **Passport.js** | Middleware used for handling user authentication (local strategy). |
| **Media Storage** | **[Update as needed: e.g., Cloudinary]** | Used for efficient storage and delivery of property images. |
| **Deployment** | **Render** | Platform used for continuous deployment, hosting, and production environment management. |

---

## 🚀 Local Installation & Setup

To run WanderBnB locally for development or testing, follow these steps:

### Prerequisites
* **Node.js** (v18.x or higher is recommended)
* **npm** or **yarn**
* **MongoDB** connection string (either local instance or Atlas URL)

### Steps

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git](https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git)
    cd YOUR_REPO_NAME
    ```

2.  **Install Dependencies:**
    ```bash
    npm install 
    ```

3.  **Set up Environment Variables:**
    Create a file named `.env` in the root of your project directory and add your secret keys and database URI.

    ```
    # Example .env content - **UPDATE THESE VALUES**
    DB_URL=mongodb+srv://<USERNAME>:<PASSWORD>@cluster0.abcde.mongodb.net/wanderbnb
    CLOUDINARY_CLOUD_NAME=your_cloud_name
    CLOUDINARY_API_KEY=your_api_key
    CLOUDINARY_API_SECRET=your_api_secret
    JWT_SECRET=supersecuresecretkey
    MAP_TOKEN=your_mapbox_access_token
    ```

4.  **Start the application:**
    ```bash
    npm start 
    # Or, if using nodemon for development:
    # npm run dev
    ```

The application should now be accessible at `http://localhost:8080` (or your configured port).

---

## 🧭 How to Use WanderBnB

### As a Guest (Traveler)
1.  Navigate to the **Live Demo** link above.
2.  Use the search bar and filters to narrow down properties in your desired location.
3.  Click on a property card to view the gallery, reviews, and host details.
4.  Use the calendar interface to check availability and proceed with booking (requires login/signup).

### As a Host (Property Owner)
1.  Sign up or log in.
2.  Navigate to the **'Host Dashboard'** or **'List Your Property'** section.
3.  Fill out the required property details, set pricing, and upload high-quality images.
4.  Submit the listing to make your property instantly available to travelers.

---

## 👤 Author & Contact

This project was built and is maintained by:

* **Vedant Gupta** - [GitHub Profile](https://github.com/VedantGupta27)

---

## 📄 License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file (if available) for details.
