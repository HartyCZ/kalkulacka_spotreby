# Kalkulačka spotřeby - Šimon Hartman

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

## Postup řešení a myšlenková mapa

```mermaid
mindmap
  root((Kalkulace cesty))
    Uživatel zadá vstupy
      Výběr pohonu
      Kontrola platnosti vstupů
        Ne
          Zobrazení omezení a výzvy k opravě
        Ano
          Výpočet celkové vzdálenosti
            Výpočet spotřeby energie
              Výpočet celkové ceny
                Výpočet ceny na osobu
                  Zobrazení výsledku
                    Uložit trasu?
                      Ne
                        Konec
                      Ano
                        Uložení do localStorage
                          Seznam uložených tras
```

## Výpočet

| Pojem | Vzorec | Výsledek |
| --- | --- | --- |
| Celková vzdálenost | `vzdálenost × (cesta zpět ? 2 : 1)` | km |
| Spotřeba pohonu | `celková vzdálenost × spotřeba / 100` | l nebo kWh |
| Celková cena | `spotřeba × cena jednotky` | Kč nebo EUR |
| Cena na osobu | `celková cena / počet osob` | Kč nebo EUR |