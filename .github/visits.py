"""直近60日の日ごとの訪問数を GoatCounter から取り、{"to": 最後の日, "n": [60個]} として標準出力に書く。"""
import json, os, sys, urllib.error, urllib.parse, urllib.request
from datetime import datetime, time, timedelta, timezone
from time import sleep

DAYS, JST = 60, timezone(timedelta(hours=9))
WAITS = 10, 30, 60  # 失敗したとき、次に試すまでの秒数


def daily(hits, today):
    days = [(today - timedelta(days=DAYS - 1 - i)).isoformat() for i in range(DAYS)]
    n = dict.fromkeys(days, 0)
    for hit in hits:
        if hit.get('event'):  # Download のクリックは訪問ではない
            continue
        for s in hit.get('stats') or []:
            if s['day'][:10] in n:
                n[s['day'][:10]] += s['daily']
    return {'to': days[-1], 'n': list(n.values())}


def fetch(request):
    for wait in (*WAITS, None):
        try:
            with urllib.request.urlopen(request, timeout=30) as r:
                return json.load(r)['hits']
        except urllib.error.HTTPError as e:
            error = f'GoatCounter {e.code}: {e.read(500).decode(errors="replace")}'
            if e.code in (401, 403):  # キーの問題は、やり直しても直らない
                sys.exit(error)
        except (OSError, ValueError) as e:  # 接続の失敗、時間切れ、壊れた応答
            error = f'GoatCounter: {e}'
        if wait is None:
            sys.exit(error)
        print(f'{error}（{wait}秒後にやり直す）', file=sys.stderr)
        sleep(wait)


def main():
    now = datetime.now(JST)
    start = datetime.combine(now.date() - timedelta(days=DAYS - 1), time(), JST)
    end = now.replace(minute=0, second=0, microsecond=0) + timedelta(hours=1)
    utc = lambda t: t.astimezone(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
    query = urllib.parse.urlencode({'start': utc(start), 'end': utc(end), 'limit': 100})
    request = urllib.request.Request('https://michi-system.goatcounter.com/api/v0/stats/hits?' + query, headers={
        'Authorization': 'Bearer ' + os.environ['GOATCOUNTER_TOKEN'], 'Content-Type': 'application/json'})
    hits = fetch(request)
    json.dump(daily(hits, now.date()), sys.stdout, separators=(',', ':'))


if __name__ == '__main__':
    main()
