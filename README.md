# Vocabia

Mobilní PWA pro výuku španělštiny v češtině. Samostatný projekt, bez závislosti na NutriPulse nebo Treadly.

## Zaměření
Vocabia je především jednoduchá aplikace na učení a opakování španělských slovíček. Má fungovat jako doplněk k Duolingu i samostatně pro základní studium španělštiny.

## Aktuální funkce
- mobilní rozhraní se spodní navigací a vlastním maskotem
- 245 slov a frází včetně tematických lekcí A1–A2 (průběžně rozšiřovaná sada)
- tematické lekce: okolí, jídlo, domov, denní rutina, škola a práce, zdraví, volný čas, počasí a cestování
- slovní kartičky s překladem, slovním druhem, rodem a množným číslem, příkladovou větou a českým překladem
- přehrávání španělské výslovnosti přes systémové hlasy zařízení
- chytré opakování s intervaly podle toho, zda uživatel slovo zvládl
- vyhledávání ve slovníku
- procvičování výběrem překladu, psaním a poslechem
- základní gramatické přehledy
- orientační vstupní test a nastavení úrovně
- rozšířený ruční Duolingo plán: kurz/sekce/jednotka, téma a úroveň; tematicky filtrované procvičování s prioritou nových a splatných slov
- XP, denní cíle, série a lokální ukládání pokroku
- PWA manifest a offline cache

## Duolingo
Aplikace aktuálně neprovádí přímou synchronizaci s účtem Duolingo. Uživatel může ručně zaznamenat kurz, sekci, jednotku, právě probírané téma a úroveň. Vocabia podle výběru připraví vlastní tematickou sadu, upřednostní dosud neprocvičená a splatná slovíčka a uloží pokrok lokálně. Vocabia nikdy nepožaduje heslo k Duolingu. Jde o ruční studijní plán, nikoli automatickou synchronizaci nebo přístup k účtu Duolingo. Případná přímá integrace musí být založena na oficiální a bezpečné možnosti.

## Spuštění
Otevři aplikaci přes HTTPS hosting nebo lokální webový server. Pro instalaci na Androidu otevři web v Chrome a použij nabídku **Instalovat aplikaci / Přidat na plochu**.

## Jazyková kontrola
Slovní zásoba byla rozšířena o tematické sady A1–A2. Výběr témat vychází z kurikula Institutu Cervantes. Přehled metodiky a limitů je v [VOCABULARY_REVIEW.md](./VOCABULARY_REVIEW.md). U podstatných jmen jsou doplněny údaje o rodu a množném čísle, u přídavných jmen tvary podle rodu a čísla a u vybraných výrazů regionální poznámky. Metodika a referenční zdroje jsou v [VOCABULARY_REVIEW.md](./VOCABULARY_REVIEW.md). Nejde zatím o certifikaci rodilým mluvčím ani úplnou lexikografickou kontrolu každého hesla. Rozřazovací test je orientační, hlasová výslovnost závisí na hlasech zařízení a pokrok se zatím ukládá pouze lokálně. Nejsou implementovány cloudový účet ani synchronizace mezi zařízeními.


## Nové funkce – Vocabia Quest a gramatická cesta
- herní centrum s denními misemi, týdenní XP výzvou a vyzvedáváním mincových odměn
- dobrodružná mapa s postupně odemykanými tematickými světy
- obchod s kosmetickými doplňky a možností upravit maskota; nákupy používají pouze herní mince
- skryté úspěchy za dlouhodobý pokrok, zvládnutá slovíčka a gramatiku
- skládání španělských vět z jednotlivých slov
- gramatická cesta A1–B2: tematicky seřazené lekce s vysvětlením, příklady a kontrolní otázkou; další lekce se odemykají postupně
- rozšířené chytré opakování zůstává součástí hlavního slovníkového tréninku


## Rozšířená gramatická cesta
- samostatná položka Gramatika ve spodní navigaci
- přehledná postupová mapa čtyř úrovní CEFR A1, A2, B1 a B2
- celkem 46 lekcí, po jednotlivých úrovních
- nové lekce obsahují vysvětlení, příklady a dvě procvičovací úlohy s vysvětlením správné odpovědi
- postupné odemykání dalších lekcí a úrovní po zvládnutí předchozí látky
- opakování lekce při chybě a ukládání dokončených lekcí
