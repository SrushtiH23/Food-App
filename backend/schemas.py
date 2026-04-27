from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime, date

class HabitBase(BaseModel):
    name: str

class HabitCreate(HabitBase):
    pass

class Habit(HabitBase):
    id: int
    streak: int
    last_completed: Optional[date] = None
    user_id: int
    class Config:
        from_attributes = True

class MealBase(BaseModel):
    title: str
    calories: int
    protein: float
    carbs: float
    fat: float
    image_url: Optional[str] = None

class MealCreate(MealBase):
    pass

class Meal(MealBase):
    id: int
    time_logged: datetime
    user_id: int
    class Config:
        from_attributes = True

class UserCreate(BaseModel):
    email: str
    password: str
    name: str

class User(BaseModel):
    id: int
    email: str
    name: str
    goal_calories: int
    goal_protein: int
    meals: List[Meal] = []
    habits: List[Habit] = []
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str
