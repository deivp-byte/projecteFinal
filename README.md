# Cistella

Aplicació de compra creada amb Ionic React, TypeScript i Capacitor. Permet
gestionar una llista, cercar aliments al catàleg obert Open Food Facts i revisar
les compres anteriors. També mostra la connexió de xarxa del dispositiu, restringeix la
cerca d'aliments quan no hi ha Internet i manté operativa la llista local. La
interfície és en català i les dades personals es guarden només al dispositiu.

## Funcionalitats natives

- **Haptics** (`@capacitor/haptics`): vibració curta en afegir o completar
  productes.
- **Xarxa** (`@capacitor/network`): consulta l'estat de connexió del dispositiu
  i escolta els canvis entre connexió i desconnexió. Sense Internet, la cerca
  queda desactivada i es poden continuar gestionant productes manualment.

## Requisits

- Node.js i npm.
- Android Studio, Android SDK i Java per preparar l'aplicació Android.

## Instal·lació i execució

Des de la carpeta `projecteFinal`:

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

La variable `VITE_API_URL` del fitxer `.env` selecciona l'entorn de l'API.
`.env.example` conté el valor de staging per a proves. Les consultes de lectura
no necessiten cap clau d'API; en staging s'envia l'autenticació de demostració
`off:off` publicada per Open Food Facts i un `User-Agent` identificatiu. No és
una credencial personal.

Open Food Facts limita les cerques a 10 per minut i no recomana fer
autocompletat. Cistella només consulta quan s'envia el formulari. La cerca per
text disponible és l'endpoint de compatibilitat `/cgi/search.pl`; l'API v2
només ofereix cerca estructurada. Si es canvia a producció, actualitza
`VITE_API_URL` a `https://world.openfoodfacts.org`; el codi omet llavors
l'autenticació de staging. Consulta la
[documentació oficial de l'API](https://openfoodfacts.github.io/documentation/docs/Product-Opener/api/).

## Comprovacions

```powershell
npm run test:unit
npm run lint
npm run build
npm run test:e2e
```

## Android i APK

La carpeta `android/` es crea una sola vegada. Des de l'arrel
`projecteFinal/`, amb Android Studio, el SDK i Java instal·lats:

```powershell
npm run build
npx cap sync android
npx cap open android
```

Android Studio ha d'obrir `projecteFinal/android/` (no `AppTo/` ni el projecte
d'exemple `Ionic/allPlanetsIonic/`). Per veure la interfície de Cistella, executa
el mòdul `app` en un dispositiu o emulador: Android Studio no mostra les
pàgines React a la vista de disseny XML. `npx cap sync android` copia el build
web a `android/app/src/main/assets/public/`; si s'executa Android Studio sense
sincronitzar després de canviar el codi web, pot aparèixer una versió antiga.

Per compilar l'APK des del terminal:

```powershell
Set-Location android
.\gradlew.bat assembleDebug
```

L'APK de depuració queda a
`android\app\build\outputs\apk\debug\app-debug.apk`. També es pot obrir el
projecte amb `npx cap open android` i generar l'APK des d'Android Studio.

Abans de compilar, si Android SDK no està configurat a les variables d'entorn,
es pot indicar la ruta per a la sessió actual de PowerShell:

```powershell
$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
$env:ANDROID_SDK_ROOT = $env:ANDROID_HOME
```

## Captures

Les captures s'han obtingut de la versió actual de l'aplicació a l'emulador.

![Llista de compra amb un producte](docs/captures/android-item.png)

![Cerca real de productes a Open Food Facts](docs/captures/android-search-results.png)

![Historial d'un producte comprat](docs/captures/android-history.png)

![Llista local disponible sense connexió](docs/captures/android-offline.png)

![Cerca desactivada quan no hi ha connexió](docs/captures/android-offline-search.png)

La detecció de xarxa també s'ha comprovat a l'emulador Android desactivant Wi-Fi
i dades mòbils: l'indicador canvia, la cerca queda desactivada i es poden
continuar afegint productes a la llista. Playwright comprova igualment la
desconnexió i la reconnexió.

## Documentació

- [`docs/projecte.md`](docs/projecte.md): funcionament, API, persistència i
  funcionalitats natives.
- [`docs/estructura.md`](docs/estructura.md): responsabilitat de les carpetes
  del projecte.
- [`docs/seguiment.md`](docs/seguiment.md): pla i seguiment de la pràctica.
