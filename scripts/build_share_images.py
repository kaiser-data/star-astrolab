#!/usr/bin/env python3
"""
Draw the two pictures people see before they see Astrolab:

  public/og.jpg             1200x630  link previews of the website
  docs/social-preview.png   1280x640  GitHub preview of the repository; upload it
                                      by hand under Settings > Social preview

Both show the real map: every dot is a repo from public/data/graph.json. They
carry no counts on purpose. The first og.jpg did, and went on saying "2,408
repos, undefined communities" for two months after the data had moved on.

Run:   python3 scripts/build_share_images.py
Needs: pip install playwright, and Google Chrome. Not part of the build.
"""
import json
import os

from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# The site's life-stage colours (src/lab/sky/looks.js, Deep Sky).
STAGE = {"Hot": "#a9c4ff", "Rising": "#d6e2ff", "Classic": "#fff3dc",
         "Mature": "#ffd68a", "Declining": "#ff9a5a", "Abandoned": "#b4503c"}

# Well-known repos get a name, so a stranger sees at once what the dots are.
# In order of importance: a label that would leave the map or touch an earlier one
# is skipped, and so is a repo that left the collection.
NAMED = ["langchain-ai/langgraph", "supabase/supabase", "microsoft/playwright", "ggml-org/llama.cpp",
         "blender/blender", "openai/whisper", "ethereum/go-ethereum", "ollama/ollama", "grafana/grafana"]

PAGE = """<!doctype html><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}
body{width:%(w)dpx;height:%(h)dpx;background:#0b0e17;overflow:hidden;position:relative;color:#f2eee4}
canvas{position:absolute;inset:0}
.t{position:absolute;left:68px;top:50%%;transform:translateY(-50%%);width:500px}
h1{font:400 92px/0.95 "Hoefler Text","Iowan Old Style",Palatino,Georgia,serif;letter-spacing:-.01em}
h1 small{display:block;font-size:46px;color:#bdb5a4;margin-bottom:6px}
p{font:400 32px/1.35 system-ui,-apple-system,sans-serif;color:#d9d3c5;margin-top:30px}
</style><canvas width="%(w)d" height="%(h)d"></canvas>
<div class="t"><h1><small>GitHub</small>Astrolab</h1><p>Your GitHub stars, turned into a decision tool.</p></div>
<script>
const D=%(data)s,W=%(w)d,H=%(h)d,c=document.querySelector('canvas').getContext('2d');
const cx=W*.72,cy=H*.5,R=H*.47;
const at=d=>[cx+d[0]*R,cy-d[1]*R];
// Keep the text side clear: dots fade out towards the left.
const fade=x=>Math.max(0,Math.min(1,(x-W*.43)/(W*.1)));
for(const d of D){const [x,y]=at(d),a=fade(x)*(.35+.6*d[2]);if(a<=0)continue;
  c.globalAlpha=a*.1;c.fillStyle=d[4];c.beginPath();c.arc(x,y,d[3]*2.6,0,7);c.fill();
  c.globalAlpha=a;c.beginPath();c.arc(x,y,d[3],0,7);c.fill()}
c.globalAlpha=1;c.font='500 21px system-ui,-apple-system,sans-serif';c.textBaseline='middle';
const placed=[];
for(const d of D.filter(d=>d[5]).sort((a,b)=>a[6]-b[6])){const [x,y]=at(d),w=c.measureText(d[5]).width;
  const tx=x+w+34>W?x-w-16:x+16,box=[Math.min(x,tx)-12,y-22,Math.max(x,tx+w)+12,y+22];
  if(fade(x)<1||box[0]<W*.45||box[1]<8||box[3]>H-8)continue;
  if(placed.some(p=>box[0]<p[2]&&box[2]>p[0]&&box[1]<p[3]&&box[3]>p[1]))continue;
  placed.push(box);
  c.fillStyle='rgba(11,14,23,.78)';c.beginPath();c.roundRect(tx-8,y-17,w+16,34,6);c.fill();
  c.fillStyle='#f2eee4';c.fillText(d[5],tx,y+1);
  c.fillStyle='#e8c66a';c.beginPath();c.arc(x,y,6.5,0,7);c.fill()}
document.title=placed.length+' labels'
</script>"""


def points():
    with open(os.path.join(ROOT, "public/data/graph.json")) as f:
        nodes = json.load(f)["nodes"]
    span = {}
    for k in "xyz":  # a few far outliers would squeeze the rest into a blob
        v = sorted(n[k] for n in nodes)
        lo, hi = v[len(v) // 50], v[-len(v) // 50]
        span[k] = ((lo + hi) / 2, (hi - lo) / 2)
    unit = {k: (lambda val, s=s: (val - s[0]) / s[1]) for k, s in span.items()}
    out = []
    for n in sorted(nodes, key=lambda n: n["z"]):
        x, y, z = (unit[k](n[k]) for k in "xyz")
        size = 0.9 + min(3.0, (n["stars"] or 0) ** 0.5 / 130)
        rank = NAMED.index(n["full_name"]) if n["full_name"] in NAMED else -1
        out.append([round(x, 4), round(y, 4), round(max(0, min(1, (z + 1) / 2)), 3), round(size, 2),
                    STAGE.get(n["lifecycle_stage"], "#bdb5a4"),
                    n["full_name"].split("/")[1] if rank >= 0 else "", rank])
    return out


def main():
    data = json.dumps(points())
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="chrome")
        for path, w, h in (("public/og.jpg", 1200, 630), ("docs/social-preview.png", 1280, 640)):
            page = browser.new_page(viewport={"width": w, "height": h})
            page.set_content(PAGE % {"w": w, "h": h, "data": data})
            out = os.path.join(ROOT, path)
            page.screenshot(path=out, **({"type": "jpeg", "quality": 88} if path.endswith("jpg") else {}))
            print(f"Wrote {path} ({os.path.getsize(out) // 1024} KB, {page.title()})")
        browser.close()


if __name__ == "__main__":
    main()
