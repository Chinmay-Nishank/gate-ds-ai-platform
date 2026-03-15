from database import SessionLocal, engine, Base
import models, auth_utils
import json
import os

def seed():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    print("Seeding database...")
    # 1. Create Admin User
    admin_email = "admin@gate.com"
    if not db.query(models.User).filter(models.User.email == admin_email).first():
        admin = models.User(
            email=admin_email,
            full_name="Admin User",
            hashed_password=auth_utils.get_password_hash("admin123"),
            is_admin=True
        )
        db.add(admin)
        db.commit()

    # 2. Create Student User
    student_email = "student@gate.com"
    if not db.query(models.User).filter(models.User.email == student_email).first():
        student = models.User(
            email=student_email,
            full_name="Test Student",
            hashed_password=auth_utils.get_password_hash("student123"),
            is_admin=False
        )
        db.add(student)
        db.commit()

    # 3. Create Syllabus
    subjects = [
        {"name": "Probability & Statistics", "desc": "Random variables, distributions, sampling, hypothesis testing."},
        {"name": "Linear Algebra", "desc": "Matrices, eigenvalues, vectors, SVD."},
        {"name": "Machine Learning", "desc": "Supervised & unsupervised learning, regression, classification, clustering."},
        {"name": "Artificial Intelligence", "desc": "Search algorithms, logic, Markov Decision Processes."}
    ]
    
    for s in subjects:
        if not db.query(models.Subject).filter(models.Subject.name == s["name"]).first():
            sub = models.Subject(name=s["name"], description=s["desc"])
            db.add(sub)
            db.commit()
            db.refresh(sub)
            
            # Add topics
            t1 = models.Topic(subject_id=sub.id, name=f"Basics of {sub.name}", description="Core introductory concepts", is_important=True)
            db.add(t1)
            db.commit()

    # 4. Create Daily Test
    if not db.query(models.Test).filter(models.Test.title == "Mock Test 1: Linear Algebra & Stats").first():
        test = models.Test(
            title="Mock Test 1: Linear Algebra & Stats",
            description="5 Questions to test your basics.",
            type="daily",
            subject_filter="Mixed"
        )
        db.add(test)
        db.commit()
        db.refresh(test)

        questions = [
            models.Question(
                test_id=test.id,
                text="What is the determinant of an orthogonal matrix?",
                options=json.dumps(["0", "1 or -1", "Continuous", "Undefined"]),
                correct_answer="1 or -1",
                explanation="Orthogonal matrices have determinants of +1 or -1 because QQ^T = I."
            ),
            models.Question(
                test_id=test.id,
                text="Which logic gate is used to build a half-adder?",
                options=json.dumps(["XOR and AND", "OR and AND", "NAND and NOR", "XOR and NOT"]),
                correct_answer="XOR and AND",
                explanation="A half adder uses XOR for Sum and AND for carry."
            ),
            models.Question(
                test_id=test.id,
                text="Which of the following is a supervised learning algorithm?",
                options=json.dumps(["K-Means", "PCA", "Linear Regression", "Apriori"]),
                correct_answer="Linear Regression",
                explanation="Linear regression maps inputs to continuous outputs using labelled data."
            )
        ]
        db.add_all(questions)
        db.commit()

    # 5. Create Notification
    if not db.query(models.Notification).first():
        notif = models.Notification(
            title="GATE 2026 Registration Open",
            content="The application portal for GATE 2026 is now live. Register before the deadline."
        )
        db.add(notif)
        db.commit()

    print("Database seeded completely! Use admin@gate.com / admin123 or student@gate.com / student123")
    db.close()

if __name__ == "__main__":
    seed()
