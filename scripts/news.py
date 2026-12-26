# Daily poultry news for the Rates page (market.json "news"). Free RSS: Google News (Urdu + English) + Dawn + Business Recorder + Urdu papers.
# Rule (her 2026-12-26): only news that can move the BROILER rate (feed, chicks, disease, supply, transport, govt rate) - no eggs.
# Keeps old items, adds new ones marked "a":1 (auto), max 2 a day, dedupe by link/title, auto items kept 120 days.
import json, re, sys, urllib.request, urllib.parse, xml.etree.ElementTree as ET, datetime as D, email.utils as EU
Q_EN = ['poultry Pakistan', 'broiler chicken price Pakistan', 'chicken rate Punjab', 'poultry feed price Pakistan', 'day old chicks Pakistan', 'bird flu Pakistan']
Q_UR = ['مرغی ریٹ', 'برائلر', 'پولٹری', 'چوزہ قیمت', 'پولٹری فیڈ']
FEEDS = [('https://news.google.com/rss/search?q=' + urllib.parse.quote(q + ' when:3d') + '&hl=en-PK&gl=PK&ceid=PK:en', 'en') for q in Q_EN] + \
        [('https://news.google.com/rss/search?q=' + urllib.parse.quote(q + ' when:3d') + '&hl=ur&gl=PK&ceid=PK:ur', 'ur') for q in Q_UR] + \
        [('https://www.dawn.com/feeds/business', 'en'), ('https://www.brecorder.com/feeds/latest-news', 'en'),
         ('https://www.express.pk/feed/', 'ur'), ('https://www.dawnnews.tv/feeds/home', 'ur'), ('https://www.urdupoint.com/rss/business.rss', 'ur')]
KEY = re.compile(r'poultry|broiler|chicken|chick|hatcher|bird flu|avian|feed mill|soybean|soya|maize|corn price|مرغی|برائلر|پولٹری|چوز|فیڈ(?!ر)|سویابین|مکئی|برڈ فلو', re.I)
BAD = re.compile(r'\begg|chickpea|انڈ[ےا]|recipe|cricket|KFC|restaurant|video:|horoscope|share price|IPO|stock|PSX|dividend|profit after tax|quarter', re.I)
PAK = re.compile(r'Pakistan|Punjab|Sindh|Lahore|Karachi|Rawalpindi|Islamabad|Faisalabad|Multan|Peshawar|KP\b|Khyber|Balochistan|Quetta|Gujranwala|Sargodha|PPA|[\u0600-\u06FF]', re.I)
PKSRC = re.compile(r'^(ProPakistani|Daily Times|UrduPoint|Aaj( English TV| News)?|The Express Tribune|Express Tribune|The News International|Geo( News|TV)?|Daily Jang|The Nation|Pakistan Today|ARY News|SAMAA( TV)?|Dunya News|Nawa-i-Waqt|Pakistan Observer|Daily Pakistan)$', re.I)
FOR = re.compile(r'India|Indian|Kerala|Jharkhand|Chhattisgarh|France|China|Chinese|\bUS\b|U\.S\.|America|Canada|\bUK\b|England|Britain|Australia|Turk|Russia|Ukrain|Malaysia|Bangladesh|Nepal|Dakota|County|Europe|EU\b|Saudi|UAE|Dubai|Afghan(?!.*Pakistan)', re.I)
PK = D.timezone(D.timedelta(hours=5))
def get(u):
    r = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 (rates-news-bot)'})
    return urllib.request.urlopen(r, timeout=25).read()
def main(paths):
    m = json.load(open(paths[0], encoding='utf-8'))
    old = m.get('news', [])
    seen = {(n.get('u') or '') for n in old} | {re.sub(r'\W+', '', n.get('t', '')).lower() for n in old}
    today = D.datetime.now(PK).date()
    got = []
    import time
    for u, lang in FEEDS:
        root = None
        for tr in range(3):
            try: root = ET.fromstring(get(u)); break
            except Exception as e: print('feed fail', u[:80], e); time.sleep(8 * (tr + 1))
        time.sleep(3)
        if root is None: continue
        for it in root.iter('item'):
            t = (it.findtext('title') or '').strip(); l = (it.findtext('link') or '').strip(); pd = it.findtext('pubDate') or ''
            src = (it.findtext('source') or '').strip()
            if ' - ' in t and 'news.google' in u: t, src2 = t.rsplit(' - ', 1); src = src or src2
            if not src: src = 'Dawn' if 'dawn' in u else 'Business Recorder' if 'brecorder' in u else 'News'
            t = re.sub(r'\s+[|\-–]\s+[^|\-–]{2,40}$', '', t) if '|' in t else t
            if not t or not KEY.search(t) or BAD.search(t) or FOR.search(t) or not (PAK.search(t) or PKSRC.search(src) or lang == 'ur' and 'news.google' not in u): continue
            try: d = EU.parsedate_to_datetime(pd).astimezone(PK).date()
            except Exception: d = today
            if (today - d).days > 3 or d > today: continue
            k = re.sub(r'\W+', '', t).lower()
            if l in seen or k in seen: continue
            seen.add(l); seen.add(k)
            got.append({'d': d.isoformat(), 't': t[:140], 's': src[:40], 'u': l, 'a': 1, 'l': lang})
    # max 2 a day: Urdu first, then English
    per = {}; add = []
    for n in sorted(got, key=lambda n: (n['d'], n['l'] != 'ur')):
        have = per.get(n['d'], 0) + sum(1 for o in old if o.get('a') and o['d'] == n['d'])
        if have >= 2: continue
        per[n['d']] = per.get(n['d'], 0) + 1; n.pop('l'); add.append(n)
    cut = (today - D.timedelta(days=120)).isoformat()
    news = [n for n in old if not n.get('a') or n['d'] >= cut] + add
    news.sort(key=lambda n: n['d'])
    print('added', len(add)); [print(' ', n['d'], n['s'], '|', n['t']) for n in add]
    for p in paths:
        x = json.load(open(p, encoding='utf-8')); x['news'] = news
        json.dump(x, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
if __name__ == '__main__': main(sys.argv[1:] or ['live/market.json', 'live/web/market.json'])
