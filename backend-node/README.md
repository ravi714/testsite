# DesignCraft Backend (Node.js)

A modern, scalable Node.js backend for the DesignCraft agency website built with Express.js and MongoDB.

## 🚀 Features

- **RESTful API** with Express.js
- **MongoDB** integration with Mongoose ODM
- **Input validation** using Joi
- **CORS** enabled for cross-origin requests
- **Rate limiting** for API protection
- **Error handling** with detailed logging
- **Environment configuration** with dotenv

## 📁 Project Structure

```
backend-node/
├── models/           # MongoDB models (Contact, Stats)
├── routes/           # API route handlers
├── middleware/       # Custom middleware functions
├── server.js         # Main server file
├── package.json      # Dependencies and scripts
└── .env             # Environment variables
```

## 🛠️ API Endpoints

### Contact Management
- `POST /api/contact/submit` - Submit contact form
- `GET /api/contact/submissions` - Get all submissions (Admin)
- `GET /api/contact/submissions/:id` - Get specific submission
- `PATCH /api/contact/submissions/:id/status` - Update submission status
- `DELETE /api/contact/submissions/:id` - Delete submission

### Company Statistics  
- `GET /api/stats` - Get company statistics
- `PUT /api/stats` - Update company statistics (Admin)
- `PATCH /api/stats` - Partially update statistics

### Health Check
- `GET /api/` - API health check

## 🔧 Environment Variables

```env
PORT=8001
MONGODB_URI=mongodb://localhost:27017/designcraft_db
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

## 📊 Database Models

### ContactSubmission
```javascript
{
  id: String (UUID),
  name: String (2-100 chars),
  email: String (valid email),
  message: String (10-2000 chars),
  status: String (new|read|replied),
  createdAt: Date,
  updatedAt: Date
}
```

### CompanyStats
```javascript
{
  id: "company_stats",
  clients: Number (≥0),
  projects: Number (≥0), 
  successRate: Number (0-100),
  experience: Number (≥0),
  updatedAt: Date
}
```

## 🛡️ Security Features

- **Helmet.js** for security headers
- **Rate limiting** (100 requests per 15 minutes)
- **Input validation** with Joi schemas
- **CORS** protection
- **Error sanitization** in production

## 📈 Features

- **Pagination** support for contact submissions
- **Status filtering** for submissions
- **Automatic timestamps** with Mongoose
- **Graceful shutdown** handling
- **Development/Production** environment support
- **Comprehensive error handling**

## 🚦 Running the Server

The server runs on `http://localhost:8001` and is managed by Supervisor.

**Status Check:**
```bash
curl http://localhost:8001/api/
```

**Test Contact Submission:**
```bash
curl -X POST http://localhost:8001/api/contact/submit \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com", "message": "Hello from the API!"}'
```

**Get Company Stats:**
```bash
curl http://localhost:8001/api/stats
```

## 🔄 Integration with Frontend

The frontend React application automatically detects and connects to this Node.js backend when running on `localhost:3000`. The API service layer handles:

- Automatic localhost detection
- Error handling and retries  
- Request/response logging
- Loading states and user feedback

## 📝 Logging

- Server logs: `/var/log/supervisor/nodejs_backend.out.log`
- Error logs: `/var/log/supervisor/nodejs_backend.err.log`
- Console logging for development and debugging

---

**Built with ❤️ for DesignCraft Agency**