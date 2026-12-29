# Hussain Protein phone notifications sender (runs every ~5 min on GitHub Actions, free).
# Reads farms/{farm}/pushq (notes the phones left), sends them with Firebase Cloud Messaging
# to the phones in farms/{farm}/pushtok, then deletes the notes. Needs a Firebase service account (SA env = path).
import json, os, sys, time, datetime
from collections import OrderedDict

FARMS = ["bagri-farm"]
PROJ = "hussain-protein"
BASE = os.environ.get("FS_BASE", "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % PROJ)
DRY = os.environ.get("DRY") == "1"
MAX_AGE = 6 * 3600  # older notes are dropped, not sent

if os.environ.get("FS_BASE"):  # emulator test
    import requests
    S = requests.Session(); S.headers["Authorization"] = "Bearer owner"
else:
    from google.oauth2 import service_account
    from google.auth.transport.requests import AuthorizedSession
    cred = service_account.Credentials.from_service_account_file(os.environ["SA"], scopes=[
        "https://www.googleapis.com/auth/datastore", "https://www.googleapis.com/auth/firebase.messaging"])
    S = AuthorizedSession(cred)

def val(v):
    if v is None: return None
    for k in ("stringValue", "timestampValue"):
        if k in v: return v[k]
    if "integerValue" in v: return int(v["integerValue"])
    if "doubleValue" in v: return v["doubleValue"]
    if "booleanValue" in v: return v["booleanValue"]
    return None

def docs(path):
    out, tok = [], None
    while True:
        r = S.get(BASE + "/" + path, params={"pageSize": 300, **({"pageToken": tok} if tok else {})})
        if r.status_code == 404: return out
        r.raise_for_status(); j = r.json()
        for d in j.get("documents", []):
            out.append((d["name"], {k: val(v) for k, v in d.get("fields", {}).items()}))
        tok = j.get("nextPageToken")
        if not tok: return out

def get1(path):
    r = S.get(BASE + "/" + path)
    if r.status_code != 200: return {}
    return {k: val(v) for k, v in r.json().get("fields", {}).items()}

def delete(name):
    rel = name.split("/documents/", 1)[1]
    S.delete(BASE + "/" + rel)

def age(iso):
    try: return time.time() - datetime.datetime.fromisoformat(iso.replace("Z", "+00:00")).timestamp()
    except Exception: return 0

def nums(L, word):
    L = sorted(set(x for x in L if x))
    if not L: return ""
    return word + " " + "، ".join(str(x) for x in L)

def push(token, title, body, tag):
    msg = {"message": {"token": token, "notification": {"title": title, "body": body},
           "android": {"priority": "high", "notification": {"channel_id": "hp", "tag": tag, "color": "#173f66"}}}}
    if DRY:
        print("SEND", token[:12], "|", title, "|", body); return True
    r = S.post("https://fcm.googleapis.com/v1/projects/%s/messages:send" % PROJ, json=msg)
    if r.status_code == 200: return True
    print("fcm status", r.status_code)  # public log: no tokens / names / text
    if r.status_code in (404, 400) and ("UNREGISTERED" in r.text or "INVALID_ARGUMENT" in r.text): return None  # dead token
    return False

def run(farm):
    Q = docs("farms/%s/pushq" % farm)
    if not Q: return
    toks = docs("farms/%s/pushtok" % farm)
    supname = get1("farms/%s/suplogin/info" % farm).get("name") or "Supervisor"
    farmname = get1("farms/%s" % farm).get("name") or "Farm"
    G = OrderedDict()
    for name, d in Q:
        if age(d.get("at") or "") < MAX_AGE and d.get("to") in ("farm", "sup"):
            G.setdefault((d["to"], d.get("t")), []).append(d)
    msgs = []  # (to, title, body, tag)
    for (to, t), L in G.items():
        if to == "farm":
            if t == "report": b = "📋 روزانہ رپورٹ لکھی · " + nums([x.get("n") for x in L], "دن")
            elif t == "fcr": b = "⚖️ ہفتہ وار وزن لکھا · " + nums([x.get("n") for x in L], "ہفتہ")
            elif t == "medin": b = "💊 In Medicine لکھی" + (" · " + "، ".join(OrderedDict.fromkeys(x.get("x") for x in L if x.get("x"))) if any(x.get("x") for x in L) else "")
            elif t == "medout": b = "💊 Out Medicine لکھی" + (" · " + "، ".join(OrderedDict.fromkeys(x.get("x") for x in L if x.get("x"))) if any(x.get("x") for x in L) else "")
            elif t in ("feedin", "feedout"): b = "🌾 " + ("In" if t == "feedin" else "Out") + " Feed لکھی" + (" · " + "، ".join(OrderedDict.fromkeys(x.get("x") for x in L if x.get("x"))) if any(x.get("x") for x in L) else "")
            elif t == "usage": b = "💉 دوائی کا استعمال لکھا"
            else: b = "نئی اینٹری"
            msgs.append(("farm", supname, b.rstrip(" ·"), t))
        else:
            for x in L: msgs.append(("sup", farmname, "🔔 یاددہانی · " + (x.get("x") or ""), "note" + str(len(msgs))))
    for to, title, body, tag in msgs:
        for tname, td in toks:
            if td.get("role") != to or not td.get("token"): continue
            ok = push(td["token"], title, body, tag)
            if ok is None and not DRY: delete(tname)
    if not DRY:
        for name, _ in Q: delete(name)
    print(len(Q), "notes,", len(msgs), "messages")

# farms on the list are found by NAME (a farm's id is not its name)
try:
    import re as _re
    FARMS = FARMS + [n.split("/")[-1] for n, d in docs("farms") if _re.search("گڑیانوال|bagri", str(d.get("name") or ""), _re.I)]
except Exception as e: print("farms error", type(e).__name__)
for f in dict.fromkeys(FARMS):
    try: run(f)
    except Exception as e: print("error", type(e).__name__); sys.exit(1)

# v1.26.118: messenger alert notes are sent at once by the Supabase function; any left over (function down) are only cleared here
try:
    old = [n for n, d in docs("mpushq") if age(d.get("at") or "") > 3600]
    if not DRY:
        for n in old: delete(n)
    if old: print(len(old), "old chat notes cleared")
except Exception as e: print("mq error", type(e).__name__)
