from sqlalchemy import Boolean, Column, ForeignKey, Integer, String, Text, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    full_name = Column(String)
    hashed_password = Column(String)
    is_admin = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    attempts = relationship("TestAttempt", back_populates="user")

class Subject(Base):
    __tablename__ = "subjects"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)
    description = Column(Text)
    
    topics = relationship("Topic", back_populates="subject")

class Topic(Base):
    __tablename__ = "topics"
    
    id = Column(Integer, primary_key=True, index=True)
    subject_id = Column(Integer, ForeignKey("subjects.id"))
    name = Column(String)
    description = Column(Text)
    is_important = Column(Boolean, default=False)
    resources_url = Column(String, nullable=True) # Could be a CSV or JSON string in real app, keeping simple for now

    subject = relationship("Subject", back_populates="topics")

class Test(Base):
    __tablename__ = "tests"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    description = Column(Text, nullable=True)
    type = Column(String) # 'daily', 'pyq'
    subject_filter = Column(String, nullable=True) # E.g., "Linear Algebra" or "Full Syllabus"
    date_published = Column(DateTime, default=datetime.utcnow)
    
    questions = relationship("Question", back_populates="test")
    attempts = relationship("TestAttempt", back_populates="test")

class Question(Base):
    __tablename__ = "questions"

    id = Column(Integer, primary_key=True, index=True)
    test_id = Column(Integer, ForeignKey("tests.id"))
    text = Column(Text)
    options = Column(Text) # JSON string of options, e.g. ["A","B","C","D"]
    correct_answer = Column(String) # The exact text of the correct option or its index
    explanation = Column(Text)

    test = relationship("Test", back_populates="questions")

class TestAttempt(Base):
    __tablename__ = "test_attempts"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    test_id = Column(Integer, ForeignKey("tests.id"))
    score = Column(Integer)
    total_questions = Column(Integer)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="attempts")
    test = relationship("Test", back_populates="attempts")

class Notification(Base):
    __tablename__ = "notifications"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    content = Column(Text)
    date_published = Column(DateTime, default=datetime.utcnow)
