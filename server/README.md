# Web Dev Pro - Backend Server

Node.js + Express API server for Web Dev Pro service website.

## Features

- **Contact Form Management**: Receive and manage contact submissions
- **Portfolio Management**: Admin panel to manage portfolio projects
- **Email Notifications**: Automated emails for contact confirmations
- **Admin Authentication**: JWT-based login for admin dashboard
- **MongoDB Integration**: Persistent data storage with Mongoose

## Technology Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM (Object Document Mapper)
- **JWT** - Authentication
- **Nodemailer** - Email service

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

3. Update `.env` with your configuration:
   - MongoDB URI
   - Email credentials
   - JWT secret

## Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

Server will run on `http://localhost:5000` (or PORT specified in .env)

## API Endpoints

### Contact Form
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contacts (admin)
- `GET /api/contact/:id` - Get single contact
- `PATCH /api/contact/:id/status` - Update contact status
- `DELETE /api/contact/:id` - Delete contact

### Portfolio
- `GET /api/portfolio` - Get all published portfolio items
- `GET /api/portfolio/featured` - Get featured items (homepage)
- `GET /api/portfolio/:id` - Get single portfolio item
- `POST /api/portfolio` - Create portfolio item (admin)
- `PATCH /api/portfolio/:id` - Update portfolio item (admin)
- `DELETE /api/portfolio/:id` - Delete portfolio item (admin)

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/verify` - Verify JWT token

### Admin Panel
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/contacts` - All contacts with pagination
- `GET /api/admin/contacts/:id` - Single contact details
- `PATCH /api/admin/contacts/:id` - Update contact
- `GET /api/admin/portfolio` - All portfolio items
- `GET /api/admin/users` - List admin users
- `POST /api/admin/users` - Create admin user

## Database Models

### Contact
- name (required)
- email (required)
- phone
- service
- message (required)
- status (new, reviewed, responded, completed)
- priority (low, medium, high)
- notes
- timestamps

### Portfolio
- title (required)
- description (required)
- category
- tools
- images
- link
- gitHub
- featured
- completedDate
- clientName
- testimonial
- metrics (performance, accessibility, seo)
- status (draft, published, archived)
- order
- timestamps

### Admin
- email (required, unique)
- password (required)
- name
- role (admin, editor)
- active
- lastLogin
- timestamps

## Configuration

### Environment Variables

```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/webdevpro
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
JWT_SECRET=your-secret-key
JWT_EXPIRE=7d
ADMIN_EMAIL=admin@webdevpro.bd
ADMIN_PASSWORD=change-this-password
```

### MongoDB Connection

**Local Setup:**
```
MONGODB_URI=mongodb://localhost:27017/webdevpro
```

**MongoDB Atlas (Cloud):**
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/webdevpro?retryWrites=true&w=majority
```

## Email Configuration

Using Gmail:
1. Enable 2-factor authentication
2. Generate app-specific password
3. Use app password in EMAIL_PASS

## Development

### Project Structure
```
server/
├── models/          # Database schemas
├── routes/          # API endpoints
├── middleware/      # Express middleware
├── utils/           # Helper functions
├── server.js        # Main server file
├── package.json
├── .env.example
└── .gitignore
```

### Adding New Routes

1. Create new route file in `routes/`
2. Import and mount in `server.js`
3. Use existing models or create new ones in `models/`

### Adding Middleware

Store middleware in `middleware/` and import in `server.js`

## Deployment

### Using Heroku
```bash
heroku create your-app-name
git push heroku main
```

### Using Vercel
```bash
vercel --prod
```

### Using DigitalOcean/AWS
1. Create server instance
2. Deploy with Docker or PM2
3. Configure MongoDB Atlas
4. Set environment variables

## Error Handling

The server includes:
- Input validation
- Error logging
- Graceful error responses
- 404 handlers

## Security

Best practices implemented:
- Password hashing with bcrypt
- JWT token authentication
- CORS configuration
- Input validation
- Environment variables for sensitive data

## Future Enhancements

- [ ] Rate limiting
- [ ] API key authentication
- [ ] File upload with cloud storage
- [ ] Email scheduling
- [ ] Payment processing (Stripe)
- [ ] Blog/News management
- [ ] Analytics tracking
- [ ] WebSocket real-time updates

## Support

For issues or questions, contact: hello@webdevpro.bd
