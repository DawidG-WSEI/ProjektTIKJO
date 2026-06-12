# Projekt Zaliczeniowy - Testy E2E (Cypress + TypeScript)

Projekt zaliczeniowy na przedmiot **Testy i kontrola jakości oprogramowania**. Zawiera 10 zautomatyzowanych scenariuszy testowych End-to-End dla platformy [Automation Exercise](https://www.automationexercise.com/), zrealizowanych przy użyciu frameworka Cypress oraz języka TypeScript.

## Główne założenia i zrealizowane wymagania
* **10 scenariuszy testowych** wykorzystujących różnorodne metody Cypressa (m.in. `get`, `contains`, `find`, `should`, `click`, `type`, `then`, `clear`).
* **Własne komendy (Custom Commands)** utworzone dla powtarzalnych akcji (logowanie użytkownika, wysyłanie formularza kontaktowego).
* **Interfejsy TypeScript** wykorzystane do określenia typów parametrów i struktur danych przekazywanych do komend.
* **Separacja selektorów:** wszystkie selektory użyte w testach zostały wyodrębnione bezpośrednio z drzewa DOM (bazując głównie na unikatowych atrybutach, a nie wygenerowanych ścieżkach) i są przechowywane w osobnym pliku, zgodnie z dobrymi praktykami.
* Dwa tryby uruchamiania testów, w tym **headless**.

## Wymagania wstępne
Aby uruchomić projekt, upewnij się, że masz zainstalowane środowisko [Node.js](https://nodejs.org/).

## Instalacja

1. Pobierz lub sklonuj folder z projektem.
2. Otwórz terminal w głównym katalogu projektu.
3. Zainstaluj wszystkie wymagane zależności za pomocą menedżera pakietów:
   ```bash
   npm install
   ```

## Uruchamianie testów
Projekt posiada zdefiniowane skrypty w pliku `package.json`, ułatwiające uruchamianie testów.

* **Tryb headless**

```bash
npm run test
```

* **Tryb graficzny**

```bash
npm run test:ui
```

## Struktura plików

* `cypress/e2e/automation_exercise.cy.ts` - plik zawierający główny zestaw 10 scenariuszy testowych.
* `cypress/support/selectors.ts` - obiekt agregujący wszystkie selektory.
* `cypress/support/commands.ts` - definicje własnych komend Cypressa.
* `cypress/support/types.ts` - definicje interfejsów TypeScript opisujących struktury danych.

## Screenshot po uruchomieniu testów headless

<img width="742" height="582" alt="image" src="https://github.com/user-attachments/assets/0eb88950-0728-46f8-9b4e-cf57630ee100" />
