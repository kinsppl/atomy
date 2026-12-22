"""Validate the static catalog and optionally compare it with the public Canadian product pages."""
import ast
import json
import re
import sys
from pathlib import Path
from urllib.request import urlopen
from html.parser import HTMLParser

page = (Path(__file__).resolve().parents[1] / 'index.html').read_text()
products = ast.literal_eval(page.split('const products=')[1].split(';')[0])
facts = json.JSONDecoder().raw_decode(page.split('const reference=')[1])[0]
images = json.JSONDecoder().raw_decode(page.split('const localPhotos=')[1])[0]
assert len(products) == len(facts) == len(images) == len(set(p[5] for p in products))
assert all(p[5] in images and p[5] in facts for p in products)

class Offers(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ld = False
        self.values = []
    def handle_starttag(self, tag, attrs):
        if tag == 'script':
            self.ld = dict(attrs).get('type') == 'application/ld+json'
    def handle_endtag(self, tag):
        if tag == 'script':
            self.ld = False
    def handle_data(self, data):
        if self.ld:
            try:
                self.visit(json.loads(data))
            except ValueError:
                pass
    def visit(self, obj):
        if isinstance(obj, list):
            for item in obj:
                self.visit(item)
        if isinstance(obj, dict):
            if obj.get('@type') == 'Offer':
                self.values.append([obj.get(k) for k in ('priceCurrency','price','availability')])
            for child in obj.values():
                self.visit(child)

for en, ko, category, member, regular, code, shape, photo in products:
    assert re.fullmatch('C[0-9]{5}',code) and 0 < member <= regular
    assert f'/goods/{code}/' in photo and images[code].startswith('data:image/webp;base64,')
    assert len(facts[code]) == 7 and all(facts[code])
    assert category in ('food','personal','health','beauty','home')
    assert en and ko and ko in page.split('<script>')[0]
    print(code, en, member, regular, facts[code][0])
    if '--online' in sys.argv:
        try:
            with urlopen('https://ca.atomy.com/product/'+code,timeout=8) as response:
                offers = Offers()
                offers.feed(response.read().decode('utf-8',errors='replace'))
                print('  Review offer(s):',offers.values or 'unknown — check manually')
        except OSError as exc:
            print('  Unknown — check manually:',exc)
