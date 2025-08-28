# API Contracts & Backend Integration Plan

## 1. API Endpoints

### Contact Form Submission
- **POST** `/api/contact/submit`
- **Body**: `{ name: string, email: string, message: string }`
- **Response**: `{ success: boolean, message: string, id?: string }`

### Get Contact Submissions (Admin)
- **GET** `/api/contact/submissions`
- **Response**: `{ success: boolean, data: ContactSubmission[] }`

### Company Statistics
- **GET** `/api/stats`
- **Response**: `{ success: boolean, data: { clients: number, projects: number, successRate: number, experience: number } }`

## 2. Database Models

### ContactSubmission
```typescript
{
  _id: ObjectId,
  name: string,
  email: string,
  message: string,
  status: 'new' | 'read' | 'replied',
  createdAt: Date,
  updatedAt: Date
}
```

### CompanyStats
```typescript
{
  _id: ObjectId,
  clients: number,
  projects: number,
  successRate: number,
  experience: number,
  updatedAt: Date
}
```

## 3. Mock Data to Replace

From `src/data/mock.js`:
- **contactSubmissions**: Replace localStorage with API calls
- **stats**: Replace hardcoded stats with database values
- **mockStorage.saveContactSubmission**: Replace with API POST call

## 4. Frontend Integration Changes

### Contact Form (`src/components/Contact.jsx`)
- Replace mock submission with actual API call
- Add proper error handling for API failures
- Keep loading states and toast notifications

### About Section (`src/components/About.jsx`)  
- Replace hardcoded stats with API-fetched data
- Add loading states for statistics

### API Service Layer
- Create `src/services/api.js` for centralized API calls
- Add error handling and retry logic
- Use environment variables for backend URL

## 5. Backend Implementation

### Required Dependencies
- Motor (MongoDB async driver) ✅ Already installed
- Pydantic models for validation ✅ Already available
- CORS middleware ✅ Already configured

### Files to Create/Modify
- `backend/models/contact.py` - Contact submission model
- `backend/models/stats.py` - Company stats model  
- `backend/routes/contact.py` - Contact endpoints
- `backend/routes/stats.py` - Stats endpoints
- `backend/server.py` - Add new routes

### Error Handling
- Input validation using Pydantic
- Database connection error handling
- Proper HTTP status codes
- User-friendly error messages

## 6. Integration Flow

1. **Backend**: Create models and API endpoints
2. **Frontend**: Create API service layer
3. **Frontend**: Replace mock calls with real API calls
4. **Testing**: Verify all functionality works end-to-end
5. **Error Handling**: Add proper error states and fallbacks