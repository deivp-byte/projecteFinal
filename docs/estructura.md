# Estructura de carpetes

L'estructura segueix l'exemple `allPlanetsIonic`, consultat a
`C:\Archivos\DAM\mobilsasig\Ionic\allPlanetsIonic`. El seu codi font separa
`components/`, `data/`, `pages/`, `theme/` i `types/`; Cistella manté aquestes
mateixes carpetes principals. La carpeta `data/` de Cistella agrupa també la
persistència compartida, la consulta API i Haptics, perquè l'exemple no té una
carpeta `services/`. Els projectes TaskFlow i practicaHarryPotter continuen
sense estar disponibles en aquesta sessió.

## Carpetes del projecte

- **`.vscode/`** — configuració opcional de l'editor per al projecte.
- **`android/`** — projecte natiu generat per Capacitor amb `npx cap add
  android`. Conté l'aplicació Android, els recursos i la configuració de
  Gradle; no s'han d'editar els fitxers generats de compilació.
- **`docs/`** — documentació del funcionament, les carpetes i el seguiment de
  la pràctica. `docs/captures/` guarda les captures reals de l'emulador
  utilitzades al README.
- **`dist/`** — sortida generada per `npm run build`; Capacitor la copia a
  Android i no s'edita manualment.
- **`e2e/`** — proves d'extrem a extrem de la navegació i les interaccions de
  l'aplicació.
- **`node_modules/`** — dependències instal·lades per npm. És contingut
  generat, no s'edita manualment.
- **`public/`** — recursos estàtics servits tal com són, com la icona i el
  manifest de l'aplicació web.
- **`src/`** — codi de la interfície i de la lògica de l'aplicació.
- **`test-results/`** — resultats generats per Playwright quan s'executen les
  proves d'extrem a extrem.
- **`.git/`** — metadades internes del control de versions; no conté codi de
  l'aplicació.

## Carpetes de `src/`

- **`src/components/`** — peces visuals reutilitzables. `ProducteFila.tsx`
  presenta un producte de la llista o de l'historial.
- **`src/data/`** — dades i lògica compartides: context i persistència de la
  cistella, consulta a Open Food Facts, Haptics i estat de xarxa via
  `@capacitor/network`.
- **`src/pages/`** — les tres vistes principals: `Llista.tsx`, `Cerca.tsx` i
  `Historial.tsx`.
- **`src/types/`** — tipus de producte compartits entre pàgines i components.
- **`src/theme/`** — variables de color i estils globals de la interfície.

## Fitxers principals

- `src/App.tsx`: navegació i configuració inicial d'Ionic.
- `src/main.tsx`: punt d'entrada de React.
- `.env` i `.env.example`: adreça base de l'API; no contenen cap clau personal.
- `capacitor.config.ts`: identificador, nom i directori web que Capacitor
  sincronitza amb Android.
- `package.json`: dependències i ordres de desenvolupament, proves i build.
