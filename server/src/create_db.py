from .lib.config import get_required_config
from .lib import database

DB_FILE = get_required_config('DB_FILE')


def main() :
    database.db.init(DB_FILE, pragmas={'foreign_keys': 1})

    with database.db :
        database.db.create_tables([
            database.dbUser,
            database.Bookmark,
            database.Tag], safe=True)


##########################################################
if __name__ == '__main__' :

    retval = main()

    exit(retval)