# 🚀 AI Code Migration Tool

> Transform legacy Java 8 code to modern Java 21 with AI-powered precision

## ✨ Features

- 🤖 **AI-Powered Migration** - Uses Claude Sonnet 4.5 for intelligent code transformation
- 🔄 **Modern Java Features** - Converts to lambdas, streams, switch expressions, records
- 📊 **Detailed Analysis** - Shows patterns found and improvements made
- 📜 **Migration History** - Save and review past migrations
- 🔐 **User Authentication** - Secure JWT-based auth system
- 💾 **Persistent Storage** - SQLite database for user data and history
- 📥 **Download Results** - Export migrated code instantly

## 🎯 Problem Statement

Companies waste millions on manual legacy code modernization. This tool automates Java 8 → Java 21 migration, reducing weeks of work to seconds while catching modernization opportunities humans miss.

## 🏗️ Architecture
```
┌─────────────────────────────────────────┐
│         Frontend (Next.js)              │
│  • React + TypeScript                   │
│  • Tailwind CSS                         │
│  • JWT Authentication                   │
└─────────────────┬───────────────────────┘
                  │ REST API
┌─────────────────┴───────────────────────┐
│       Backend (FastAPI)                 │
│  • Python 3.12                          │
│  • Claude API Integration               │
│  • SQLAlchemy ORM                       │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────┴───────────────────────┐
│      Database (SQLite)                  │
│  • Users & Authentication               │
│  • Migration History                    │
└─────────────────────────────────────────┘
```

## 🛠️ Tech Stack

### Backend
- **FastAPI** - High-performance Python web framework
- **Anthropic Claude API** - AI code analysis and migration
- **SQLAlchemy** - ORM for database operations
- **JWT** - Token-based authentication
- **Passlib + bcrypt** - Password hashing

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first styling
- **Axios** - HTTP client
- **react-diff-viewer** - Side-by-side code comparison

### Database
- **SQLite** - Lightweight file-based database (production: PostgreSQL)

## 🚀 Getting Started

### Prerequisites
- Python 3.10+
- Node.js 18+
- Anthropic API Key ([Get one here](https://console.anthropic.com/))

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/code-migration-tool.git
cd code-migration-tool
```

2. **Setup Backend**
```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cat > .env << 'EOL'
ANTHROPIC_API_KEY=your-api-key-here
ENVIRONMENT=development
EOL

# Run backend
python -m uvicorn app.main:app --reload
```

Backend will run on http://localhost:8000

3. **Setup Frontend**
```bash
cd ../frontend

# Install dependencies
npm install --legacy-peer-deps

# Create .env.local
cat > .env.local << 'EOL'
NEXT_PUBLIC_API_URL=http://localhost:8000
EOL

# Run frontend
npm run dev
```

Frontend will run on http://localhost:3000

4. **Open your browser**
- Navigate to http://localhost:3000
- Register a new account
- Start migrating code!

## 📸 Screenshots

### Migration Interface
![Migration](./screenshots/migrate.png)

### Code Comparison
![Diff View](./screenshots/diff.png)

### History Dashboard
![History](./screenshots/history.png)

## 📚 API Documentation

Once backend is running, visit:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## 🧪 Example Migration

**Input (Java 8):**
```java
List<String> activeUsers = new ArrayList<>();
for (User user : users) {
    if (user.isActive()) {
        activeUsers.add(user.getName());
    }
}
```

**Output (Java 21):**
```java
List<String> activeUsers = users.stream()
    .filter(User::isActive)
    .map(User::getName)
    .toList();
```

## 🔮 Future Enhancements

- [ ] Support for more language pairs (Python 2→3, JavaScript→TypeScript)
- [ ] VS Code extension
- [ ] Batch file processing
- [ ] GitHub integration for PR reviews
- [ ] Team collaboration features
- [ ] Cost estimator for large migrations

## 🙏 Acknowledgments

- [Anthropic](https://www.anthropic.com/) for Claude API
- Built as a portfolio project to demonstrate full-stack AI application development