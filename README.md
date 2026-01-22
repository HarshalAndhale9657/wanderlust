# 🌍 Wanderlust

<div align="center">

  ![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
  ![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
  ![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
  ![Bootstrap](https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white)

  **A full-stack vacation rental marketplace inspired by Airbnb.**
</div>

---

## 📖 Overview

**Wanderlust** is a robust web application tailored for the travel and hospitality sector. It allows users to browse unique listings, view detailed property information, and engage with the community through reviews. Built with a focus on seamless user experience (UX) and clean code architecture.

### ✨ Key Features

*   **Listings Management (CRUD):** Complete lifecycle management for property listings. Users can create, read, update, and delete listings.
*   **Interactive Review System:** Users can post ratings and reviews for properties. Includes cascading deletion logic (deleting a listing removes its reviews).
*   **Data Validation:** Robust server-side validation using **Joi** to ensure data integrity and security.
*   **MVC Architecture:** Organized codebase following Model-View-Controller patterns for scalability.
*   **Responsive Design:** Styled with **Bootstrap** to ensure full responsiveness across mobile, tablet, and desktop devices.
*   **Error Handling:** Custom middleware and error wrappers to manage asynchronous errors gracefully.

---

## 🛠️ Technology Stack

| Component | Technology | Description |
| :--- | :--- | :--- |
| **Backend** | Node.js & Express.js | Server-side logic and RESTful API routing. |
| **Database** | MongoDB | NoSQL database for flexible data storage. |
| **ODM** | Mongoose | Object Data Modeling for cleaner MongoDB interactions. |
| **Templating** | EJS (Embedded JS) | Dynamic HTML rendering with `ejs-mate` for layouts. |
| **Styling** | Bootstrap 5 | Frontend framework for rapid, responsive UI development. |
| **Validation** | Joi | Schema description logic and server-side data validation. |

---

## 🚀 Getting Started

Follow these instructions to set up the project on your local machine.

### Prerequisites

Ensure you have the following installed:
*   [Node.js](https://nodejs.org/) (v14 or higher)
*   [MongoDB](https://www.mongodb.com/) (running locally or a cloud URI)

### Installation

1.  **Clone the repository**
    ```bash
    git clone <your-repo-url>
    cd MajorProject
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Database Configuration**
    The application connects to a local MongoDB instance by default (`mongodb://127.0.0.1:27017/wanderlust`). Ensure your local MongoDB server is running.

4.  **Seed the Database** (Optional but recommended)
    Initialize the database with sample data:
    ```bash
    node init/index.js
    ```
    *This script clears existing data and adds sample listings.*

5.  **Start the Application**
    ```bash
    node app.js
    ```

6.  **Access the App**
    Open your browser and navigate to:
    `http://localhost:8080/listings`

---

## 📂 Project Structure

```bash
MajorProject/
├── init/               # Database initialization scripts
│   ├── data.js         # Sample listing data
│   └── index.js        # Seeding logic
├── models/             # Mongoose schemas (Listing, Review)
├── public/             # Static assets (CSS, JS, Images)
├── routes/             # (Planned) Express route definitions
├── utils/              # Helper utilities (Error classes, Async wrappers)
├── views/              # EJS templates
│   ├── layouts/        # Boilerplate layouts
│   ├── listings/       # Listing-related views
│   └── includes/       # Partials (Footer, Navbar)
├── app.js              # Main application entry point
├── package.json        # Project metadata and dependencies
└── README.md           # Documentation
```

---

## 🔮 Future Roadmap

*   **User Authentication:** Implement secure login/signup using Passport.js.
*   **Map Integration:** Add Mapbox APIs to show property locations on an interactive map.
*   **Image Uploads:** Integrate Cloudinary or AWS S3 for direct image uploads instead of URL strings.
*   **Bookings:** Add functionality for users to reserve dates.

---

## 🤝 Contributing

Contributions are welcome! If you'd like to improve this project:
1.  Fork the repo.
2.  Create a feature branch (`git checkout -b feature/NewFeature`).
3.  Commit your changes (`git commit -m 'Add some NewFeature'`).
4.  Push to the branch (`git push origin feature/NewFeature`).
5.  Open a Pull Request.

---


