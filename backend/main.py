from fastapi import FastAPI, Depends, HTTPException, status, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from datetime import timedelta
import models, schemas, auth, database
import shutil
import os

os.makedirs("uploads", exist_ok=True)

try:
    models.Base.metadata.create_all(bind=database.engine)
except:
    pass

app = FastAPI(title="Smart Food Choice API")


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/token", response_model=schemas.Token)
def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(database.get_db)):
    user = db.query(models.User).filter(models.User.email == form_data.username).first()
    if not user or not auth.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Incorrect username or password")
    access_token = auth.create_access_token(data={"sub": user.email})
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/users/", response_model=schemas.User)
def create_user(user: schemas.UserCreate, db: Session = Depends(database.get_db)):

    if db.query(models.User).filter(models.User.email == user.email).first():
        raise HTTPException(status_code=400, detail="Email already registered")

    if len(user.password.encode()) > 72:
        raise HTTPException(status_code=400, detail="Password too long")

    hashed_password = auth.get_password_hash(user.password)

    db_user = models.User(
        email=user.email,
        hashed_password=hashed_password,
        name=user.name
    )

    db.add(db_user)
    db.commit()
    db.refresh(db_user)

    return db_user

@app.get("/users/me/", response_model=schemas.User)
def read_users_me(current_user: models.User = Depends(auth.get_current_user)):
    return current_user

@app.post("/upload-image/")
async def upload_image(file: UploadFile = File(...), current_user: models.User = Depends(auth.get_current_user)):
    file_path = f"uploads/{file.filename}"
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    # Mock AI analysis
    return {
        "url": file_path,
        "analysis": {
            "title": "Grilled Chicken Salad",
            "calories": 450,
            "protein": 40.5,
            "carbs": 12.0,
            "fat": 20.0
        }
    }

@app.post("/meals/", response_model=schemas.Meal)
def create_meal(meal: schemas.MealCreate, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    db_meal = models.Meal(**meal.model_dump(), user_id=current_user.id)
    db.add(db_meal)
    db.commit()
    db.refresh(db_meal)
    return db_meal

@app.get("/meals/", response_model=list[schemas.Meal])
def get_meals(db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    return db.query(models.Meal).filter(models.Meal.user_id == current_user.id).all()

@app.get("/recommendations/")
def get_recommendations(current_user: models.User = Depends(auth.get_current_user)):
    return [
        {"title": "Salmon Avocado Bowl", "reason": "High in Omega-3s to reduce stress.", "calories": 600, "protein": 35},
        {"title": "Protein Oat Smoothie", "reason": "Quick post-workout recovery.", "calories": 350, "protein": 30}
    ]
