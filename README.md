# Web Dev Pro - Full Stack Business Website

A modern, luxury service website for Web Dev Pro built with React + Tailwind CSS frontend and Node.js + Express backend.

## 📁 Project Structure

```
web-dev-pro/
├── client/                 # React frontend (port 3000)
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable React components
│   │   ├── pages/          # Route pages (Home, Services, Portfolio, About, Contact)
│   │   ├── styles/         # Global CSS and Tailwind
│   │   ├── App.js          # Main app with React Router
│   │   └── index.js        # Entry point
│   ├── package.json
│   ├── tailwind.config.js
│   └── README.md
│
├── server/                 # Express backend (port 5000)
│   ├── models/             # MongoDB schemas (Contact, Portfolio, Admin)
│   ├── routes/             # API endpoints
│   ├── middleware/         # Auth middleware
│   ├── utils/              # Helper functions (email)
│   ├── server.js           # Main server file
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
├── package.json            # Root monorepo config
└── README.md              # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- MongoDB (local or MongoDB Atlas)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/web-dev-pro.git
cd web-dev-pro
```

2. Install all dependencies:
```bash
npm run install:all
```

3. Configure environment variables:
```bash
cp server/.env.example server/.env
# Edit server/.env with your settings (MongoDB, email, JWT secret)
```

### Running Development Servers

**Both frontend and backend together:**
```bash
npm run dev
```

**Frontend only (React on port 3000):**
```bash
npm run dev:client
```

**Backend only (Express on port 5000):**
```bash
npm run dev:server
```

## 🎨 Frontend (Client)

### Tech Stack
- **React 18.2** - UI framework
- **Tailwind CSS 3.3** - Utility-first styling with luxury design tokens
- **React Router 6** - Client-side routing
- **AOS** - Scroll animations
- **Lucide React** - Icon library

### Pages
- **Home** - Hero, services preview, process, portfolio showcase, FAQ, CTA
- **Services** - All services, pricing, delivery times
- **Portfolio** - Filterable project gallery with categories
- **About** - Mission, values, team, expertise, timeline
- **Contact** - Contact form, contact info, WhatsApp integration

### Running Frontend
```bash
cd client
npm install
npm start
```
Runs on `http://localhost:3000`

### Build Frontend
```bash
npm run build
```
Outputs to `client/build/`

## 🔑 Backend (Server)

### Tech Stack
- **Node.js + Express** - Web framework
- **MongoDB + Mongoose** - Database
- **JWT** - Authentication
- **Nodemailer** - Email service
- **Bcryptjs** - Password hashing

### API Endpoints

#### Contact Form
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contacts
- `PATCH /api/contact/:id/status` - Update status
- `DELETE /api/contact/:id` - Delete contact

#### Portfolio
- `GET /api/portfolio` - Get all published items
- `GET /api/portfolio/featured` - Featured items
- `POST/PATCH/DELETE /api/portfolio/:id` - Manage items

#### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/verify` - Verify JWT token

#### Admin Dashboard
- `GET /api/admin/stats` - Dashboard stats
- `GET /api/admin/contacts` - Manage contacts
- `GET /api/admin/portfolio` - Manage portfolio
- `GET/POST /api/admin/users` - Manage admin users

### Running Backend
```bash
cd server
npm install
npm start
```
Runs on `http://localhost:5000`

### Development with auto-reload
```bash
npm run dev
```

## 🗄️ Database Models

### Contact
- name, email, phone, service, message
- status (new, reviewed, responded, completed)
- priority (low, medium, high)
- timestamps

### Portfolio
- title, description, category
- tools, images, link, github
- featured, completedDate, status
- metrics (performance, accessibility, seo)
- timestamps

### Admin
- email, password (hashed), name
- role (admin, editor)
- active, lastLogin
- timestamps

## ⚙️ Configuration

### Environment Variables (server/.env)
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/webdevpro
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
JWT_SECRET=your-secret-key
FRONTEND_URL=http://localhost:3000
```

### MongoDB Setup

**Local:**
```
MONGODB_URI=mongodb://localhost:27017/webdevpro
```

**MongoDB Atlas (Cloud):**
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/webdevpro
```

## 🎨 Design System

### Color Palette
- **Primary Gold**: #D4AF37
- **Dark Navy**: #1A2F5F
- **Light Cream**: #F5F3F0
- **Warm Grey**: #7A7A7A

### Typography
- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)

### Features
- Responsive design (mobile-first)
- Luxury animations with AOS
- Form validation
- WhatsApp integration
- Contact form with email notifications

## 📦 Build & Deploy

### Build Both Client and Server
```bash
npm run build
```

### Deploy Frontend
- **Netlify**: Connect GitHub repo, set build command to `npm run build`
- **Vercel**: Similar setup as Netlify
- **GitHub Pages**: Use `gh-pages` package

### Deploy Backend
- **Heroku**: `git push heroku main`
- **Railway**: Connect GitHub repo
- **DigitalOcean/AWS**: Deploy Docker container

## 🔐 Security Checklist

- [ ] Change JWT_SECRET in production
- [ ] Use MongoDB Atlas (not local)
- [ ] Enable HTTPS
- [ ] Set CORS allowed origins
- [ ] Use environment variables for secrets
- [ ] Enable rate limiting
- [ ] Validate all inputs

## 📝 Development Workflow

1. Clone repository
2. Create feature branch: `git checkout -b feature/feature-name`
3. Make changes in `client/` or `server/`
4. Test locally with `npm run dev`
5. Commit: `git commit -m "feat: description"`
6. Push: `git push origin feature/feature-name`
7. Create Pull Request

## 🤝 Contributing

Contributions are welcome! Please follow the development workflow above.

## 📄 License

ISC

## 📧 Support

For questions or issues, contact:
- Email: hello@webdevpro.bd
- WhatsApp: [+88 01835 684626](https://wa.me/8801835684626)

---

**Built with ❤️ by Web Dev Pro**
