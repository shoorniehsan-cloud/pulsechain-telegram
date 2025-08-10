import os
import requests
from dotenv import load_dotenv

# بارگذاری متغیرهای محیطی از .env
load_dotenv()

BOT_TOKEN = os.getenv("BOT_TOKEN")
CHAT_ID = os.getenv("CHAT_ID")

def send_message(text):
    url = f"https://api.telegram.org/bot{BOT_TOKEN}/sendMessage"
    payload = {"chat_id": CHAT_ID, "text": text}
    r = requests.post(url, json=payload)
    return r.json()

if __name__ == "__main__":
    response = send_message("✅ تست پیام از ربات تلگرام روی مک‌بوک")
    print(response)
