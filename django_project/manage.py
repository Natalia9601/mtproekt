#!/usr/bin/env python3
import os
import sys

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'tuning_plus.settings')

from django.core.management import execute_from_command_line

if __name__ == '__main__':
    try:
        execute_from_command_line(sys.argv)
    except Exception as e:
        print(f"Note: Ensure Django is installed (pip install django)")
        raise