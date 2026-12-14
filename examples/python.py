import requests

API_URL = "https://YOUR-API-DOMAIN.com/api"

payload = {
    "phone": "08XXXXXXXX",
    "voucher_id": "YOUR_VOUCHER_ID",
}

try:
    response = requests.post(API_URL, json=payload, timeout=30)
    result = response.json()

    if result.get("success") is True:
        print("Received amount:", result.get("data", {}).get("amount"))
    else:
        print("API error:", result.get("code"), result.get("message"))

    # Do not automatically retry CLAIM_OUTCOME_UNKNOWN.

except requests.RequestException as exc:
    print("Connection error:", exc)
