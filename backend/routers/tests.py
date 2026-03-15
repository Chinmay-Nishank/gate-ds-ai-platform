from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import models, schemas, auth_utils
from database import get_db

router = APIRouter()

@router.get("/", response_model=List[schemas.TestResponse])
def get_tests(type: str = None, subject: str = None, db: Session = Depends(get_db)):
    query = db.query(models.Test)
    if type:
        query = query.filter(models.Test.type == type)
    if subject:
        query = query.filter(models.Test.subject_filter == subject)
    return query.all()

@router.get("/{test_id}", response_model=schemas.TestResponse)
def get_test(test_id: int, db: Session = Depends(get_db)):
    test = db.query(models.Test).filter(models.Test.id == test_id).first()
    if not test:
        raise HTTPException(status_code=404, detail="Test not found")
    return test

@router.get("/{test_id}/questions", response_model=List[schemas.QuestionResponse])
def get_test_questions(test_id: int, db: Session = Depends(get_db)):
    questions = db.query(models.Question).filter(models.Question.test_id == test_id).all()
    return questions

@router.post("/{test_id}/attempt", response_model=schemas.TestAttemptResponse)
def submit_test_attempt(
    test_id: int, 
    attempt_data: schemas.TestAttemptCreate, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(auth_utils.get_current_user)
):
    test = db.query(models.Test).filter(models.Test.id == test_id).first()
    if not test:
        raise HTTPException(status_code=404, detail="Test not found")
        
    attempt = models.TestAttempt(
        user_id=current_user.id,
        test_id=test_id,
        score=attempt_data.score,
        total_questions=attempt_data.total_questions
    )
    db.add(attempt)
    db.commit()
    db.refresh(attempt)
    return attempt
