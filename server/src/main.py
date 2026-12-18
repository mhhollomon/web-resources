from fastapi import FastAPI

from .routes.open import open_router
from .routes.auth import auth_router
from .routes.admin import admin_router

from .lib.database import db
from .lib.config import get_required_config

######################################################
# SETUP CODE
######################################################

DB_FILE = get_required_config("DB_FILE")
db.init(DB_FILE, pragmas={'foreign_keys': 1})

app = FastAPI()
app.include_router(open_router, prefix="/api")
app.include_router(auth_router, prefix="/api")
app.include_router(admin_router, prefix="/api")

import logging
logging.getLogger('peewee').addHandler(logging.StreamHandler())
logging.getLogger('peewee').setLevel(logging.DEBUG)

######################################################
# END SETUP CODE
######################################################

# Uprotected route to act has health check
@app.get("/api/hello")
async def hello():
    return {"message": "Hello World"}