# Zoran Erdeljan

Porodična arhiva enterijera, nameštaja po meri i izvedenih projekata firme Mobilijare E3 Plus. Sajt koristi statičke HTML stranice. Fotografije i fontovi su u fascikli `assets`.

## Lokalni pregled

Iz ovog direktorijuma pokreni `python -m http.server 3000` i otvori [localhost:3000](http://localhost:3000/). Naslovna strana je `index.html`. Svaka galerija ima svoj `index.html` u `projekti/`.

## GitHub Pages

Postavi sadržaj ovog direktorijuma u koren grane `main` javnog repozitorijuma `zoranerdeljan/zoranerdeljan.github.io`. U **Settings → Pages** pod **Build and deployment** izaberi **Deploy from a branch**, zatim `main` i `/ (root)`. Sačekaj da GitHub Pages prijavi uspešnu objavu. Javna adresa je `https://zoranerdeljan.github.io/`.

Pri promeni javne adrese ažuriraj kanonske adrese, URL-ove za deljenje i strukturirane podatke u HTML stranicama, kao i adrese u `sitemap.xml` i `robots.txt`.

## Mape sajta

Glavna mapa `sitemap.xml` sadrži stranice na oba jezika i fotografije. Dodatna mapa `sitemap.txt` sadrži samo adrese stranica. Posle dodavanja, premeštanja ili uklanjanja stranica ažuriraj `sitemap.xml`, pa iz korena sajta obnovi tekstualnu mapu.

```sh
python3 - <<'PY'
from pathlib import Path
from xml.etree import ElementTree

urls = [e.text for e in ElementTree.parse("sitemap.xml").findall("{*}url/{*}loc")]
assert urls and len(set(urls)) == len(urls)
Path("sitemap.txt").write_text("\n".join(urls) + "\n", encoding="utf-8")
PY
```

## Google Search Console

Kada sajt bude javno dostupan, dodaj njegovu punu HTTPS adresu sa završnom kosom crtom kao **URL prefix** u [Google Search Console](https://search.google.com/search-console). Potvrdi vlasništvo postavljanjem HTML datoteke koju Google ponudi u koren repozitorijuma ili dodavanjem njegovog verifikacionog meta taga u `index.html`. U **Sitemaps** pošalji `sitemap.xml`, pa iz stavke **URL Inspection** zatraži indeksiranje naslovne strane. [Google dokumentacija za indeksiranje](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)

## Izvori

- Fotografije i nazivi projekata potiču iz [arhive Mobilijare E3 Plus](https://sites.google.com/view/mobilijaree3plusdoo/projects). Galerije sa nedostupnim fotografijama imaju vezu do izvornog albuma.
- Geografske konture su iz javnog skupa podataka [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/).
- Manrope i Playfair Display distribuirani su pod licencom SIL Open Font License. Tekstovi licenci su u `assets/fontovi/`.
