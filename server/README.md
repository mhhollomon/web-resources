# Server

## API

## Tools

**NOTE**: `.env` file must be set up correctly before using either of these tools.

### create_db.py
Create the database.

```bash
. .venv/bin/activate

python -m src.create_db
```

### user_admin
Add and update admin users.

```bash
. .venv/bin/activate

# Add user with name $username and password $password
python -m src.user_admin add $username $password

# Change the password to $new_password
python -m src.user_admin change $username $new_password
```

## Dev

```bash
uv sync

# run a development server
uv run fastapi dev src/main.py
``