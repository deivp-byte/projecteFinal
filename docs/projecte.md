# Documentació del projecte

## Què fa l'aplicació

Cistella és una llista de la compra local amb tres vistes:

1. **Llista:** afegir productes manualment, marcar-los com a comprats i
   eliminar elements.
2. **Cerca:** consultar aliments a Open Food Facts i afegir un resultat a la
   llista actual.
3. **Historial:** veure les compres fetes i tornar a afegir un producte o
   eliminar-lo del registre.

La llista i l'historial es desen a `localStorage`; no s'envien a cap servei.
Afegir productes manualment permet continuar fent servir la llista si no hi ha
connexió.

Un indicador a les tres vistes reflecteix la connexió real del dispositiu. Si
no hi ha Internet, la cerca de productes s'avisa i queda desactivada, però les
accions de la llista i de l'historial continuen disponibles.

## API

La cerca s'implementa a `src/data/openFoodFacts.ts`. El valor
`VITE_API_URL` es llegeix de `.env`; `.env.example` documenta la configuració
necessària. L'aplicació no fa servir cap clau d'API.

Open Food Facts manté l'API v3 com a versió actual, però la cerca de text lliure
continua disponible a l'endpoint de compatibilitat `/cgi/search.pl`. L'API v2
és de cerca estructurada i no substitueix la cerca per text lliure. Per reduir
peticions, la consulta es fa quan l'usuari envia el formulari, es limita a vuit
resultats i es mostren càrrega, errors i resultats buits.

En staging, el client inclou el `User-Agent` identificatiu i l'autenticació
pública de demostració `off:off` documentada per Open Food Facts. En
configurar `VITE_API_URL=https://world.openfoodfacts.org`, el codi no envia
aquesta autenticació. La base de dades és aportada per la comunitat; els noms,
marques i imatges poden faltar o ser inexactes.

## Funcions natives

- **Haptics:** feedback lleuger en afegir o completar una compra i en recuperar
  un producte de l'historial. El plugin ja venia instal·lat al starter.
- **Xarxa:** `@capacitor/network` consulta la connectivitat i escolta els
  esdeveniments natius de canvi de connexió; l'estat es mostra a la interfície i
  condiciona la cerca en línia.

La transició de connexió i desconnexió es prova amb Playwright i a l'emulador
Android, on desactivar Wi-Fi i dades mòbils canvia l'indicador, bloqueja la
cerca i manté la llista operativa.

## Estructura i manteniment

Els tipus compartits dels productes són a `src/types/producte.ts`; el context
de `src/data/cistellaContext.ts` i `src/data/cistellaProvider.tsx` mantenen la
llista i l'historial. Les pàgines es troben a `src/pages/`, el component
reutilitzat de fila a `src/components/`, i les peticions i Haptics a
`src/data/`. Per més
detalls, consulta [`estructura.md`](estructura.md).

## Comprovacions i compilació

Des de la carpeta del projecte:

```powershell
npm run test:unit
npm run lint
npm run build
npm run test:e2e
```

Per generar una APK de depuració cal tenir Android Studio, el SDK i Java
configurats. Executa `npx cap add android` una vegada, després `npm run build`,
`npx cap sync android` i `.\gradlew.bat assembleDebug` des de `android/`. La
sortida és `android\app\build\outputs\apk\debug\app-debug.apk`.
