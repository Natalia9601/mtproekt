"""
WSGI config for tuning_plus project.
"""

import os

from django.core.wsgi import get_wsgi_application

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "tuning_plus.settings")

application = get_wsgi_application()