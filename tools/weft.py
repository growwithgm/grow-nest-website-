#!/usr/bin/env python3
"""Weft (Shopify theme) pages, English only: /weft/ guide, /weft/support/ form, /weft/support/thanks/.

The guide text is tools/weft-guide.md. Run alone to rebuild only these pages:
    python3 tools/weft.py        (needs: pip install markdown)
"""
import re
import markdown
import build as b

DOCS, SUPPORT, THANKS = "/weft/", "/weft/support/", "/weft/support/thanks/"
e, a = b.e, b.a


def page(p, body):
    p = dict({"key": None, "pagetype": "WebPage"}, **p)
    head = b.head(p, "en").replace("</head>", f'<link rel="stylesheet" href="/assets/css/weft.css?v={b.V}">\n</head>')
    return head + b.header(p, "en") + f'<main id="main">{body}</main>\n' + b.footer("en")


def crumbs(*items):
    li = "".join(f'<li><a href="{h}">{e(t)}</a></li>' if h else f'<li aria-current="page">{e(t)}</li>' for t, h in items)
    return f'<nav aria-label="Breadcrumb"><ol class="crumbs">{li}</ol></nav>'


def top(crumb, label, h1, lead, acts=""):
    return f"""
<section class="hero inner weft-top" aria-labelledby="h1">
  <div class="wrap">
    <div class="hero-copy">
      {crumb}
      <p class="label">{e(label)}</p>
      <h1 id="h1">{e(h1)}</h1>
      <p class="lead">{e(lead)}</p>
      {acts}
    </div>
  </div>
</section>"""


def docs():
    text = open(b.ROOT + "/tools/weft-guide.md", encoding="utf-8").read()
    md = markdown.Markdown(extensions=["tables", "fenced_code", "toc", "sane_lists"])
    html = md.convert(text)
    html = html.replace("<table>", '<div class="table-wrap" tabindex="0" role="region" aria-label="Table"><table>').replace("</table>", "</table></div>")
    html = re.sub(r"(?<![\"'>=])(https://www\.shopify\.com/partners/directory)", r'<a href="\1" rel="noopener">\1</a>', html)
    toc = "".join(f'<li><a href="#{t["id"]}">{t["name"]}</a></li>' for t in md.toc_tokens if t["level"] == 2)
    p = {"path": DOCS, "crumb": "Weft documentation", "title": "Weft theme documentation | Grow Nest",
         "desc": "How to set up Weft, the Shopify theme for retail and wholesale: products, size guides, B2B ordering, cart, languages and updates."}
    acts = f'<div class="actions"><a class="btn btn-primary" href="{SUPPORT}">Contact support</a></div>'
    body = top(crumbs(("Home", "/en/"), ("Weft documentation", None)), "Shopify theme", "Weft documentation",
               "Everything you need to set up Weft for shoppers, trade buyers, or both.", acts)
    body += f"""
<section class="section">
  <div class="wrap doc">
    <aside class="doc-nav"><details open><summary>On this page</summary><ul>{toc}</ul></details></aside>
    <article class="doc-body">{html}</article>
  </div>
</section>
<script>if(matchMedia('(max-width:900px)').matches)document.querySelector('.doc-nav details').open=false</script>
"""
    return b.write(DOCS, page(p, body))


def field(name, label, kind="text", req=True, extra="", hint=""):
    r = " required" if req else ""
    opt = "" if req else " <small>(optional)</small>"
    h = f'<small class="hint" id="s-{name}-h">{e(hint)}</small>' if hint else ""
    d = f' aria-describedby="s-{name}-h"' if hint else ""
    return f'<label class="field" for="s-{name}"><span>{e(label)}{opt}</span><input id="s-{name}" name="{name}" type="{kind}"{r}{d} {extra}>{h}</label>'


def support():
    p = {"path": SUPPORT, "crumb": "Weft support", "title": "Weft theme support | Grow Nest", "pagetype": "ContactPage",
         "desc": "Contact the makers of the Weft Shopify theme. Send your store URL and what went wrong, and we reply within two business days."}
    form = f"""<form class="form" id="support-form" action="/api/contact/" method="POST">
  <div class="row">{field("first_name", "First name", extra='autocomplete="given-name"')}{field("last_name", "Last name", extra='autocomplete="family-name"')}</div>
  <div class="row">{field("email", "Email", "email", extra='autocomplete="email"', hint="We reply to this address.")}{field("store_url", "Store URL", extra='inputmode="url" placeholder="your-store.myshopify.com"', hint="Example: your-store.myshopify.com")}</div>
  <div class="row">
    <label class="field" for="s-preset"><span>Weft preset</span><select id="s-preset" name="preset"><option>Weft</option><option>Tress</option><option>Balm</option><option>Not sure</option></select></label>
    {field("subject", "Subject")}
  </div>
  <label class="field" for="s-problem"><span>What do you need help with?</span><textarea id="s-problem" name="problem" required placeholder="The page where it happens, the steps to see it, and what you expected."></textarea></label>
  <label class="field" for="s-file"><span>Screenshot or file <small>(optional)</small></span><input id="s-file" name="attachment" type="file" accept="image/png,image/jpeg,image/webp,image/gif,.pdf" aria-describedby="s-file-h"><small class="hint" id="s-file-h">Image or PDF, up to 3 MB.</small></label>
  <input type="hidden" name="form" value="support">
  <div class="hp" aria-hidden="true"><label>Do not fill <input type="text" name="_honey" tabindex="-1" autocomplete="off"></label></div>
  <button class="btn btn-primary" type="submit">Send request</button>
  <p class="form-status" role="status" aria-live="polite"></p>
  <p class="form-note">Never send passwords or API keys. The form is delivered through Resend and we only use your details to reply to you. More in our <a href="/en/privacy-policy/">privacy policy</a>.</p>
</form>"""
    body = top(crumbs(("Home", "/en/"), ("Weft documentation", DOCS), ("Support", None)), "Weft theme support", "How can we help?",
               "Tell us what is happening in your store. We send a first reply within two business days, Monday to Friday.")
    body += f"""
<section class="section dark" aria-label="Support form">
  <div class="wrap contact-grid">
    <div>{form}</div>
    <aside class="policy">
      <h2>Before you write</h2>
      <p>Many answers are in the <a href="{DOCS}">documentation</a>, including <a href="{DOCS}#12-troubleshooting">troubleshooting</a>.</p>
      <h3>Included</h3>
      <ul><li>Help with Weft's own features, sections, blocks and settings</li><li>How Weft works with Shopify features such as B2B, Markets and subscriptions</li><li>Fixes for defects in Weft's code, delivered in a theme update</li></ul>
      <h3>Not included</h3>
      <ul><li>Design changes beyond the theme settings, custom sections or code changes</li><li>Third-party app setup, or conflicts caused by an app</li><li>Store content, product data, images and migration</li></ul>
      <h3>Urgent problems</h3>
      <p>If checkout, cart or add to cart is broken, start your subject with "Urgent". We confirm those within one business day.</p>
    </aside>
  </div>
</section>
<script>(()=>{{
const f=document.getElementById('support-form'),i=document.getElementById('s-file'),s=f.querySelector('.form-status'),b=f.querySelector('button[type="submit"]');
const say=(m,k)=>{{s.textContent=m;s.dataset.kind=k}};
i.addEventListener('change',()=>{{s.textContent=''}});
f.addEventListener('submit',async v=>{{
  v.preventDefault();
  const file=i.files[0];
  if(file&&file.size>3145728){{say('That file is over 3 MB. Please choose a smaller one.','error');i.focus();return}}
  const d=Object.fromEntries(new FormData(f).entries());delete d.attachment;
  b.disabled=true;say('Sending…','info');
  try{{
    if(file)d.file={{name:file.name,type:file.type,content:await new Promise((y,n)=>{{const r=new FileReader();r.onload=()=>y(r.result.split(',')[1]);r.onerror=n;r.readAsDataURL(file)}})}};
    const r=await fetch('/api/contact/',{{method:'POST',headers:{{'Content-Type':'application/json',Accept:'application/json'}},body:JSON.stringify(d)}});
    const o=await r.json().catch(()=>({{}}));
    if(!r.ok||!o.ok)throw o;
    location.href='{THANKS}';
  }}catch(o){{
    b.disabled=false;
    say(o&&o.error==='email'?'Check your email address: it looks incomplete.':o&&o.error==='file'?'We can only take PNG, JPG, WebP, GIF or PDF files.':"We couldn't send it. Please write to {b.EMAIL}.",'error');
  }}
}});
}})()</script>
"""
    return b.write(SUPPORT, page(p, body))


def thanks():
    p = {"path": THANKS, "crumb": "Request sent", "title": "Request sent | Weft support", "robots": "noindex, follow",
         "desc": "Your Weft support request has been sent."}
    body = f"""
<section class="section notfound"><div class="wrap">
  <p class="label">Weft theme support</p>
  <h1 style="font-size:clamp(2rem,1.4rem + 2vw,3rem)">We have your request</h1>
  <p class="lead" style="margin:0 auto 24px">A copy is on its way to your inbox. We send a first reply within two business days, Monday to Friday.</p>
  <div class="actions" style="justify-content:center"><a class="btn btn-primary" href="{DOCS}">Back to the documentation</a></div>
</div></section>
"""
    return b.write(THANKS, page(p, body))


def sitemap_rows():
    return [f"  <url><loc>{b.BASE}{u}</loc><lastmod>{b.TODAY}</lastmod><priority>0.5</priority></url>" for u in (DOCS, SUPPORT)]


def build():
    return [docs(), support(), thanks()]


if __name__ == "__main__":
    print("\n".join(build()))
