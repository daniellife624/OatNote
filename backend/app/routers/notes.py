from datetime import datetime, timezone
from uuid import uuid4

from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel, Field

router = APIRouter(prefix="/notes", tags=["notes"])


class NoteCreate(BaseModel):
    content: str = Field(min_length=1, max_length=500)


class Note(BaseModel):
    id: str
    content: str
    created_at: datetime


# 沒有資料庫：資料存在記憶體，服務重啟就會清空
_notes: dict[str, Note] = {}


@router.get("", response_model=list[Note])
def list_notes() -> list[Note]:
    return sorted(_notes.values(), key=lambda n: n.created_at, reverse=True)


@router.post("", response_model=Note, status_code=status.HTTP_201_CREATED)
def create_note(payload: NoteCreate) -> Note:
    note = Note(id=uuid4().hex, content=payload.content, created_at=datetime.now(timezone.utc))
    _notes[note.id] = note
    return note


@router.delete("/{note_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_note(note_id: str) -> None:
    if _notes.pop(note_id, None) is None:
        raise HTTPException(status_code=404, detail="Note not found")
