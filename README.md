# Kalkulačka spotřeby - Šimon Hartman

Responzivní webová kalkulačka pro výpočet spotřeby a ceny cestního pohonu pro osobní vozidlo. Projekt podporuje benzín, naftu i elektřinu a celý výpočet probíhá lokálně v prohlížeči. Aplikace je stále ve vývoji.

Projekt byl naprogramován pomocí vibe codingu. [Otevřít webovou aplikaci](https://hartycz.github.io/kalkulacka_spotreby/).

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

## Výpočet

| Pojem | Vzorec | Výsledek |
| --- | --- | --- |
| Celková vzdálenost | `vzdálenost × (cesta zpět ? 2 : 1)` | km |
| Spotřeba pohonu | `celková vzdálenost × spotřeba / 100` | l nebo kWh |
| Celková cena | `spotřeba × cena jednotky` | Kč nebo EUR |
| Cena na osobu | `celková cena / počet osob` | Kč nebo EUR |
