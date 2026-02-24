from pydantic import BaseModel, EmailStr, field_validator
from typing import Optional, List
from datetime import datetime, date


# ======================================================
# USER SCHEMAS
# ======================================================

class UserCreate(BaseModel):
    email: EmailStr
    username: str
    password: str
    dob: date
    profile_pic: Optional[str] = None

    @field_validator("dob")
    @classmethod
    def must_be_18_or_older(cls, dob_value: date) -> date:
        today = date.today()
        age = today.year - dob_value.year - (
            (today.month, today.day) < (dob_value.month, dob_value.day)
        )

        if age < 18:
            raise ValueError("You must be at least 18 years old to register.")

        return dob_value


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str


class UserOut(BaseModel):
    id: int
    email: EmailStr
    username: str
    dob: Optional[date]
    profile_pic: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True  # For SQLAlchemy (Pydantic v2)


# ======================================================
# PROFILE UPDATE
# ======================================================

class UserUpdate(BaseModel):
    username: Optional[str] = None
    email: Optional[EmailStr] = None
    dob: Optional[date] = None
    profile_pic: Optional[str] = None


# ======================================================
# PASSWORD CHANGE
# ======================================================

class ChangePassword(BaseModel):
    old_password: str
    new_password: str


# ======================================================
# COMMENT SCHEMAS
# ======================================================

class CommentCreate(BaseModel):
    content: str


class CommentOut(BaseModel):
    id: int
    content: str
    user_id: int
    created_at: datetime

    class Config:
        from_attributes = True


# ======================================================
# DISCUSSION SCHEMAS
# ======================================================

class DiscussionCreate(BaseModel):
    title: str
    content: str
    tag: Optional[str] = "General"


class DiscussionOut(BaseModel):
    id: int
    title: str
    content: str
    tag: Optional[str]
    user_id: int
    created_at: datetime
    comments: List[CommentOut] = []

    class Config:
        from_attributes = True