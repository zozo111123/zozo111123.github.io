# Refreshes content/citations.json: citation counts per publication id, from OpenAlex (by DOI).
# Run from the project root:  python tools/fetch-citations.py
# The counts feed the size of each "neuron" in the 3D paper network (src/components/PaperNet.astro).
import json, sys, datetime, urllib.request, urllib.parse
import yaml

sys.stdout.reconfigure(encoding='utf-8')
pubs = yaml.safe_load(open('content/publications.yaml', encoding='utf-8'))
by_doi = {p['doi'].lower(): p['id'] for p in pubs if p.get('doi')}
dois = list(by_doi)
counts = {}
for i in range(0, len(dois), 40):
    chunk = dois[i:i + 40]
    url = 'https://api.openalex.org/works?per-page=50&select=doi,cited_by_count&filter=doi:' + '|'.join(urllib.parse.quote(d, safe='/.:') for d in chunk)
    data = json.load(urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'personal-website-builder/1.0'}), timeout=60))
    for w in data['results']:
        d = (w.get('doi') or '').lower().replace('https://doi.org/', '')
        if d in by_doi:
            counts[by_doi[d]] = w['cited_by_count']
out = {'source': 'OpenAlex', 'updated': datetime.date.today().isoformat(), 'counts': dict(sorted(counts.items()))}
json.dump(out, open('content/citations.json', 'w', encoding='utf-8'), indent=1)
print('papers with a count:', len(counts), 'of', len(pubs), '| total citations:', sum(counts.values()), '| top:', sorted(counts.items(), key=lambda kv: -kv[1])[:5])
