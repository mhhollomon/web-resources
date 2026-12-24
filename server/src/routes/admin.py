from fastapi import APIRouter, HTTPException, Depends, Response
from pydantic import BaseModel as pyBaseModel

from ..lib.login import login_manager
from ..lib.database import db, Bookmark, Tag

class requestAddBookmark(pyBaseModel) :
    url : str
    title : str
    description : str
    tags : list[str] | None


class requestUpdateBookmark(pyBaseModel) :
    url : str | None = None
    title : str | None = None
    description : str | None = None
    tags : list[str] | None = None


admin_router=APIRouter(dependencies=[Depends(login_manager)])

##================================================
## DELETE Bookmark
##================================================
@admin_router.delete('/admin/bookmark/{bid}')
def delete_bookmark(bid : int) :
    with db.atomic() :
        bookmark = Bookmark.get_or_none(Bookmark.bid==bid)
        if bookmark is None:
            raise HTTPException(404, "Bookmark not found")
        count = bookmark.delete_instance(recursive=True)

    return Response(f"{count} records removed", 200)

##================================================
## CREATE Bookmark
##================================================
@admin_router.post('/admin/bookmark')
def add_bookmark(new_bkm : requestAddBookmark) :

    with db.atomic() :
        old_bkm = Bookmark.get_or_none(Bookmark.url == new_bkm.url)

        if old_bkm is not None :
            print(f"---- old bookmark == {old_bkm}")
            raise HTTPException(500, "Bookmark with that URL already exists.")

        bookmark = Bookmark.create(
            url=new_bkm.url,
            description=new_bkm.description,
            title=new_bkm.title
        )

        if new_bkm.tags is not None and len(new_bkm.tags) > 0 :
            tag_data= [{'name':t, 'bkm_id':bookmark.bid} for t in new_bkm.tags]
            Tag.insert_many(tag_data).execute()

    return Response("bookmark added", 200)

##================================================
## UPDATE Bookmark
##================================================
@admin_router.patch('/admin/bookmark/{bid}')
def update_bookmark(bid : int, data : requestUpdateBookmark) :
    with db.atomic() :
        bkm = Bookmark.get_or_none(Bookmark.bid == bid)

        if bkm is None :
            raise HTTPException(500, f"Bookmark id {bid} does not exist")

        need_save = False
        if data.url is not None :
            old_bkm = Bookmark.get_or_none(Bookmark.url == data.url)
            if old_bkm is not None :
                raise HTTPException(500, f"url `{data.url}` already exists.")
            need_save = True
            bkm.url = data.url
        if data.title is not None :
            need_save = True
            bkm.title = data.title
        if data.description is not None :
            need_save = True
            bkm.description = data.description

        if need_save :
            bkm.save()

        # Now the tags.
        if data.tags is not None :
            print("--- Updating tags")
            # Get the old list
            old_tags = set([t.name for t in list(Tag.select(Tag.name).where(Tag.bkm_id == bid))])
            new_tags = set(data.tags)

            print(f"--- new tags = {new_tags}")

            # What do we need to delete.
            deletes = old_tags - new_tags
            print(f"--- deletes = {deletes}")
            if deletes :
                delete_rows = Tag.select(Tag.tid).where(Tag.name.in_(list(deletes)) & (Tag.bkm_id == bid))
                Tag.delete().where(Tag.tid.in_(delete_rows)).execute()

            # What do we need to add.
            adds = new_tags - old_tags
            print(f"--- adds = {adds}")
            if adds :
                add_data = [{'name' : t, 'bkm_id' : bid} for t in adds]
                Tag.insert_many(add_data).execute()

        return Response(f"Update successful", 200)