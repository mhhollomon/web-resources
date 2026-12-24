from datetime import timedelta

from fastapi import Response
from fastapi_login import LoginManager

from .config import get_required_config

class CustomLoginManager(LoginManager):

    def delete_cookie(self, response: Response) -> None:
        response.delete_cookie(key=self.cookie_name)

_SECRET = get_required_config("SECRET",
                             validate = lambda val : len(val) >= 32 )

login_manager = CustomLoginManager(_SECRET, "/api/login", use_cookie=True,
                       use_header=False,
                       default_expiry=timedelta(days=30))