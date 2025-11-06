from app.database import engine, Base
from app.models.user import User
from app.utils.auth import get_password_hash
from sqlalchemy.orm import Session

# Create all tables
Base.metadata.create_all(bind=engine)

# Insert mock data
with Session(engine) as session:
    # Check if mock users already exist
    existing_user = session.query(User).filter(User.email == "test@example.com").first()
    
    if not existing_user:
        # Create mock users
        mock_users = [
            {
                "first_name": "John",
                "last_name": "Doe",
                "email": "john.doe@example.com",
                "password": "password123",
                "avatar": None
            },
            {
                "first_name": "Jane",
                "last_name": "Smith",
                "email": "jane.smith@example.com",
                "password": "password456",
                "avatar": None
            },
            {
                "first_name": "Test",
                "last_name": "User",
                "email": "test@example.com",
                "password": "testpassword",
                "avatar": None
            }
        ]
        
        for user_data in mock_users:
            # Ensure password is not longer than 72 bytes
            password = user_data["password"][:72]
            hashed_password = get_password_hash(password)
            full_name = f"{user_data['first_name']} {user_data['last_name']}"
            
            user = User(
                first_name=user_data["first_name"],
                last_name=user_data["last_name"],
                email=user_data["email"],
                password=hashed_password,
                name=full_name,
                avatar=user_data["avatar"]
            )
            
            session.add(user)
        
        session.commit()
        print("Mock data inserted successfully")
    else:
        print("Mock data already exists")
