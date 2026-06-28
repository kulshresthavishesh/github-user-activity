from flask import Blueprint, jsonify
import requests

api = Blueprint("api", __name__)

@api.route("/activity/<username>")
def activity(username):
    url = f"https://api.github.com/users/{username}/events/public"

    response = requests.get(url)

    if response.status_code == 404:
        return jsonify({"message": "User Not Found"}), 404

    return jsonify(response.json())