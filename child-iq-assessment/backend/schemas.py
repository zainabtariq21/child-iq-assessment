from pydantic import BaseModel

class StudentCreate(BaseModel):
    student_id: str
    name: str
    age: int

class StudentResponse(StudentCreate):
    id: int
    model_config = {"from_attributes": True}

class QuestionOut(BaseModel):
    id: int
    text: str
    hint: str
    class Config:
        from_attributes = True

class AnswerIn(BaseModel):
    question_id: int
    user_answer: str
    used_hint: bool = False

class AnswerOut(BaseModel):
    correct: bool
    correct_answer: str    

class AssessmentCreate(BaseModel):
    name: str
    age: int
    logical: int
    memory: int
    suggestion: str

class AssessmentResponse(AssessmentCreate):
    id: int
    growth_level: str

    class Config:
        from_attributes = True

class AutoScoreIn(BaseModel):
    student_id: str
    name: str
    age: int
    correct: int          # number of right answers (0-10)
    total: int = 10        
