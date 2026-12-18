
from fastapi import APIRouter, Depends, HTTPException, Header, Response

open_router = APIRouter()
from pydantic import BaseModel as pyBaseModel
from ..lib.database import db, Bookmark

class bookMarkItem(pyBaseModel):
    id  : int
    url : str
    date_created : str
    description : str
    title : str
    tags : list[str]

@open_router.get("/bookmarks", response_model=list[bookMarkItem])
def get_bookmarks():
    with db.atomic() :
        bookmarks = list(Bookmark.select().order_by(Bookmark.title))
    return [
        {'id' : b.bid,
         'url' : b.url,
         'description' : b.description,
         'title' : b.title,
         'date_created' : b.date_created.isoformat(),
         'tags':[t.name for t in b.tags]} for b in bookmarks
    ]

@open_router.get("/tags")
def get_tags() :
    return "Something"  