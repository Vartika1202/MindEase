from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session, joinedload
from app import models, schemas
from app.database import get_db
from app.auth import get_current_user

router = APIRouter(prefix="/forum", tags=["forum"])


# ==============================
# CREATE DISCUSSION
# ==============================
@router.post("/discussions", response_model=schemas.DiscussionOut)
def create_discussion(
    discussion: schemas.DiscussionCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    new_discussion = models.Discussion(
        **discussion.dict(),
        user_id=current_user.id
    )
    db.add(new_discussion)
    db.commit()
    db.refresh(new_discussion)
    return new_discussion


# ==============================
# GET ALL DISCUSSIONS
# ==============================
@router.get("/discussions", response_model=List[schemas.DiscussionOut])
def get_discussions(
    tag: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    query = db.query(models.Discussion).options(
        joinedload(models.Discussion.user)
    ).order_by(models.Discussion.created_at.desc())

    if tag:
        query = query.filter(models.Discussion.tag == tag)

    return query.all()


# ==============================
# GET SINGLE DISCUSSION
# ==============================
@router.get("/discussions/{discussion_id}", response_model=schemas.DiscussionOut)
def get_single_discussion(
    discussion_id: int,
    db: Session = Depends(get_db)
):
    discussion = (
        db.query(models.Discussion)
        .options(joinedload(models.Discussion.user))
        .filter(models.Discussion.id == discussion_id)
        .first()
    )

    if not discussion:
        raise HTTPException(status_code=404, detail="Discussion not found")

    return discussion


# ==============================
# DELETE DISCUSSION
# ==============================
@router.delete("/discussions/{discussion_id}", status_code=204)
def delete_discussion(
    discussion_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    discussion = db.query(models.Discussion).filter(
        models.Discussion.id == discussion_id
    ).first()

    if not discussion:
        raise HTTPException(status_code=404)

    if discussion.user_id != current_user.id:
        raise HTTPException(status_code=403)

    db.delete(discussion)
    db.commit()


# ==============================
# ADD COMMENT
# ==============================
@router.post("/discussions/{discussion_id}/comments", response_model=schemas.CommentOut)
def add_comment(
    discussion_id: int,
    comment: schemas.CommentCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    new_comment = models.Comment(
        content=comment.content,
        discussion_id=discussion_id,
        user_id=current_user.id
    )
    db.add(new_comment)
    db.commit()
    db.refresh(new_comment)
    return new_comment


# ==============================
# GET COMMENTS FOR DISCUSSION
# ==============================
@router.get("/comments/{discussion_id}", response_model=List[schemas.CommentOut])
def get_comments(
    discussion_id: int,
    db: Session = Depends(get_db)
):
    comments = (
        db.query(models.Comment)
        .options(joinedload(models.Comment.user))
        .filter(models.Comment.discussion_id == discussion_id)
        .order_by(models.Comment.created_at.asc())
        .all()
    )
    return comments


# ==============================
# UPDATE COMMENT
# ==============================
@router.put("/comments/{comment_id}", response_model=schemas.CommentOut)
def update_comment(
    comment_id: int,
    updated: schemas.CommentCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    comment = db.query(models.Comment).filter(
        models.Comment.id == comment_id
    ).first()

    if not comment:
        raise HTTPException(status_code=404)

    if comment.user_id != current_user.id:
        raise HTTPException(status_code=403)

    comment.content = updated.content
    db.commit()
    db.refresh(comment)
    return comment