# 🌿 AyurDarpan
### AI-Powered Ayurvedic Wellness & Personalized Recommendation Platform

<p align="center">
  <strong>Bridging Traditional Ayurvedic Wisdom with Artificial Intelligence</strong>
</p>

---

## 📌 About the Project

**AyurDarpan** is an AI-powered Ayurvedic wellness platform built using the MERN stack and Python-based Machine Learning models. It aims to make personalized Ayurvedic lifestyle guidance more accessible by combining traditional Ayurvedic principles with modern technology.

The platform analyzes users' characteristics and lifestyle responses through an interactive Dosha assessment and provides personalized recommendations for Ayurvedic diets, recipes, yoga practices, and natural remedies.

It also integrates an Ayurvedic medicine marketplace, bringing wellness information and product discovery together in one application.

## 💡 Problem Statement

Ayurveda emphasizes individualized wellness based on a person's Prakriti (body constitution). The three primary Doshas — Vata, Pitta, and Kapha — represent different constitutional characteristics.

However, applying these principles to everyday life can be challenging due to:

- **Lack of personalization:** Generic wellness recommendations may not align with individual Ayurvedic constitutions.
- **Scattered information:** Ayurvedic recipes, remedies, and yoga practices are often available across different sources.
- **Limited digital accessibility:** Traditional Ayurvedic knowledge is not always presented through interactive and user-friendly platforms.
- **Difficulty in decision-making:** Individuals may struggle to identify suitable dietary and lifestyle practices.
- **Fragmented experience:** Users often rely on multiple platforms for wellness information and Ayurvedic product discovery.

## 🎯 Our Solution

AyurDarpan provides a unified digital platform that uses Machine Learning to support personalized Ayurvedic wellness recommendations.

The solution focuses on:

1. Assessing users' Dosha profiles through an interactive questionnaire.
2. Processing user responses using trained Machine Learning models.
3. Generating relevant recipe, yoga, and remedy recommendations.
4. Providing an integrated platform for exploring Ayurvedic wellness resources.
5. Making traditional Ayurvedic lifestyle information easier to access and understand.

## ✨ Key Features

| Feature | Description |
|---|---|
| Dosha Assessment | Interactive questionnaire for identifying predominant Dosha |
| Dosha Prediction | ML-based analysis of user characteristics and lifestyle responses |
| Recipe Recommendations | Personalized Ayurvedic recipe suggestions |
| Yoga Recommendations | KNN-based yoga recommendation system |
| Ayurvedic Remedies | Organized natural remedy information |
| Medicine Marketplace | Exploration of Ayurvedic products |
| User Authentication | Secure login and registration using JWT and bcrypt |
| Personalized Experience | Wellness content based on user profile |

## 🧠 Machine Learning Implementation

Machine Learning is integrated into AyurDarpan to transform user inputs into meaningful predictions and recommendations.

### 1. Dosha Prediction

**Objective:** Identify the predominant Dosha based on user characteristics and lifestyle responses.

**Implementation:**
- Collect responses through the Dosha questionnaire.
- Preprocess categorical and numerical features.
- Apply the required encoding.
- Pass processed features to the trained classification model.
- Generate the predicted Dosha category.

**Model artifacts:**
- `dosha_model.pkl` – Trained Dosha prediction model.
- `encoder.pkl` – Categorical feature encoding component.

### 2. Recipe Recommendation

**Objective:** Recommend Ayurvedic recipes according to the user's Dosha profile and relevant wellness information.

**Implementation:**
- Process the relevant user profile information.
- Pass the input to the trained recommendation model.
- Retrieve relevant recipe recommendations.
- Display the results through the frontend.

**Model artifact:** `recipe_model.pkl`

### 3. Yoga Recommendation

**Objective:** Suggest relevant yoga practices based on the user's Dosha profile.

**Implementation:**
- Utilize a K-Nearest Neighbors (KNN)-based recommendation approach.
- Process relevant profile features.
- Identify similar recommendation patterns.
- Return relevant yoga recommendations.

**Model artifact:** `yoga_knn_model.pkl`

### 4. Ayurvedic Remedies

Provides access to organized Ayurvedic remedy information based on relevant wellness requirements through the remedies recommendation component.

**Note:** Recommendations are intended for wellness education and are not substitutes for professional medical advice.

## 🛠️ Technology Stack

| Technology | Application |
|---|---|
| React.js | Frontend development |
| Vite | Frontend build tooling |
| Tailwind CSS | Responsive UI styling |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database management |
| Python | ML development |
| Flask | ML service and model inference APIs |
| Scikit-learn | Machine Learning algorithms |
| NumPy & Pandas | Data preprocessing |
| Pickle | Serialization of trained models |
| Axios | API communication |
| JWT | Authentication |
| bcrypt | Password hashing |
| Git & GitHub | Version control |

## 🏗️ System Architecture

AyurDarpan follows a modular architecture combining MERN stack application development with an independent Python Flask-based ML service.

```mermaid
flowchart TB
    U([User])

    subgraph FRONTEND["Presentation Layer"]
        A["React.js + Vite"]
        B["Dosha Assessment & Dashboard"]
        C["Recipes | Yoga | Remedies | Marketplace"]
        A --> B
        A --> C
    end

    subgraph BACKEND["Application Layer"]
        D["Node.js + Express.js"]
        E["Authentication & Business Logic"]
        F["REST API Endpoints"]
        D --> E
        D --> F
    end

    subgraph ML["Machine Learning Layer"]
        G["Python + Flask"]
        H["Dosha Prediction Model"]
        I["Recipe Recommendation Model"]
        J["Yoga KNN Model"]
        K["Remedies Component"]
        G --> H
        G --> I
        G --> J
        G --> K
    end

    subgraph DATABASE["Data Layer"]
        L[("MongoDB")]
    end

    U --> A
    B --> D
    C --> D
    D <--> L
    F <--> G
    G --> D
    D --> A
```

### Architecture Explanation

**1. Frontend Layer – React.js**
- Provides the user interface and interactive components.
- Collects questionnaire responses.
- Displays Dosha predictions and recommendations.
- Communicates with the backend using Axios.

**2. Backend Layer – Node.js & Express.js**
- Handles application requests and business logic.
- Manages authentication and authorization.
- Performs database operations.
- Connects the frontend with the Python ML service.

**3. Machine Learning Layer – Python & Flask**
- Receives input from the Node.js backend.
- Preprocesses input features.
- Loads trained ML models.
- Performs predictions and recommendations.
- Returns results through REST API responses.

**4. Database Layer – MongoDB**
- Stores application data and user-related records.
- Supports database operations through the backend.

## 🔄 End-to-End Data Flow

The following workflow illustrates how user responses are converted into personalized recommendations.

```mermaid
flowchart TD
    A([User]) --> B["Register / Login"]
    B --> C["Complete Dosha Questionnaire"]
    C --> D["Collect User Responses"]
    D --> E["React + Axios"]
    E --> F["Node.js / Express API"]
    F --> G["Validate and Process Input"]
    G --> H["Send Request to Flask ML Service"]
    H --> I["Feature Preprocessing & Encoding"]
    I --> J["Load Trained ML Model"]
    J --> K["Generate Dosha Prediction"]
    K --> L["Generate Relevant Recommendations"]
    L --> M["Return JSON Response"]
    M --> N["Node.js Backend"]
    N --> O["React Frontend"]
    O --> P["Personalized Wellness Dashboard"]
    P --> Q["Explore Recipes, Yoga & Remedies"]
```

### Data Flow Breakdown

| Stage | Process | Technology |
|---|---|---|
| 1 | User submits assessment responses | React.js |
| 2 | Request is sent to backend | Axios |
| 3 | Input validation and application processing | Node.js, Express.js |
| 4 | Input forwarded to ML service | REST API |
| 5 | Feature preprocessing and encoding | Python |
| 6 | Dosha prediction and recommendations | Scikit-learn |
| 7 | Results returned to backend | Flask, JSON |
| 8 | Results displayed to the user | React.js |

## 📂 Project Structure

```text
AyurDarpan/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── services/
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── ml-service/
│   ├── models/
│   │   ├── dosha_model.pkl
│   │   ├── encoder.pkl
│   │   ├── recipe_model.pkl
│   │   └── yoga_knn_model.pkl
│   ├── app.py
│   └── requirements.txt
│
└── README.md
```

*The directory structure is illustrative; update it to match the actual repository.*

## ⚙️ Installation & Setup

### Prerequisites

- Node.js and npm
- Python 3.x
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/RuchiraRS/Ayurdarpan.git
cd Ayurdarpan
```

### 2. Set Up the Frontend

```bash
cd frontend
npm install
npm run dev
```

### 3. Set Up the Backend

Open another terminal:

```bash
cd backend
npm install
npm start
```

Configure the backend environment variables in a `.env` file according to your application configuration.

### 4. Set Up the ML Service

Open another terminal:

```bash
cd ml-service
python -m venv venv
```

Activate the virtual environment:

**Windows:**
```bash
venv\Scripts\activate
```

**macOS / Linux:**
```bash
source venv/bin/activate
```

Install dependencies and start Flask:

```bash
pip install -r requirements.txt
python app.py
```

Ensure the trained model files are available in the configured model directory and that the backend points to the correct Flask service URL.

## 🚀 Future Enhancements

- Advanced personalization using additional user wellness parameters.
- Improved model performance through expanded datasets and evaluation.
- Personalized daily Ayurvedic diet and lifestyle planning.
- Integration of expert-reviewed Ayurvedic knowledge.
- User wellness history and recommendation tracking.
- Multilingual support for wider accessibility.
- Integration with qualified Ayurvedic practitioners.

## 📚 Learning Outcomes

Working on AyurDarpan provided hands-on experience in:

- Developing full-stack applications using the MERN stack.
- Integrating Python-based ML models into web applications.
- Building RESTful APIs and connecting independent services.
- Understanding feature preprocessing, classification, and recommendation systems.
- Designing modular backend architecture.
- Managing frontend, backend, database, and ML workflows.

## 🌱 Project Vision

AyurDarpan aims to make Ayurvedic wellness knowledge more accessible through intelligent technology.

By combining traditional Ayurvedic principles with Machine Learning and modern web development, the platform seeks to encourage personalized, informed, and sustainable wellness practices.

---

**Project:** AyurDarpan  
**Domain:** Healthcare Technology | Artificial Intelligence | Machine Learning  
**Architecture:** MERN Stack + Python Flask ML Service  
**Developed by:** Ruchira Sonar

