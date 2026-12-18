# Kalkulačka spotřeby

Responzivní webová kalkulačka pro výpočet spotřeby a ceny cestního pohonu pro osobní vozidlo. Projekt podporuje benzín, naftu i elektřinu a celý výpočet probíhá lokálně v prohlížeči.

## Cíl a zadání

Cílem je umožnit uživateli rychle zjistit:

- celkovou vzdálenost cesty,
- spotřebované množství paliva nebo elektrické energie,
- celkovou cenu cesty,
- cenu na jednu osobu při sdílení vozidla.

Aplikace také umožňuje volit cestu tam a zpět, uložit vlastní profil spotřeby vozidla, uchovat až 3 oblíbené trasy a přepínat české/anglické rozhraní a světlý/tmavý režim.

## Použití

1. Vyberte pohon: **Benzín**, **Nafta** nebo **Elektro**.
2. Zadejte vzdálenost jedním směrem.
3. Volitelně zapněte počítání cesty zpět.
4. Zadejte spotřebu a cenu příslušného pohonu.
5. Zadejte počet osob včetně řidiče.
6. Stiskněte **Spočítat**.
7. Výsledek můžete zavřít, uložit, nebo zkopírovat ke sdílení.

Odkaz na původní veřejnou dokumentaci a historii projektu: [GitHub repository](https://github.com/HartyCZ/kalkulacka_spotreby).

## Postup řešení a myšlenková mapa

```mermaid
flowchart TD
    A[Uživatel zadá vstupy] --> B[Výběr pohonu]
    B --> C{Platné vstupy?}
    C -->|Ne| D[Zobrazení omezení / výzva k opravě]
    C -->|Ano| E[Vypočítat celkovou vzdálenost]
    E --> F[Vypočítat spotřebu energie]
    F --> G[Vypočítat celkovou cenu]
    G --> H[Vypočítat cenu na osobu]
    H --> I[Zobrazení výsledku]
    I --> J{Uložit trasu?}
    J -->|Ne| K[Konec]
    J -->|Ano| L[Uložit do localStorage]
    L --> M[Zobrazit seznam uložených tras]
```

Postup řešení je rozdělěn na:

1. definici vstupů a omezení pro jednotlivé typy pohonu,
2. výpočet vzdálenosti, spotřebované energie a ceny,
3. zobrazení a sdílení výsledku,
4. ukládání preferencí, profilu auta a tras,
5. přizpůsobení jazyka, tématu a pohledu na mobilních zařízeních.

## Výpočet

| Pojem | Vzorec | Výsledek |
| --- | --- | --- |
| Celková vzdálenost | `vzdálenost × (cesta zpět ? 2 : 1)` | km |
| Spotřeba pohonu | `celková vzdálenost × spotřeba / 100` | l nebo kWh |
| Celková cena | `spotřeba × cena jednotky` | Kč nebo EUR |
| Cena na osobu | `celková cena / počet osob` | Kč nebo EUR |

Příklad:

- vzdálenost jedním směrem: 100 km,
- cesta zpět: zapnutá,
- spotřeba: 5 l/100 km,
- cena paliva: 36,50 Kč/l,
- počet osob: 2.

Celková vzdálenost je 200 km, spotřeba 10 l, celková cena 365 Kč a cena na osobu 182,50 Kč.

## Tabulka vstupů

| Pole | Benzín / Nafta | Elektro | Omezení |
| --- | --- | --- | --- |
| Vzdálenost | km | km | musí být větší než 0 |
| Spotřeba | 4 l/100 km (benzín) nebo 3 l/100 km (nafta) | 13 kWh/100 km | minimální hodnota |
| Cena pohonu | 36 Kč/l | 1 Kč/kWh | výchozí minimální hodnota |
| Počet osob | osoby | osoby | 1 až 9 |

V česko-anglickém přepínači se cena při přechodu do angličtiny převádí z Kč na EUR orientačním kurzem 24,5 Kč/EUR.

## Blokové schéma aplikace

```mermaid
flowchart LR
    HTML[index.html<br/>uživatelské rozhraní] --> JS[script.js<br/>logika a výpočty]
    JS --> DOM[DOM / formulářové prvky]
    JS --> LS[(localStorage)]
    CSS[style.css] --> HTML
    LS --> PROFIL[Profil auta]
    LS --> TRASY[Uložené trasy]
    LS --> PREFER[Jazyk a téma]
    JS --> SDIL[Schránka / sdílení textu]
    JS --> FORM[FormSubmit / zpětná vazba]
```

## Uložení a ukládaná data

Následující hodnoty jsou ukládány lokálně v `localStorage` daného prohlížeče:

| Klíč | Obsah |
| --- | --- |
| `fuelCalculatorFuelType` | naposledy zvolený typ pohonu |
| `fuelCalculatorCarConsumptions` | profil spotřeby pro benzín, naftu i elektřinu |
| `fuelCalculatorRoutes` | seznam až 3 uložených tras |
| `fuelCalculatorLanguage` | jazyk rozhraní |
| `fuelCalculatorTheme` | světlý nebo tmavý režim |

Údaje se nepřenášejí na vlastní server. Formulář zpětné vazby může odeslat e-mail a zprávu přes externí službu FormSubmit.

## Schéma zapojení a použité technologie

Fyzické zapojení není součástí tohoto projektu — jde o čistě softwareovou webovou aplikaci. Logické zapojení je následující:

```text
Uživatel
   |
   v
HTML formulář ---- CSS vzhled
   |
   v
JavaScript
   |--------- Výpočty výsledků
   |--------- Jazyková a tematiková logika
   |--------- Ukládání do localStorage
   |--------- Sdílení výsledku do schránky
   \--------- Odeslání zpětné vazby přes FormSubmit
```

- **HTML5** — struktura formuláře, výsledků a dialogů.
- **CSS** — vzhled, tmavý režim, barvy pohonů a responzivní rozvržení.
- **JavaScript** — výpočty, validace, překlady, ukládání a interakce.
- **localStorage** — lokální trvalost uživatelských dat.

## Grafy a vizualizace

Aplikace v současné verzi neposkytuje tabulkový graf nebo graf závislosti ceny na spotřebě. Výstupem jsou číselné výsledky a seznam uložených tras. Možný další graf by mohl zobrazovat porovnání ceny jednotlivých typů pohonu při stejné vzdálenosti.

## Fotografie / printscreeny

V dokumentaci lze doplnit skutečné screenshoty hlavní obrazovky, tmavého režimu, výsledku a uložených tras. Screenshoty jsou vhodné uložit do složky `docs/screenshots/` a vložit například:

```markdown
![Hlavní obrazovka](docs/screenshots/hlavni-obrazovka.png)
![Výsledek výpočtu](docs/screenshots/vysledek.png)
```

## Video

K projektu lze doplnit krátké demo se záznamem zadání vstupů, výpočtu a ukládání trasy. Vhodné umístění je odkaz na video nebo vložený webový player ve složce/souboru dokumentace.

## Změny, testování a spuštění

Projekt nevyžaduje instalaci balíčků ani build krok.

```bash
# Spuštění lokálního serveru
python3 -m http.server 8000
```

Poté otevřete `http://localhost:8000`.

Před odevzdáním ověřte:

- výpočet jednosměrné i obousměrné cesty,
- všechny typy pohonu,
- minimální vstupní hodnoty,
- přepočet ceny při změně jazyka,
- ukládání, načítání a mazání tras,
- profil auta,
- světlý/tmavý režim,
- vzhled na mobilu i na desktopu.