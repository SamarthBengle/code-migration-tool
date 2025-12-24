from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import router as migration_router
from app.api.auth import router as auth_router
from app.db.database import init_db

# Initialize database
init_db()

app = FastAPI(
    title="Code Migration API",
    description="AI-powered Java code migration service with authentication",
    version="2.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth_router, prefix="/api/auth", tags=["authentication"])
app.include_router(migration_router, prefix="/api", tags=["migration"])

@app.get("/")
async def root():
    return {
        "message": "Code Migration API v2.0",
        "docs": "/docs",
        "health": "/api/health"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)