# Adomas Šablovski – CV

Lietuviškas DI sistemų studento CV. VILNIUS TECH (VGTU), 2025–2029 (numatoma).
Įtraukti paties Adomo pateikti projektai: konfidencialaus kliento svetainė,
el. parduotuvė ir SEO, vaizdo konteksto RAG bei vykstantis bendras tyrimas
apie lietuvių kalbos linksnius LLM naudojant „activation patching“.
ROCm pateikiamas kaip dabartinis interesas.
Pritaikytas pateiktas FolioOne (template_1) šablonas; išsaugota BootstrapMade autorystė.

Atidarykite index.html naršyklėje arba VS Code pasirinkite „Open with Live Server“.
Svetainė veikia be diegimo. Paveikslai, vaizdo ir garso failai yra vietiniai;
tik įterptam YouTube įrašui reikia interneto ryšio.
„Išsaugoti CV“ atidaro naršyklės spausdinimo langą. Pasirinkite „Išsaugoti kaip PDF“.

Pagrindiniai failai: index.html, assets/css/custom.css, assets/js/custom.js.
Originalus assets/css/main.css įkeliamas prieš custom.css (LD9 reikalavimas).
assets/js/cv.js valdo navigaciją, spausdinimą ir medijos išskleidimą.
Senas assets/css/cv.css išsaugotas, tačiau puslapyje nebeįkeliamas.
Pradinė iliustracija: assets/img/ai-network.svg (neuroninio tinklo iliustracija).
Favicon: assets/img/favicon-as-transparent.png (AŠ ženklas su skaidriu fonu).

Nepridėta nepatvirtintų darboviečių, laipsnių, kontaktų ar projekto rezultatų.
Kliento pavadinimas neviešinamas. Mokslinis darbas pažymėtas kaip vykstantis.
GitHub veiksmai neatlikti.

## Laboratoriniai darbai 8–12

Išsamus kiekvieno PDF reikalavimų sąrašas, įgyvendinimo vietos ir
demonstravimo scenarijus: [LAB_REQUIREMENTS.md](LAB_REQUIREMENTS.md).

- LD8: CV įrašai, MATLAB grafikai, lentelė, sąrašai ir reikalaujama medija.
- LD9: custom.css, tipografija, komponentų stiliai, sąrašai ir lentelė.
- LD10: naujos animacijos, CSS indikatorius, antraščių pseudo-elementai,
  gradientas bei dvi CSS figūros. Palaikomas sumažintas judėjimas.
- LD11: forma su realaus laiko patikra, LT telefonu, vidurkiu ir išvalymu.
- LD12: 8 įgūdžių lenta, 400 galimų XP, lygiai, keturi SVG personažai,
  progreso juosta, statistika, pasiekimai ir localStorage.

Kontaktų forma yra vietinė demonstracija: ji nesiunčia el. laiško,
nesaugo duomenų ir parodo juos tik puslapyje bei konsolėje.
Progreso rangai yra demonstracijos mechanika, ne profesinės kvalifikacijos įvertinimas.
Spausdinant CV interaktyvios demonstracijos ir paslaugos nerodomos.

Patikra be papildomų priklausomybių:

```sh
node --check assets/js/custom.js
node --test tests/logic.test.cjs
```

Prieš atsiskaitymą dar reikia atlikti GitHub commit/push, patikrinti publikuotą
GitHub Pages adresą bei YouTube atkūrimą ir paaiškinti darbą dėstytojui.

## 8 laboratorinis darbas

- „Patirtis“: 3 studijų ir praktinės patirties įrašai.
- „Atlikti darbai“: 3 originalūs MATLAB LD4 (9 varianto) grafikai su pavadinimais,
  aprašymais ir alt tekstais; failai yra assets/img aplanke.
- „Paslaugos“: 4 × 3 lentelė (antraštė ir 3 paslaugos), nenumeruotas bei
  numeruotas sąrašai ir įdėtinis sąrašas su 2 elementais.
- Papildoma dalis: vietinis video, YouTube iframe ir vietinis audio.
  Failai saugomi assets/media, šaltiniai nurodyti po įrašais.
  Vaizdas ir garsas pateikti išskleidžiamame turinio atnaujinimo paslaugos
  pavyzdyje. YouTube apžvalga yra prie naudojamų technologijų.
  Paslaugų lentelė susieta su CV svetainės projektu ir MATLAB darbais.

Peržiūrai su YouTube naudokite VS Code „Live Server“. Pagrindinis CV veikia
ir tiesiog atidarius index.html. Jei YouTube riboja įterptą grotuvą, po juo yra
nuoroda į originalų įrašą.

Grafikų šaltinis: Matlab safe/LB/output/LD4 (LD4_required_a.png,
LD4_required_b.png, LD4_additional.png). Paslaugų kainos yra mokomieji pavyzdžiai.

