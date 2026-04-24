# Full-Stack Fraud Detection Web Application

A full-stack web application designed for educational purposes to demonstrate Machine Learning-based fraud detection. 
Built with Python (FastAPI + Scikit-Learn), React (Vite), and SQLite (SQLAlchemy).

## Features
- **User Authentication:** JWT-based login and registration (with regular and Admin roles).
- **Fraud Simulation:** Users can submit simulated transactions (amount, merchant category, time, etc.) to a pre-trained Random Forest ML model.
- **Real-Time Analysis:** The ML model returns a fraud probability score and flags suspicious behavior.
- **Admin Dashboard:** Admins can view metrics, a chart comparing fraudulent vs. legitimate transactions, and a history feed of all simulations.
- **Modern UI:** Premium dark-mode interface built with React, CSS glassmorphism, and Recharts.

## Project Structure
```text
fraud_detection/
├── backend/
│   ├── app.py                # FastAPI server and endpoints
│   ├── auth.py               # JWT and password hashing logic
│   ├── database.py           # SQLAlchemy setup
│   ├── models.py             # SQLite schemas (User, TransactionRecord)
│   ├── generate_data.py      # Script to create synthetic dataset
│   ├── train_model.py        # Script to train Random Forest model
│   └── requirements.txt      # Python dependencies
└── frontend/
    ├── src/
    │   ├── api.js            # Axios client with JWT interceptor
    │   ├── App.jsx           # React Router and Auth context
    │   ├── index.css         # Premium dark mode CSS styles
    │   ├── components/       # Navbar component
    │   └── pages/            # Login, Register, Dashboard, Simulation
    ├── package.json          # Node dependencies
    └── vite.config.js        # Vite build config
```

## How to Run Locally

### 1. Backend Setup
1. Open a terminal and navigate to the `backend` directory.
2. Create a virtual environment:
   ```bash
   python -m venv venv
   # Windows
   .\venv\Scripts\Activate
   # Mac/Linux
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Generate the dataset and train the Machine Learning model:
   ```bash
   python generate_data.py
   python train_model.py
   ```
   *(This will create `fraud_model.pkl` and `merchant_encoder.pkl`)*
5. Start the FastAPI server:
   ```bash
   uvicorn app:app --reload --host 127.0.0.1 --port 8000
   ```

### 2. Frontend Setup
1. Open a new terminal and navigate to the `frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

### 3. Usage
- Open the frontend URL provided by Vite (usually `http://localhost:5173`).
- **Register** an account. You can optionally check the "Register as Admin" box.
- **Login** with your new account.
- If you registered as an Admin, you will be taken to the **Dashboard** where you can see live stats.
- Go to the **Simulate** page to test transactions. For example:
  - *Low Risk:* $15, Groceries, Distance: 2 miles, Hour: 12 PM
  - *High Risk:* $4,500, Crypto, Distance: 500 miles, Hour: 3 AM
- Admins can view all executed simulations on the Dashboard.
