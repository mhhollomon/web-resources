from datetime import datetime, timezone

from peewee import (ForeignKeyField, SqliteDatabase,
                    Model, CharField, TextField,
                    IntegerField, DateTimeField,
                    AutoField)

db = SqliteDatabase(None)

class dbBaseModel(Model):
    class Meta:
        database = db

class dbUser(dbBaseModel):
    id   = CharField(primary_key=True)
    hash = CharField()

    class Meta :
        table_name = 'user'

class Bookmark(dbBaseModel):
    bid   = AutoField()
    url   = CharField()
    title = CharField()
    description  = TextField()
    date_created = DateTimeField(default=lambda: datetime.now(timezone.utc))

    class Meta :
        table_name = 'bookmark'

class Tag(dbBaseModel):
    tid    = AutoField()
    name   = CharField()
    bkm_id = ForeignKeyField(Bookmark, backref='tags')

    class Meta :
        table_name = 'tag'