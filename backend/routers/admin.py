from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import models, schemas, auth_utils
from database import get_db

router = APIRouter()

# Dependency override
def verify_admin(current_user: models.User = Depends(auth_utils.get_current_admin_user)):
    return current_user

@router.post("/subjects", response_model=schemas.SubjectResponse)
def create_subject(subject: schemas.SubjectBase, db: Session = Depends(get_db), admin: models.User = Depends(verify_admin)):
    new_sub = models.Subject(name=subject.name, description=subject.description)
    db.add(new_sub)
    db.commit()
    db.refresh(new_sub)
    return new_sub

@router.post("/subjects/{subject_id}/topics", response_model=schemas.TopicResponse)
def create_topic(subject_id: int, topic: schemas.TopicBase, db: Session = Depends(get_db), admin: models.User = Depends(verify_admin)):
    new_top = models.Topic(
        subject_id=subject_id,
        name=topic.name,
        description=topic.description,
        is_important=topic.is_important,
        resources_url=topic.resources_url
    )
    db.add(new_top)
    db.commit()
    db.refresh(new_top)
    return new_top

@router.post("/tests", response_model=schemas.TestResponse)
def create_test(test: schemas.TestBase, db: Session = Depends(get_db), admin: models.User = Depends(verify_admin)):
    new_test = models.Test(
        title=test.title,
        description=test.description,
        type=test.type,
        subject_filter=test.subject_filter
    )
    db.add(new_test)
    db.commit()
    db.refresh(new_test)
    return new_test

@router.post("/tests/{test_id}/questions", response_model=schemas.QuestionResponse)
def add_question(test_id: int, question: schemas.QuestionBase, db: Session = Depends(get_db), admin: models.User = Depends(verify_admin)):
    new_q = models.Question(
        test_id=test_id,
        text=question.text,
        options=question.options,
        correct_answer=question.correct_answer,
        explanation=question.explanation
    )
    db.add(new_q)
    db.commit()
    db.refresh(new_q)
    return new_q

@router.post("/notifications", response_model=schemas.NotificationResponse)
def create_notification(notification: schemas.NotificationBase, db: Session = Depends(get_db), admin: models.User = Depends(verify_admin)):
    new_notif = models.Notification(title=notification.title, content=notification.content)
    db.add(new_notif)
    db.commit()
    db.refresh(new_notif)
    return new_notif
