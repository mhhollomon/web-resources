# Server

You will need to install [uv](https://docs.astral.sh/uv/) to install or develop
the server.

## API

### Open
These do not require the caller to be authenticated.

### Auth
#### /api/login (POST)
Attempt to authenticate the caller. Must be found in the database
(c.f. [user_admin](#user_admin)).

#### /api/logout (GET)
Logs out the authenticated user. REeturns an error if the user was not authenticated
to begin with.

### Admin
These require the caller to first be authenticated.

#### /api/admin/bookmark/{id} (DELETE)
Delete the bookmark whose `id` is `{id}`. Returns 404 if the id does not exist.

#### /api/admin/bookmark (POST)
Create a new bookmark. Return 500 if a bookmark with the same url is already in
the database.

```json
{
    "url" : "url string",
    "title" : "title string",
    "description" : "Description string",
    "tags" : [ "list", "of", "tags"]
}
```

#### /api/admin/bookmark/{id} (PATCH)
Edit an existing bookmark. Returns 500 if the id does not exist.

All fields are optional. Only fields that are present are updated. If the
URL is present, a check is made that the new URL is not present in the database.
IF tags are present, then the tag list for the bookmark is made to look EXACTLY
like the list. So, if you are adding a tag, you need to also include all the
existing tags in the data.

```json
{
    "url" : "New url string",
    "title" : "New title string",
    "description" : "new description string",
    "tags" : [ "new", "list", "of", "tags"]
}
```

## Tools

**NOTE**: `.env` file must be set up correctly before using either of these tools.

### create_db.py
Create the database.

```bash
uv run python -m src.create_db
```

### user_admin
Add and update admin users.

```bash
# Add user with name $username and password $password
uv run python -m src.user_admin add $username $password

# Change the password to $new_password
uv run python -m src.user_admin change $username $new_password
```

## Dev

```bash
uv sync

# run a development server
uv run fastapi dev src/main.py
``