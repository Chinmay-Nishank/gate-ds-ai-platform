from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List
import models, schemas, auth_utils
from database import get_db

router = APIRouter()

@router.get("/dashboard")
def get_user_dashboard(db: Session = Depends(get_db), current_user: models.User = Depends(auth_utils.get_current_user)):
    # Get all attempts
    attempts = db.query(models.TestAttempt).filter(models.TestAttempt.user_id == current_user.id).all()
    
    total_tests_attempted = len(attempts)
    average_score = 0
    if total_tests_attempted > 0:
        total_score_percentage = sum((attempt.score / attempt.total_questions) * 100 for attempt in attempts if attempt.total_questions > 0)
        average_score = total_score_percentage / total_tests_attempted

    # Get recent notifications
    notifications = db.query(models.Notification).order_by(models.Notification.date_published.desc()).limit(5).all()

    return {
        "user_name": current_user.full_name,
        "is_admin": current_user.is_admin,
        "total_tests_attempted": total_tests_attempted,
        "average_score_percentage": round(average_score, 2),
        "recent_attempts": [
            {
                "test_id": a.test_id, 
                "test_title": a.test.title,
                "score": a.score, 
                "total": a.total_questions, 
                "date": a.created_at
            } for a in attempts[-5:]
        ],
        "notifications": notifications
    }

@router.get("/notifications", response_model=List[schemas.NotificationResponse])
def get_notifications(db: Session = Depends(get_db)):
    notifications = db.query(models.Notification).order_by(models.Notification.date_published.desc()).all()
    return notifications
