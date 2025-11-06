from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.user import User
from app.utils.auth import verify_password, get_password_hash, create_access_token, get_current_user
from pydantic import BaseModel

router = APIRouter()

# Pydantic models for request/response validation
class UserCreate(BaseModel):
    firstName: str
    lastName: str
    email: str
    password: str

class UserOut(BaseModel):
    id: str
    name: str | None
    avatar: str | None
    email: str

    class Config:
        orm_mode = True
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str
    user: UserOut

class ResetPasswordRequest(BaseModel):
    email: str

@router.post("/signup", response_model=Token, status_code=status.HTTP_201_CREATED)
def signup(user_data: UserCreate, db: Session = Depends(get_db)):
    """Create a new user"""
    # Check if user already exists
    existing_user = db.query(User).filter(User.email == user_data.email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Create new user
    hashed_password = get_password_hash(user_data.password)
    full_name = f"{user_data.firstName} {user_data.lastName}"
    
    new_user = User(
        first_name=user_data.firstName,
        last_name=user_data.lastName,
        email=user_data.email,
        password=hashed_password,
        name=full_name
    )
    
    # Save to database
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    # Create access token
    access_token = create_access_token(data={"sub": new_user.email})
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": new_user
    }

@router.post("/signin", response_model=Token)
def signin(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    """Authenticate user and return token"""
    # Find user by email
    user = db.query(User).filter(User.email == form_data.username).first()
    
    # Check if user exists and password is correct
    if not user or not verify_password(form_data.password, user.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"}
        )
    
    # Create access token
    access_token = create_access_token(data={"sub": user.email})
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user
    }

@router.get("/me", response_model=UserOut)
def get_me(current_user: User = Depends(get_current_user)):
    """Get current user information"""
    return current_user

@router.post("/signout")
def signout(current_user: User = Depends(get_current_user)):
    """Sign out user"""
    # In a stateless JWT system, we just need to return a success message
    # The client should delete the token from localStorage
    return {
        "message": "Successfully signed out"
    }

@router.post("/reset-password")
def reset_password(request: ResetPasswordRequest, db: Session = Depends(get_db)):
    """Initiate password reset process"""
    # Check if user exists
    user = db.query(User).filter(User.email == request.email).first()
    
    if not user:
        # Return success message even if user doesn't exist for security reasons
        return {
            "message": "Password reset instructions sent to your email"
        }
    
    # TODO: Implement actual password reset email sending
    # For now, just return success message
    return {
        "message": "Password reset instructions sent to your email"
    }
