from fastapi import APIRouter, HTTPException, Depends, status, File, UploadFile
from sqlalchemy.orm import Session
from app import models, schemas, utils, auth
from app.database import get_db
import shutil
import os
import uuid

router = APIRouter(
    prefix="/user",
    tags=["User"]
)

# ======================================
# REGISTER
# ======================================

@router.post("/register", response_model=schemas.UserOut)
def register(user: schemas.UserCreate, db: Session = Depends(get_db)):

    existing_user = db.query(models.User).filter(
        models.User.email == user.email
    ).first()

    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered."
        )

    hashed_password = utils.hash_password(user.password)

    new_user = models.User(
        email=user.email,
        username=user.username,
        password=hashed_password,
        dob=user.dob,
        profile_pic="/static/default-profile.png"
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user


# ======================================
# LOGIN
# ======================================

@router.post("/login", response_model=schemas.Token)
def login(data: schemas.UserLogin, db: Session = Depends(get_db)):

    user = db.query(models.User).filter(
        models.User.email == data.email
    ).first()

    if not user or not utils.verify_password(data.password, user.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    access_token = auth.create_access_token(data={"user_id": user.id})

    return {
        "access_token": access_token,
        "token_type": "bearer"
    }


# ======================================
# GET CURRENT USER
# ======================================

@router.get("/me", response_model=schemas.UserOut)
def get_me(current_user: models.User = Depends(auth.get_current_user)):
    return current_user


# ======================================
# UPDATE PROFILE
# ======================================

@router.put("/me", response_model=schemas.UserOut)
def update_profile(
    updated: schemas.UserUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):

    if updated.email and updated.email != current_user.email:
        existing = db.query(models.User).filter(
            models.User.email == updated.email
        ).first()

        if existing:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already in use"
            )

    if updated.username is not None:
        current_user.username = updated.username

    if updated.email is not None:
        current_user.email = updated.email

    if updated.dob is not None:
        current_user.dob = updated.dob

    db.commit()
    db.refresh(current_user)

    return current_user


# ======================================
# CHANGE PASSWORD
# ======================================

@router.put("/change-password")
def change_password(
    data: schemas.ChangePassword,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):

    if not utils.verify_password(data.old_password, current_user.password):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Incorrect current password"
        )

    if len(data.new_password) < 6:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Password must be at least 6 characters"
        )

    current_user.password = utils.hash_password(data.new_password)
    db.commit()

    return {"message": "Password updated successfully"}


# ======================================
# DELETE ACCOUNT
# ======================================

@router.delete("/me", status_code=status.HTTP_204_NO_CONTENT)
def delete_account(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):

    # delete profile image if exists
    if current_user.profile_pic and "profile_pics" in current_user.profile_pic:
        try:
            os.remove(current_user.profile_pic.lstrip("/"))
        except:
            pass

    db.delete(current_user)
    db.commit()
    return


# ======================================
# UPLOAD PHOTO (SAFE VERSION)
# ======================================

@router.post("/upload-photo")
def upload_photo(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):

    allowed_types = ["image/jpeg", "image/png", "image/jpg"]

    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Only JPG and PNG images allowed"
        )

    upload_dir = "static/profile_pics"
    os.makedirs(upload_dir, exist_ok=True)

    # delete old profile pic
    if current_user.profile_pic and "profile_pics" in current_user.profile_pic:
        try:
            os.remove(current_user.profile_pic.lstrip("/"))
        except:
            pass

    unique_filename = f"{current_user.id}_{uuid.uuid4().hex}.jpg"
    file_path = os.path.join(upload_dir, unique_filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    current_user.profile_pic = f"/static/profile_pics/{unique_filename}"
    db.commit()

    return {"profile_pic": current_user.profile_pic}