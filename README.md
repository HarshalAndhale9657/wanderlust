# 🌍 Wanderlust

<div align="center">

  ![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
  ![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
  ![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
  ![Bootstrap](https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white)

  **A full-stack AirBnB-inspired vacation rental marketplace.**
  
  Allows users to browse unique listings, view detailed property information, and share their experiences through reviews.

</div>

---

## 📖 Overview

**Wanderlust** is a robust web application tailored for the travel and hospitality sector. Built with the **MEN stack** (MongoDB, Express.js, Node.js) and using **EJS** for server-side rendering, it offers a seamless experience for managing property listings and reviews.

## ✨ Key Features

*   **🏡 Listings Management:** Create, Read, Update, and Delete (CRUD) property listings with ease.
*   **🌟 Review System:** Users can add reviews and ratings to properties. Reviews are deleted automatically when a listing is removed.
*   **🛡️ Data Validation:** Secure server-side validation using **Joi** to ensure data integrity.
*   **📐 MVC Architecture:** Structured using the Model-View-Controller pattern for maintainability and scalability.
*   **🎨 Responsive Design:** Fully responsive UI built with **Bootstrap 5**, ensuring compatibility across devices.
*   **⚠️ Error Handling:** Comprehensive error handling with custom middleware and ExpressError wrappers.

---

## 🛠️ Technology Stack

| Category | Technology | Description |
| :--- | :--- | :--- |
| **Backend** | [Node.js](https://nodejs.org/) | JavaScript runtime environment. |
| **Framework** | [Express.js](https://expressjs.com/) | Web framework for Node.js. |
| **Database** | [MongoDB](https://www.mongodb.com/) | NoSQL database for storing listings and reviews. |
| **ODM** | [Mongoose](https://mongoosejs.com/) | MongoDB object modeling for Node.js. |
| **Templating** | [EJS](https://ejs.co/) | Embedded JavaScript templating for dynamic HTML. |
| **Styling** | [Bootstrap 5](https://getbootstrap.com/) | CSS framework for responsive design. |

---

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

*   **Node.js** (v14 or higher)
*   **MongoDB** (Local instance or Atlas URI)

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/wanderlust.git
    cd wanderlust
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Database Setup**
    *   Ensure MongoDB is running locally on `mongodb://127.0.0.1:27017/wanderlust`.
    *   (Optional) Seed the database with sample data:
        ```bash
        node init/index.js
        ```
        > **Note:** This will clear existing data and insert sample listings.

4.  **Start the Server**
    ```bash
    node app.js
    ```

5.  **Visit the App**
    Open your browser and navigate to:
    `http://localhost:8080/listings`

---

## 📂 Project Structure

```text
Wanderlust/
├── init/               # Database seeding scripts
├── models/             # Mongoose schemas (Listing, Review)
├── public/             # Static assets (CSS, Images)
├── routes/             # Express routes (listings, reviews)
├── utils/              # Utilities (ExpressError, wrapAsync)
├── views/              # EJS templates and layouts
├── app.js              # Main application entry point
├── package.json        # Project metadata and dependencies
└── .gitignore          # Git ignored files
```

---

## 🔮 Roadmap

*   [ ] **User Authentication:** Sign up/Login functionality using Passport.js.
*   [ ] **Map Integration:** diverse location usage.
*   [ ] **Image Upload:** Upload images directly to cloud storage (Cloudinary/AWS).

---

## 🤝 Contributing

Contributions are welcome!
1.  Fork the project.
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.

---

<div align="center">
  <sub>Built with ❤️ by [Your Name]</sub>
</div>
