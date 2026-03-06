# GitHub Setup Instructions

## 🚀 Push to GitHub

### Step 1: Create Repository on GitHub
1. Go to https://github.com/new
2. Repository name: `web-dev-pro`
3. Description: `Full-stack service website for Web Dev Pro - React + Express`
4. Choose **Public** or **Private**
5. Click "Create repository"

### Step 2: Connect Local Repository to GitHub

Copy-paste these commands in PowerShell:

```powershell
# Replace YOUR_USERNAME with your GitHub username
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/web-dev-pro.git
git push -u origin main
```

### Step 3: First Push
The first push will ask for GitHub authentication:
- Use your GitHub username
- Use a Personal Access Token as password (https://github.com/settings/tokens)

Or setup SSH keys for authentication:
```powershell
# Generate SSH key
ssh-keygen -t ed25519 -C "hello@webdevpro.bd"

# Then use SSH URL instead:
git remote add origin git@github.com:YOUR_USERNAME/web-dev-pro.git
```

## 📋 Project Structure in GitHub

```
web-dev-pro/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Navbar, Footer, Button, Cards, etc.
│   │   ├── pages/         # Home, Services, Portfolio, About, Contact
│   │   └── styles/        # Global CSS, Tailwind config
│   ├── public/
│   ├── package.json
│   └── README.md
│
├── server/                 # Express backend
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API endpoints
│   ├── middleware/        # Auth middleware
│   ├── utils/             # Email utils
│   ├── server.js
│   ├── .env.example       # Copy to .env for local setup
│   └── README.md
│
├── package.json           # Root monorepo config
├── README.md              # Main documentation
└── .gitignore
```

## 🔗 Useful GitHub Features

### Protecting Main Branch
1. Go to Settings → Branches
2. Add rule for `main` branch
3. Require pull request reviews

### CI/CD Setup
Create `.github/workflows/deploy.yml` for automatic deployment

### Badges
Add to README.md:
```markdown
[![Node.js](https://img.shields.io/badge/Node.js-18+-green)](https://nodejs.org)
[![React](https://img.shields.io/badge/React-18.2-blue)](https://react.dev)
[![MongoDB](https://img.shields.io/badge/MongoDB-Latest-green)](https://www.mongodb.com)
[![License](https://img.shields.io/badge/License-ISC-blue)](LICENSE)
```

## 💡 Development Workflow

### Create Feature Branch
```bash
git checkout -b feature/new-feature
```

### Make Changes
```bash
# Edit files...
git add .
git commit -m "feat: add new feature"
git push origin feature/new-feature
```

### Create Pull Request
1. Go to GitHub repo
2. Click "Pull requests" → "New pull request"
3. Select your feature branch
4. Add description and create PR
5. Wait for review and merge

## 🔐 Security Checklist

Before pushing:
- [ ] `.env` file is in `.gitignore` (NEVER commit secrets)
- [ ] `node_modules/` is in `.gitignore`
- [ ] No API keys in code
- [ ] No passwords in code
- [ ] `.env.example` has placeholder values

## 📝 Commit Message Format

Recommended format:
```
type(scope): subject

- feat: new feature
- fix: bug fix
- docs: documentation
- style: formatting
- refactor: code restructure
- test: tests
- chore: maintenance
```

Example:
```
feat(contact): add email notification for submissions
```

## 🚀 Deploy from GitHub

### Deploy Client (Frontend)
**Using Netlify:**
1. Push to GitHub
2. Connect GitHub repo to Netlify
3. Set build command: `npm run build`
4. Deploy automatically on every push

**Using Vercel:**
1. Import GitHub repo at https://vercel.com
2. Select `client` as root directory
3. Set install command: `npm install`
4. Auto-deployed on every push

### Deploy Server (Backend)
**Using Railway:**
1. Connect GitHub account to Railway
2. New project → Deploy from GitHub
3. Select this repo
4. Set Environment variables (MONGODB_URI, JWT_SECRET, etc.)
5. Auto-deployed on every push

**Using Heroku:**
```bash
heroku create web-dev-pro-api
git push heroku main
```

## 📊 Monitor Repository

- **GitHub Issues**: Track bugs and features
- **GitHub Projects**: Kanban board for sprint planning
- **GitHub Discussions**: Community Q&A
- **GitHub Actions**: Automated testing and deployment

## 🆘 Troubleshooting

### "permission denied (publickey)"
Solution: Setup SSH keys properly or use HTTPS with Personal Access Token

### "Your branch is ahead of origin/main"
Solution: 
```bash
git push origin main
```

### "Merge conflict"
Solution: Use GitHub's conflict resolution UI or merge locally

## 📞 Support
For help, check:
- GitHub Documentation: https://docs.github.com
- Git Documentation: https://git-scm.com/doc
- Contact: hello@webdevpro.bd
