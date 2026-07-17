from sqlalchemy.orm import Session
from models import Assessment
from schemas import AssessmentCreate
from schemas import AnswerIn, AnswerOut
from rules_engine import evaluate_growth_level

def get_questions(db: Session):
    return db.query(Question).order_by(Question.id).all()

def save_answer(db: Session, student_id: str, ans: AnswerIn, correct: bool, correct_ans: str):
    sa = StudentAnswer(
        student_id=student_id,
        question_id=ans.question_id,
        user_answer=ans.user_answer,
        is_correct=correct,
        used_hint=ans.used_hint,
    )
    db.add(sa)
    db.commit()
    return AnswerOut(correct=correct, correct_answer=correct_ans)

def create_assessment(db: Session, data: AssessmentCreate):
    growth = evaluate_growth_level(data.logical, data.memory, data.verbal, data.spatial)
    assessment = Assessment(**data.dict(), growth_level=growth)
    db.add(assessment)
    db.commit()
    db.refresh(assessment)
    return assessment

def get_assessments(db: Session):
    return db.query(Assessment).all()