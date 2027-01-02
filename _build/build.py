#!/usr/bin/env python3
"""Builds every Next Day Digital page (not the eight demos, not /card/) from _build/.
Run from the repo root:  python3 _build/build.py
Shared header, footer, plans, form and FAQ live here; page text lives in _build/pages and _build/home.html.
Online checkout is off for now. The old Stripe links are in commit affe4cf. Change VER after editing site.css or site.js."""
import json,re,html,os,sys
from datetime import date
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); B=os.path.join(ROOT,'_build')
VER='20270101e'; SITE='https://nextdaydigital.org'; MAIL='lalfanodesign@gmail.com'; TODAY='2027-01-01'
OG=SITE+'/img/og/website-maker.jpg'
MARK='<svg viewBox="52 154 408 204" aria-hidden="true" focusable="false"><g transform="translate(-6 0)" fill="none" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"><path class="c1" d="M80 176l80 80-80 80"/><path class="c2" d="M180 176l80 80-80 80"/><path stroke="#a3b840" d="M280 176l80 80-80 80"/><circle class="c4" cx="438" cy="324" r="28" stroke="none"/></g></svg>'
strip=lambda s:html.unescape(re.sub(r'<[^>]+>','',s)).strip()
esc=lambda s:html.escape(html.unescape(s),quote=True)

BIZ={"@type":["ProfessionalService","LocalBusiness"],"@id":SITE+"/#business","name":"Next Day Digital","legalName":"Next Day Digital LLC","alternateName":"NextDay Digital","url":SITE+"/","logo":SITE+"/assets/logo-512.png","image":SITE+"/img/og/website-maker.jpg","telephone":"+1-732-856-1662","email":MAIL,
"description":"Luciano Alfano designs, writes and builds websites for small businesses in Conway, Myrtle Beach and Horry County, South Carolina.",
"address":{"@type":"PostalAddress","addressLocality":"Conway","addressRegion":"SC","addressCountry":"US"},
"areaServed":[{"@type":"City","name":n+", SC"} for n in("Conway","Myrtle Beach","North Myrtle Beach","Surfside Beach","Murrells Inlet","Little River","Loris")]+[{"@type":"AdministrativeArea","name":"Horry County, SC"},{"@type":"City","name":"Charleston, SC"}],
"founder":{"@id":SITE+"/#luciano"},"sameAs":["https://www.instagram.com/nextday.digital"],
"knowsAbout":["Web design","Small business websites","Website redesign","Website maintenance","Portfolio websites","Local SEO","Google Business Profile","Small business automation"]}
ME={"@type":"Person","@id":SITE+"/#luciano","name":"Luciano Alfano","jobTitle":"Web designer and developer","alumniOf":{"@type":"CollegeOrUniversity","name":"Coastal Carolina University"},"url":SITE+"/about/","sameAs":["https://www.linkedin.com/in/lucianoalfano"],"image":SITE+"/img/luciano-alfano-372.webp","worksFor":{"@id":SITE+"/#business"}}
SERVICES=[("Small business website design","/small-business-website-design/"),("Website redesign","/website-redesign/"),("Website maintenance","/website-maintenance/"),("Local SEO","/local-seo/"),("Google Business Profile help","/google-business-profile-help/"),("Small business automation","/business-automation/"),("Contractor websites","/contractor-websites/"),("Restaurant websites","/restaurant-websites/"),("Landscaping websites","/landscaping-websites/"),("Salon websites","/salon-websites/"),("Auto detailing websites","/auto-detailing-websites/"),("Professional portfolio websites","/portfolio-websites/")]
SVC={'web-design-conway-sc':'Web design in Conway, SC','web-design-myrtle-beach-sc':'Web design in Myrtle Beach, SC','website-redesign':'Website redesign','website-maintenance':'Website maintenance','google-business-profile-help':'Google Business Profile help','contractor-websites':'Contractor website design','restaurant-websites':'Restaurant website design','small-business-website-design':'Small business website design','website-in-24-hours':'Website in 24 hours'}
TRADE={'contractor-websites':'contractor','restaurant-websites':'restaurant','landscaping-websites':'landscaping','salon-websites':'salon','auto-detailing-websites':'auto','portfolio-websites':'portfolio','web-design-myrtle-beach-sc':'restaurant','local-seo':'contractor','business-automation':'salon','website-maintenance':'bakery','google-business-profile-help':'auto','website-redesign':'office','small-business-website-design':'bakery','website-in-24-hours':'gym'}
LAYER={'web-design-conway-sc':2,'web-design-myrtle-beach-sc':1,'website-redesign':2,'website-maintenance':5,'google-business-profile-help':3,'contractor-websites':0,'restaurant-websites':1,'small-business-website-design':2,'website-in-24-hours':6,'pricing':6}
TITLES={'web-design-conway-sc':('Web Design in Conway, SC | Luciano Alfano, Next Day Digital','Local web design in Conway, SC by Luciano Alfano. One payment, hosting included, and your site is live within 24 hours once I have your details.'),
'web-design-myrtle-beach-sc':('Web Design in Myrtle Beach, SC | Next Day Digital','Web design for Myrtle Beach small businesses by Luciano Alfano, based in Conway. One payment, hosting included, live within 24 hours of your details.'),
'website-redesign':('Website Redesign in Myrtle Beach & Conway, SC | Next Day Digital','Is your website old, slow or hard to use on a phone? I’ll take an honest look first, then build a new one for one payment. Based in Conway, SC.')}

RAIL=[('restaurant','Harbor &amp; Vine','<a href="/restaurant-websites/">A restaurant</a> with its menu, wine list and hours up front.','Restaurant','food'),('landscape','Field &amp; Form','<a href="/landscaping-websites/">A landscaper</a> with big photos and a clear way to start.','Landscaping','home'),('auto','Gloss Garage','<a href="/auto-detailing-websites/">A detailer</a> with packages anyone can understand.','Auto detailing','auto'),('bakery','Sunday Crumb','A bakery with a board of what’s fresh today.','Bakery and cafe','food'),('fitness','Northpoint Strength','A gym with a class schedule you can read at a glance.','Gym','health'),('salon','Linden &amp; Co','<a href="/salon-websites/">A salon</a> with times and prices on every line.','Salon and spa','health'),('contractor','Granite Ridge','<a href="/contractor-websites/">A contractor</a> with the license, the work and an estimate form.','Contractor','home'),('professional','Calloway &amp; Reed','An accounting firm that explains itself in plain words.','Professional services','pro')]
def demo(k,n,t,kind,cat,grid=False):
    pic='<img src="/img/site-{0}-640.webp" srcset="/img/site-{0}-640.webp 640w, /img/site-{0}-1200.webp 1200w" sizes="(max-width:760px) 82vw, 620px" width="1280" height="800" loading="lazy" decoding="async" alt="{1} website design, home page">'.format(k,strip(n))
    return f'<li data-cat="{cat}"><a class="demo" href="/{k}.html">{pic}<h3>{n}</h3></a><p class="small" style="margin-top:4px;color:var(--soft)">{t}</p>'+(f'<p class="modes"><a href="/{k}.html?mode=light">Open in light</a><a href="/{k}.html?mode=dark">Open in dark</a></p>' if grid else '')+'</li>'

PL=[('Care','',['Uptime and backup monitoring','Security and SSL','Up to 30 minutes of small edits a month']),
('Growth','The one I’d pick',['Everything in Care','Google Business Profile setup and upkeep','Basic local SEO','Up to 2 hours of updates a month']),
('Pro','',['Everything in Growth','4 Instagram and Google posts a month','Priority same-day changes'])]
def askb(t,want,c=''): return f'<a{" class="+chr(34)+c+chr(34) if c else ""} href="#ask" data-ask="{want}">{t}</a>'
PLANS=f'''<div class="offer"><div><h3>Your website, paid once</h3><p>Ask me first. I’ll tell you the price, and you only pay once we’ve agreed. There’s no account to make and no monthly plan to sign up for.</p><div class="acts" style="background:none">{askb("Ask about a website","I’d like to ask about a website for my business.","btn")}</div></div>
<ul><li>Custom site for phones and computers, up to 5 pages, with tap to call, a contact form and a map</li><li>Basic Google setup: titles, descriptions and a sitemap</li><li>Live within 24 hours of payment, once I have your details</li><li>Hosting included, with no monthly cost</li><li>Your own domain connected. If you need one, you buy it in your name</li><li>1 week of free edits after launch</li><li>14-day money-back guarantee if you haven’t received your website</li></ul></div>
<div class="sub"><h3>Monthly help, if you want it</h3><p>Not required. Add one now or later. To switch or cancel, text me anytime.</p><div class="plans">'''+''.join(f'<div><h4>{n}{f"<span>{b}</span>" if b else ""}</h4><ul>'+''.join(f'<li>{x}</li>' for x in L)+f'</ul>{askb("Ask about "+n,"I’d like to ask about a website with the "+n+" plan.","btn line")}<p class="small">Already have your site? {askb("Add "+n+" only","I already have my site and I’d like to add the "+n+" plan.")}</p></div>' for n,b,L in PL)+'</div></div>'

FORM='''<section class="band" id="start"%s><div class="wrap start">
<div><h2 class="wipe">Get a free sample of your website.</h2><p class="lede">Tell me your business name and what you do, and I’ll make you a sample. It’s free, and you don’t have to buy anything.</p><p>Have a question, a bigger project or details to send after you’ve paid? Use the same form. Bigger projects get a written quote before you decide.</p>
<ul class="reach"><li><a href="sms:+17328561662"><span>Text</span><span>(732) 856-1662</span></a></li><li><a href="tel:+17328561662"><span>Call</span><span>(732) 856-1662</span></a></li><li><a href="mailto:lalfanodesign@gmail.com"><span>Email</span><span>lalfanodesign@gmail.com</span></a></li><li><a href="https://www.instagram.com/nextday.digital" target="_blank" rel="noopener noreferrer"><span>Instagram</span><span>@nextday.digital</span></a></li><li><a href="https://www.linkedin.com/in/lucianoalfano" target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><span>Luciano Alfano</span></a></li></ul></div>
<form class="ask" id="ask" aria-describedby="ask-help">
<p class="small" id="ask-help">Fill this in and your text or email app opens with the message ready. Nothing is sent until you press send there.</p>
<noscript><p>This form needs JavaScript. Please text or call (732) 856-1662 or email lalfanodesign@gmail.com.</p></noscript>
<div class="two"><label>Business name<input id="f-business" name="business" maxlength="150" autocomplete="organization" required></label><label>Your name<input name="name" maxlength="100" autocomplete="name"></label><label>Current website<input name="website" maxlength="300" inputmode="url" placeholder="If you have one"></label><label>Phone<input name="phone" type="tel" maxlength="30" autocomplete="tel"></label></div>
<label>A design you liked<input id="f-design" name="design" maxlength="180" placeholder="Or leave it to me"></label>
<label>What do you need?<textarea id="f-needs" name="needs" maxlength="3000" required placeholder="For example: I clean pools in Surfside and need people to be able to find me and call."></textarea></label>
<div class="hp" aria-hidden="true"><label>Leave this empty<input name="company_url" tabindex="-1" autocomplete="off"></label></div>
<div class="acts"><button class="btn send-text" type="submit" value="text">Send as a text</button><button class="btn send-email" type="submit" value="email">Open my email</button></div>
<p id="status" role="status" aria-live="polite"></p>
<div class="quiet"><button type="button" id="copy">Copy message</button><button type="button" id="clear">Clear</button></div>
<label hidden>Your message<textarea id="preview" readonly rows="8"></textarea></label>
</form></div></section>'''
def faq(L):
    return '<section class="band" id="faq"><div class="wrap faq"><h2>Questions people ask</h2><div>'+''.join(f'<details><summary>{q}</summary>{a if a.lstrip().startswith("<p") else "<p>"+a+"</p>"}</details>' for q,a in L)+'</div></div></section>' if L else ''
def faqld(L): return {"@type":"FAQPage","mainEntity":[{"@type":"Question","name":strip(q),"acceptedAnswer":{"@type":"Answer","text":strip(a)}} for q,a in L]}

NAV=[('/#services','Services'),('/themes.html','Designs'),('/#pricing','Plans'),('/about/','About'),('/contact/','Contact')]
def header(path):
    a=''.join(f'<a href="{u}"{" aria-current=%spage%s"%(chr(34),chr(34)) if u==path else ""}>{t}</a>' for u,t in NAV)
    return f'''<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap"><nav aria-label="Main"><a class="brand" href="/" aria-label="Next Day Digital, home">{MARK}<span>Next Day Digital</span></a><button class="burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="links"><i></i><i></i></button><div class="links" id="links">{a}<a class="btn" href="{"#ask" if path=="/" else "/contact/#sample"}"{" data-sample" if path=="/" else ""}>Get a free sample</a></div></nav></div><div class="track" aria-hidden="true"><i></i></div></header>'''
lis=lambda L:'<ul>'+''.join(f'<li><a href="{u}">{t}</a></li>' for u,t in L)+'</ul>'
FOOT=f'''<footer class="foot"><div class="wrap"><div><a class="brand" href="/">{MARK}<span>Next Day Digital</span></a><p>Websites for small businesses in Conway, Myrtle Beach and the rest of Horry County, SC, by Luciano Alfano.</p><p>&copy; <span data-year>2026</span> Next Day Digital LLC</p></div>
<nav aria-label="Services"><h2>Services</h2>{lis([("/small-business-website-design/","Small business websites"),("/website-in-24-hours/","Website in 24 hours"),("/website-redesign/","Website redesign"),("/website-maintenance/","Website maintenance"),("/portfolio-websites/","Professional portfolios"),("/local-seo/","Local SEO"),("/google-business-profile-help/","Google profile help"),("/business-automation/","Automation"),("/pricing/","What you get")])}</nav>
<nav aria-label="Who it’s for"><h2>Who it’s for</h2>{lis([("/contractor-websites/","Contractors"),("/landscaping-websites/","Landscapers"),("/restaurant-websites/","Restaurants"),("/salon-websites/","Salons and barbers"),("/auto-detailing-websites/","Detailers and shops"),("/web-design-conway-sc/","Web design in Conway"),("/web-design-myrtle-beach-sc/","Web design in Myrtle Beach"),("/card/","More sites I’ve made")])}</nav>
<div class="c"><h2>Contact</h2><ul><li><a href="sms:+17328561662">Text (732) 856-1662</a></li><li><a href="tel:+17328561662">Call me</a></li><li><a href="mailto:{MAIL}">{MAIL}</a></li><li><a href="https://www.instagram.com/nextday.digital" target="_blank" rel="noopener noreferrer">@nextday.digital</a></li><li><a href="https://www.linkedin.com/in/lucianoalfano" target="_blank" rel="noopener noreferrer">LinkedIn</a></li><li><a href="/terms.html">Terms</a></li><li><a href="/refund.html">Refunds</a></li><li><a href="/privacy.html">Privacy</a></li></ul><address>Mailing address (mail only)<br>2246 E Highway 501, Unit C, PMB 1134<br>Conway, SC 29526</address></div></div></footer>'''
BEACON="<!-- Cloudflare Web Analytics --><script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{\"token\": \"97d96aa8cb514a82b6cf3ad4f2773954\"}'></script><!-- End Cloudflare Web Analytics -->"
def page(path,title,desc,main,graph,index=True,out=None):
    c=SITE+path; ld=json.dumps({"@context":"https://schema.org","@graph":graph},ensure_ascii=False).replace('</','<\\/')
    t=f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
{'<link rel="canonical" href="'+c+'">' if index else '<meta name="robots" content="noindex">'}
<meta name="theme-color" content="#ffffff">
<meta property="og:type" content="website"><meta property="og:site_name" content="Next Day Digital">
<meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(desc)}"><meta property="og:url" content="{c}">
<meta property="og:image" content="{OG}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="The website maker on the Next Day Digital home page: type your business name, pick a color and see it on a phone">
<meta property="og:image:type" content="image/jpeg"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="{OG}">
<link rel="icon" href="/favicon.ico?v=5" sizes="32x32"><link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32x32.png?v=5"><link rel="apple-touch-icon" href="/assets/apple-touch-icon.png?v=5">
<link rel="preload" href="/fonts/mona-sans-ndd.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/site.css?v={VER}">
<script>document.documentElement.className='js'</script>
<script src="/site.js?v={VER}" defer></script>
<script type="application/ld+json">{ld}</script>
</head>
<body>
{header(path)}
<main id="main" tabindex="-1">
{main}
</main>
{FOOT}
{BEACON}
</body>
</html>
'''
    f=out or (path.strip('/')+('/index.html' if path.endswith('/') else '')) or 'index.html'
    if path=='/' and not out: f='index.html'
    f=os.path.join(ROOT,f); os.makedirs(os.path.dirname(f),exist_ok=True); open(f,'w',encoding='utf8').write(t)
def closer(h,p,acts): return f'<section class="close"><div class="wrap"><h2>{h}</h2><p class="lede">{p}</p><div class="acts">{acts}</div></div></section>'
ACT='<a class="btn" href="/contact/#sample">Get a free sample</a><a class="btn line" href="sms:+17328561662">Text (732) 856-1662</a>'

SITEMAP=['/']
# ---- home
HF=[tuple(x) for x in json.load(open(B+'/home-faq.json',encoding='utf8'))]
h=open(B+'/home.html',encoding='utf8').read().replace('{{RAIL}}','\n'.join(demo(*r) for r in RAIL)).replace('{{PLANS}}',PLANS).replace('{{FORM}}',FORM%'').replace('{{FAQ}}',faq(HF))
biz={**BIZ,"hasOfferCatalog":{"@type":"OfferCatalog","name":"Website services","itemListElement":[{"@type":"Offer","itemOffered":{"@type":"Service","name":n,"url":SITE+u}} for n,u in SERVICES]}}
page('/','Web Design in Conway & Myrtle Beach, SC | Next Day Digital','Web design for small businesses in Conway and Myrtle Beach, SC, by Luciano Alfano. Get a free sample first. One payment, hosting included, live within 24 hours of your details.',h+closer('Send it today. Look for the link tomorrow.','Not sure yet? Ask me for a free sample and decide after you’ve seen it. Once you buy, the 24 hours start when I have your payment and your details.','<a class="btn" href="#ask" data-sample>Get a free sample</a><a class="btn line" href="sms:+17328561662">Text (732) 856-1662</a>'),
 [{"@type":"WebSite","@id":SITE+"/#site","url":SITE+"/","name":"Next Day Digital","publisher":{"@id":SITE+"/#business"}},biz,ME,faqld(HF)])
# ---- inner pages
ORDER=['web-design-conway-sc','web-design-myrtle-beach-sc','small-business-website-design','website-in-24-hours','website-redesign','website-maintenance','local-seo','google-business-profile-help','business-automation','contractor-websites','landscaping-websites','restaurant-websites','salon-websites','auto-detailing-websites','portfolio-websites','pricing','about','contact']
def load(n):
    s=open(f'{B}/pages/{n}.html',encoding='utf8').read(); i=s.index('-->'); return json.loads(s[4:i]),s[i+3:].strip()
def fix(s): return s.replace('"/#start"','"/contact/"')
for n in ORDER:
    m,b=load(n); path=f'/{n}/'; b=fix(b); SITEMAP.append(path); t,dsc=TITLES.get(n,(m['title'],m['desc'])); lay=m.get('layer',LAYER.get(n,2))
    acts=''.join(f'<a class="btn{"" if i==0 else " line"}" href="{"/contact/#sample" if "free sample" in x and u=="/#start" else "/contact/" if u=="/#start" else u}"{" data-sample" if u=="#ask" else ""}>{x}</a>' for i,(u,x) in enumerate(m['ctas']))
    note=f'<p class="small">{fix(m["note"])}</p>' if m.get('note') else ''
    main=f'<section class="lead"><div class="wrap"><div class="say"><nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / <span aria-current="page">{m["crumb"]}</span></nav><h1>{m["h1"]}</h1><p class="lede">{m["lede"]}</p><div class="acts">{acts}</div>{note}</div><div class="stage" data-layer="{lay}" data-trade="{TRADE.get(n,"landscaping")}"{" data-only" if n.endswith("-websites") else ""}></div></div></section>\n'
    body=b
    if m.get('person'): body=f'<section class="band"><div class="wrap me"><img src="/img/luciano-alfano-372.webp" width="372" height="496" alt="Luciano Alfano, who runs Next Day Digital in Conway, SC"><div><h2>Hi, I’m Luciano.</h2><div class="prose"><p>I have a degree in electrical engineering, and I build websites for local businesses. A lot of good businesses around here have a website they’re embarrassed by, or no website at all.</p><p>Most of them don’t need a big project. They need a clean site that says what they do, works on a phone and makes it easy to call. That’s what I build.</p></div></div></div></section>'+body
    if m.get('fig'):
        g=m['fig']; sm=g['src'].replace('-1200','-640'); w,hh=((1200,750) if 'site-' in g['src'] else (1200,1000))
        body=f'<section class="band"><div class="wrap"><figure class="demoshot"><img src="{g["src"]}" srcset="{sm} 640w, {g["src"]} 1200w" sizes="(max-width:760px) 90vw, 740px" width="{w}" height="{hh}" loading="lazy" alt="{esc(g["alt"])}"><figcaption>{fix(g["cap"])}</figcaption></figure></div></section>'+body
    if m.get('form'): body=(FORM%' data-day')+body
    body=body.replace('<section class="band"','<section data-day class="band"',1) if ' data-day' not in body else body
    main+=body+faq(m['faq'])+(closer(*m['closer'],ACT) if m.get('closer') else '')
    g=[BIZ,ME,{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":SITE+"/"},{"@type":"ListItem","position":2,"name":strip(m['crumb']),"item":SITE+path}]}]
    s=m.get('service') or SVC.get(n)
    if s: g.append({"@type":"Service","name":s,"serviceType":s,"url":SITE+path,"provider":{"@id":SITE+"/#business"},"areaServed":BIZ['areaServed'],"description":html.unescape(dsc)})
    if m.get('person'): g.append({"@type":"ProfilePage","url":SITE+path,"mainEntity":{"@id":SITE+"/#luciano"}})
    if n=='contact': g.append({"@type":"ContactPage","url":SITE+path,"name":"Contact Luciano Alfano"})
    if m['faq']: g.append(faqld(m['faq']))
    page(path,html.unescape(t),html.unescape(dsc),main,g)
# ---- designs
TH='''<section class="lead plain"><div class="wrap"><div class="say"><nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / <span aria-current="page">Designs</span></nav><h1>Eight designs you can open and use.</h1><p class="lede">Each one is a full website with its own fonts, colors and layout, because a bakery and an accounting firm shouldn’t look the same. Every business, price and review in them is made up.</p><div class="acts"><a class="btn" href="#grid">Look through them</a><a class="btn line" href="/card/">More sites I’ve made</a></div></div></div></section>
<section class="band" id="grid" data-day><div class="wrap"><h2 style="margin-bottom:28px">Find one close to your trade</h2><div class="chips" role="group" aria-label="Filter designs">'''+''.join(f'<button type="button" data-f="{k}" aria-pressed="{"true" if k=="all" else "false"}">{t}</button>' for k,t in(('all','All eight'),('food','Food and drink'),('home','Home and trades'),('auto','Auto'),('health','Health and beauty'),('pro','Professional')))+'</div><p class="small" id="count" role="status" style="margin:-20px 0 28px;color:var(--soft)">Showing 8 of 8</p><ul class="grid8">'+'\n'.join(demo(*r,grid=True) for r in RAIL)+'''</ul></div></section>
<section class="band paper"><div class="wrap"><div class="head"><h2>Your trade isn’t here? That’s fine.</h2><p class="lede">The structure matters more than the label. The contractor design suits a plumber or an electrician, and the bakery one works for a florist.</p></div>
<div class="facts"><div><h3>In every site I build</h3><p>A layout made for phones first, support for keyboards and screen readers, quick loading on phone data, and no ad trackers.</p></div><div><h3>What changes</h3><p>Everything you can see. Your words, photos, colors and pages go on top of the structure you liked, so it stops looking like the demo.</p></div><div><h3>Quoted separately</h3><p>Online stores, customer logins, live booking systems and <a href="/business-automation/">automation</a>. I’ll tell you when a tool you already pay for does the job.</p></div></div></div></section>'''+closer('Tell me which one you liked.','Open two or three on your phone and pick the one you’d trust with your own money. Then tell me what yours needs to do.',ACT)
SITEMAP.append('/themes.html')
page('/themes.html','Website Designs: 8 Live Demos to Open | Next Day Digital','Open eight full website designs: restaurant, landscaping, auto detailing, bakery, gym, salon, contractor and professional services. Made in Conway, SC.',TH,[BIZ,ME,{"@type":"ItemList","name":"Website design demos","itemListElement":[{"@type":"ListItem","position":i+1,"name":strip(r[1])} for i,r in enumerate(RAIL)]}])
for n in('privacy','terms','refund'):
    m,b=load(n); SITEMAP.append(f'/{n}.html')
    page(f'/{n}.html',html.unescape(m['title']),html.unescape(m['desc']),f'<section class="lead plain"><div class="wrap"><div class="say"><nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / <span aria-current="page">{m["crumb"]}</span></nav><h1>{m["h1"]}</h1></div></div></section><section class="band" data-day><div class="wrap"><div class="legal">{fix(b)}</div></div></section>',[BIZ])
page('/404.html','Page not found | Next Day Digital','That page does not exist.','<section class="lead"><div class="wrap"><div class="say"><h1>That page isn’t here.</h1><p class="lede">The link may be old or mistyped. The home page has everything, or you can text me and I’ll point you to it.</p><div class="acts"><a class="btn" href="/">Go to the home page</a><a class="btn line" href="/themes.html">Look at designs</a></div></div><div class="stage" data-layer="6"></div></div></section>',[BIZ],index=False)
SITEMAP.append('/card/')
open(ROOT+'/sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'  <url><loc>{SITE}{p}</loc><lastmod>{TODAY}</lastmod></url>\n' for p in SITEMAP)+'</urlset>\n')
print(len(SITEMAP),'pages')
