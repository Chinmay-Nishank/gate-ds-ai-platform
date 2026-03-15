from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
from routers import auth, syllabus, tests, users, admin

# Create db tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="GATE DS & AI Platform API")

# Configure CORS
origins = [
    "http://localhost:5173", # Vite default React port
    "http://127.0.0.1:5173",
    "*" # Allow all for demo purposes, restrict in prod
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/auth", tags=["Authentication"])
app.include_router(syllabus.router, prefix="/syllabus", tags=["Syllabus"])
app.include_router(tests.router, prefix="/tests", tags=["Tests"])
app.include_router(users.router, prefix="/users", tags=["Users"])
app.include_router(admin.router, prefix="/admin", tags=["Admin"])

@app.get("/")
def read_root():
    return {"message": "Welcome to GATE DS & AI Educational Platform API"}
