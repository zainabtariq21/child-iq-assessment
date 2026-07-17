from fastapi import FastAPI, Depends, Query, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from db import SessionLocal, engine, Base
from models import Student, Question, StudentAnswer, Assessment
from schemas import (
    AssessmentCreate, AssessmentResponse,
    StudentCreate, StudentResponse,
    QuestionOut, AnswerIn, AnswerOut, AutoScoreIn
)
from crud import create_assessment, get_assessments
from rules_engine import evaluate_growth_level


# ------------------------------------------------------------------
#  ANSWER NORMALISER (digits ↔ words, any list order, no articles)
# ------------------------------------------------------------------
NUM_WORD = {
    '1': 'one', '2': 'two', '3': 'three', '4': 'four', '5': 'five',
    '6': 'six', '7': 'seven', '8': 'eight', '9': 'nine', '10': 'ten'
}

def normalise(ans: str) -> str:
    """
    2  → two
    An Apple → apple
    Green, Red, Yellow → green,red,yellow  (sorted)
    10, 9, 8 → 10,9,8  (countdown kept ordered)
    """
    ans = ans.strip().lower()

    # 1. digit → word
    if ans in NUM_WORD:
        return NUM_WORD[ans]

    # 2. comma lists → sort alphabetically (except countdown)
    if ',' in ans:
        parts = [p.strip() for p in ans.split(',')]
        if parts == ['10', '9', '8', '7', '6', '5', '4', '3', '2', '1']:
            return '10,9,8,7,6,5,4,3,2,1'
        # traffic lights / colours → alphabetical
        return ','.join(sorted(parts))

    # 3. remove articles  (an apple → apple)
    for art in ('a ', 'an ', 'the '):
        if ans.startswith(art):
            ans = ans[len(art):]
            break

    return ans

# ------------------------------------------------------------------
#  FASTAPI SET-UP
# ------------------------------------------------------------------
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Child-IQ Assessment API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ------------------------------------------------------------------
#  SEED 10 QUESTIONS (runs once)
# ------------------------------------------------------------------
@app.on_event("startup")
def seed_questions():
    with SessionLocal() as db:
        if db.query(Question).first():
            return
        questions = [
            {"text":"If you have three oranges and you eat one, how many oranges are left?","answer":"Two","hint":"Count backwards from three."},
            {"text":"What comes after night?","answer":"Morning","hint":"When the sun rises."},
            {"text":"Which month comes after December?","answer":"January","hint":"It’s the very first month of the new year."},
            {"text":"Which are the three lights in a traffic signal?","answer":"Red, Yellow, Green","hint":"Stop, get ready, go."},
            {"text":"What is the opposite of small?","answer":"Big","hint":"Something very large."},
            {"text":"Which is a fruit: a carrot or an apple?","answer":"Apple","hint":"It grows on a tree and is sweet."},
            {"text":"If you have two black balls and one white ball, how many balls are there in total?","answer":"Three","hint":"Add 2 + 1."},
            {"text":"What shape has four sides that are all equal in length?","answer":"Square","hint":"All its sides are the same size."},
            {"text":"What comes after Monday?","answer":"Tuesday","hint":"The second day of the school week."},
            {"text":"Count backwards from 10 to 1.","answer":"10, 9, 8, 7, 6, 5, 4, 3, 2, 1","hint":"Start from ten and go down one by one."},
        ]
        for q in questions:
            db.add(Question(**q))
        db.commit()

# ==================================================================
#  EXISTING END-POINTS
# ==================================================================
@app.post("/student/", response_model=StudentResponse)
def create_student(data: StudentCreate, db: Session = Depends(get_db)):
    db_student = db.query(Student).filter(Student.student_id == data.student_id).first()
    if db_student:
        db_student.name = data.name
        db_student.age = data.age
    else:
        db_student = Student(**data.dict())
        db.add(db_student)
    db.commit()
    db.refresh(db_student)
    return db_student

@app.post("/assess/", response_model=AssessmentResponse)
def assess_child(data: AssessmentCreate, db: Session = Depends(get_db)):
    return create_assessment(db, data)

@app.get("/assess/", response_model=list[AssessmentResponse])
def list_assessments(db: Session = Depends(get_db)):
    return get_assessments(db)

@app.get("/")
def root():
    return {"message": "Child-IQ API"}

# ==================================================================
#  NEW QUIZ END-POINTS (with SMART MARKING)
# ==================================================================
@app.get("/questions/", response_model=list[QuestionOut])
def list_questions(db: Session = Depends(get_db)):
    return db.query(Question).order_by(Question.id).all()

@app.post("/answer/", response_model=AnswerOut)
def submit_answer(
    ans: AnswerIn,
    student_id: str = Query(..., description="Logged-in student"),
    db: Session = Depends(get_db)
):
    q = db.query(Question).filter(Question.id == ans.question_id).first()
    if not q:
        raise HTTPException(404, "Question not found")
    # ---- SMART MARKING ----
    correct = normalise(q.answer) == normalise(ans.user_answer)
    # -----------------------
    sa = StudentAnswer(
        student_id=student_id,
        question_id=ans.question_id,
        user_answer=ans.user_answer,
        is_correct=correct,
        used_hint=ans.used_hint
    )
    db.add(sa)
    db.commit()
    return AnswerOut(correct=correct, correct_answer=q.answer)

# ==================================================================
#  AUTO-SCORE  (quiz → IQ-like mark + save in assessments)
# ==================================================================
@app.post("/auto-score/", response_model=AssessmentResponse)
def auto_score(data: AutoScoreIn, db: Session = Depends(get_db)):
    """
    Convert quiz result → IQ-like mark + save in assessments
    """
    total_score = data.correct  # or sum other skills if you have multiple
    growth_level = evaluate_growth_level(total_score)

    # Map suggestions by growth level
    SUGGESTIONS_MAP = {
        "Needs Support": "Focus on basics and practice regularly.",
        "Moderate Growth": "Fantastic job! Try projects, beginner coding, or research fun topics. Help others learn too—teaching makes your brain even stronger.",
        "High Growth": "Outstanding! Explore advanced challenges, creative projects, and leadership activities. Remember to balance learning with play great minds need joy too!"
    }
    suggestion = SUGGESTIONS_MAP[growth_level]

    assessment = Assessment(
        name=data.name,
        age=data.age,
        logical=data.correct,   # raw score
        memory=data.correct,
        growth_level=growth_level,  # now a single string
        suggestion=suggestion
    )
    db.add(assessment)
    db.commit()
    db.refresh(assessment)
    return assessment
