from sqlalchemy import Column, Integer, String, Boolean
from db import Base

class Student(Base):
    __tablename__ = "students"
    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(String, unique=True, index=True)
    name = Column(String)
    age = Column(Integer)

class Question(Base):
    __tablename__ = "questions"
    id      = Column(Integer, primary_key=True, index=True)
    text    = Column(String)
    answer  = Column(String)
    hint    = Column(String)

class StudentAnswer(Base):
    __tablename__ = "student_answers"
    id          = Column(Integer, primary_key=True, index=True)
    student_id  = Column(String, index=True)          # from login
    question_id = Column(Integer, index=True)
    user_answer = Column(String)
    is_correct  = Column(Boolean)
    used_hint   = Column(Boolean, default=False)    

class Assessment(Base):
    __tablename__ = "assessments"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    age = Column(Integer)
    logical = Column(Integer)
    memory = Column(Integer)
    growth_level = Column(String)
    suggestion = Column(String)

