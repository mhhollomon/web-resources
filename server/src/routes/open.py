import re

from fastapi import APIRouter, HTTPException

open_router = APIRouter()
from pydantic import BaseModel as pyBaseModel
from ..lib.database import db, Bookmark, Tag

from peewee import SQL, ModelSelect, fn

class bookMarkItem(pyBaseModel):
    id  : int
    url : str
    date_created : str
    description : str
    clean_desc : str
    title : str
    tags : list[str]

class tagItem(pyBaseModel) :
    id : int
    name : str
    count : int

def clean_string(input : str) -> str :
    # Try to strip html tags
    output = re.sub('<[^<]+?>', '', input)

    # Remove some punctuation we're likely to find.
    # not sure about single-quote since it might be an apostophe.
    # "we're" and "were" are different.
    # Good enough for now.
    output = re.sub(r'[,.`"\'\\/:;]', ' ', output)

    # collapse spaces, tabs, nl, etc into a single space.
    output = re.sub(r'\s+', ' ', output, flags=re.S)

    return output.lower()

@open_router.get("/bookmarks", response_model=list[bookMarkItem])
def get_bookmarks(tags: str | None = None, logic : str | None = None):
    logic = 'AND' if logic is None else logic.upper()

    if logic not in ['AND', 'OR'] :
        raise HTTPException(400, f"Bad query parameter `logic` = {logic}")

    tag_query : ModelSelect[Tag] | None  = None
    if tags is not None :
        tag_list = tags.split(',')
        if logic == 'OR' :
            tag_query = Tag.select(Tag.bkm_id).filter(Tag.name.in_(tag_list)).distinct()
        else :
            tag_query = Tag.select(Tag.bkm_id).where(Tag.name.in_(tag_list)).group_by(Tag.bkm_id).having(fn.count(Tag.tid) == len(tag_list))

    query = Bookmark.select()
    if tag_query is not None :
        query = query.where(Bookmark.bid.in_(tag_query))
    with db.atomic() :
        bookmarks = list(query.order_by(Bookmark.date_created.desc()))
    return [
        {'id' : b.bid,
         'url' : b.url,
         'description' : b.description,
         'clean_desc'  : clean_string(b.description),
         'title' : b.title,
         'date_created' : b.date_created.isoformat(),
         'tags':[t.name for t in b.tags]} for b in bookmarks # type: ignore
    ]

@open_router.get("/tags", response_model=list[tagItem])
def get_tags() :
    tag_count = fn.COUNT(Tag.name)

    with db.atomic() :
        tags =   list(Tag.select(Tag.name, tag_count.alias('count'))
                .group_by(Tag.name)
                .order_by(SQL('count').desc())
                )

    return [{'id' : index,
             'name' : t.name,
             'count' : t.count} for index, t in enumerate(tags)] # type: ignore