from pydantic import BaseModel, EmailStr
from typing import List, Optional, Any
from datetime import datetime

class UserBase(BaseModel):
    email: EmailStr
    full_name: str

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    is_admin: bool
    created_at: datetime

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

class TopicBase(BaseModel):
    name: str
    description: str
    is_important: bool = False
    resources_url: Optional[str] = None

class TopicResponse(TopicBase):
    id: int
    subject_id: int

    class Config:
        from_attributes = True

class SubjectBase(BaseModel):
    name: str
    description: str

class SubjectResponse(SubjectBase):
    id: int
    topics: List[TopicResponse] = []

    class Config:
        from_attributes = True

class QuestionBase(BaseModel):
    text: str
    options: str # JSON string 
    correct_answer: str
    explanation: str

class QuestionResponse(QuestionBase):
    id: int
    test_id: int

    class Config:
        from_attributes = True

class TestBase(BaseModel):
    title: str
    description: Optional[str] = None
    type: str # 'daily' or 'pyq'
    subject_filter: Optional[str] = None

class TestResponse(TestBase):
    id: int
    date_published: datetime
    questions: List[QuestionResponse] = []

    class Config:
        from_attributes = True

class TestAttemptCreate(BaseModel):
    test_id: int
    score: int
    total_questions: int

class TestAttemptResponse(TestAttemptCreate):
    id: int
    user_id: int
    created_at: datetime
    test: TestResponse

    class Config:
        from_attributes = True

class NotificationBase(BaseModel):
    title: str
    content: str

class NotificationResponse(NotificationBase):
    id: int
    date_published: datetime

    class Config:
        from_attributes = True
