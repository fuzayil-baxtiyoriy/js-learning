import asyncio

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="Students API")

# Keyinchalik React (brauzer) uchun kerak bo'ladi. Node uchun shart emas.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class StudentCreate(BaseModel):
    name: str = Field(min_length=1)
    score: int = Field(ge=0, le=100)


class Student(StudentCreate):
    id: int


students: list[Student] = [
    Student(id=1, name="Ali", score=80),
    Student(id=2, name="Vali", score=75),
    Student(id=3, name="Hasan", score=40),
    Student(id=4, name="Husan", score=76),
]
next_id = 5


@app.get("/students", response_model=list[Student])
async def list_students():
    return students


@app.get("/students/{student_id}", response_model=Student)
async def get_student(student_id: int, delay: float = 0):
    # Bonus vazifa uchun: /students/1?delay=1 → 1 soniya kutadi
    if delay:
        await asyncio.sleep(delay)
    for s in students:
        if s.id == student_id:
            return s
    raise HTTPException(status_code=404, detail="Student not found")


@app.post("/students", response_model=Student, status_code=201)
async def create_student(data: StudentCreate):
    global next_id
    student = Student(id=next_id, **data.model_dump())
    students.append(student)
    next_id += 1
    return student