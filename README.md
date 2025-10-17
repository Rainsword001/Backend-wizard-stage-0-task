# 🐱 Backend Wizards — Stage 0 Task

### Dynamic Profile Endpoint

This project is part of the **Backend Wizards Stage 0** challenge.  
It exposes a `/me` endpoint that returns my profile information along with a random cat fact fetched dynamically from the [Cat Facts API](https://catfact.ninja/fact).

---

## 🚀 API Endpoint
**GET** `/me`

### Example Response
```json
{
  "status": "success",
  "user": {
    "email": "olowoyoemmanuel12@gmail.com",
    "name": "Olowoyo Emmanuel Segun",
    "stack": "Node.js/Express"
  },
  "timestamp": "2025-10-17T10:30:25.456Z",
  "fact": "Cats can rotate their ears 180 degrees."
}


🧰 Tech Stack
    -Node.js
    -Express.js
    -Axios
    -CORS
    -Dotenv

⚙️ Setup Instructions
# Clone repo
git clone https://github.com/Rainsword001/backend-wizard-stage0.git
cd backend-wizard-stage0

# Install dependencies
npm install

# Run locally
npm run start

Visit http://localhost:3000/me


