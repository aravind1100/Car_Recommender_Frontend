A simple web application that helps users find their ideal car based on preferences like budget, brand, and type.

🚀 How it Works
Frontend: The user fills out a preference form.

Backend: The frontend sends these preferences to the Node.js backend.

Filtering: The backend filters a JSON dataset to find matching cars and returns them to the UI.

🛠 Tech Stack
Frontend: React + Vite

Backend: Node.js + Express

Data: JSON-based storage

⚙️ How to Run Locally
1. Backend
   cd car_app_backend
   npm install
   npm start
2.Frontend
   cd car_app_frontend
   npm install
   # Create a .env file with: VITE_BACKEND_URL=http://localhost:5000
   npm run dev
