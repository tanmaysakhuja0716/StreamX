import requests

BASE = "http://127.0.0.1:9012"

response = requests.get(BASE + "/users")
users = response.json()

def get_count():
    return len(users)

def fetch_users():
    response = requests.get(BASE + "/users")
    return response.json()
