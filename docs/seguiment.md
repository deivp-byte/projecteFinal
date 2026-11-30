# Seguiment de la pràctica

## Idea escollida

**Cistella** serà una aplicació mòbil senzilla per crear una llista de la
compra, afegir-hi productes trobats al catàleg i consultar els productes ja
comprats.

- **API:** Open Food Facts, una base de dades pública i gratuïta que no
  requereix cap clau d'API per a consultes de lectura. La resposta del cercador
  per text s'ha comprovat abans d'iniciar la implementació.
- **Cerca:** l'API v2 no permet cerques de text lliure i el cercador per text
  disponible és l'endpoint de compatibilitat `/cgi/search.pl`. Per això la
  cerca s'enviarà només en prémer el botó, mai a cada tecla; es limitaran els
  resultats i les peticions.
- **Entorn:** `.env` i `.env.example` contindran
  `VITE_API_URL=https://world.openfoodfacts.net` per a les proves amb l'entorn
  de staging recomanat per Open Food Facts. No s'hi guardarà cap clau personal.
  S'enviarà el `User-Agent` identificatiu que demana l'API i l'autenticació
  pública de prova `off:off` documentada per al staging; no és una clau d'API.
- **Funcionalitats natives:** Haptics, ja instal·lat al projecte, i consulta
  de connectivitat del dispositiu amb `@capacitor/network`. L'aplicació escolta
  canvis de xarxa, informa quan està fora de línia i conserva l'ús local de la
  llista.
- **Tres vistes:** llista actual, cerca de productes i historial de productes
  comprats.
- **Idioma:** interfície, identificadors i comentaris del codi en català;
  s'utilitzaran els noms que retorni l'API.

La documentació oficial indica que l'API v3 és l'actual, però el cercador de
text lliure continua sent el llegat `/cgi/search.pl`; l'API v2 només permet
cerca estructurada. També fixa un límit de 10 cerques per minut i demana que no
s'utilitzi el cercador com a autocompletat. Es mantindrà una opció per afegir
productes manualment, de manera que la llista continuï funcionant si el servei
no està disponible. Enllaços consultats:
[introducció i límits de l'API](https://openfoodfacts.github.io/documentation/docs/Product-Opener/api/)
i [documentació de cerca](https://openfoodfacts.github.io/documentation/docs/Product-Opener/v2/search/get-search/).

El projecte `allPlanetsIonic` de `C:\Archivos\DAM\mobilsasig\Ionic` s'ha pogut
consultar abans de l'ajust d'estructura. Se n'ha confirmat l'organització
principal en `components/`, `data/`, `pages/`, `theme/` i `types/`. TaskFlow i
practicaHarryPotter no eren accessibles, així que no se n'assumeix cap patró.

## Passos de treball

1. **Revisar el punt de partida i l'enunciat.** Conservar la configuració
   existent d'Ionic React, React Router, TypeScript, Vite i Capacitor. Comparar
   carpetes, noms i lògica amb els exemples de classe accessibles, sense
   introduir patrons més avançats dels necessaris.
2. **Preparar la navegació de les tres vistes.** Ampliar les rutes de
   `src/App.tsx` i crear les pàgines dins `src/pages/`. Fer servir la navegació
   pròpia d'Ionic perquè les vistes de llista, cerca i historial siguin fàcils
   d'accedir.
3. **Connectar Open Food Facts.** Crear `.env` i `.env.example` amb la base
   indicada. Centralitzar la cerca a `src/data/openFoodFacts.ts`, limitar els
   camps i els resultats, enviar la consulta només quan l'usuari la confirmi i
   tractar errors, límits i respostes buides. Fer servir `CapacitorHttp`, que
   ja forma part de `@capacitor/core`, per enviar les capçaleres que demana
   l'API a Android.
4. **Implementar la llista de la compra.** Permetre afegir productes
   manualment, marcar-los com a comprats i retirar-los de la llista. Conservar
   la llista actual i l'historial localment amb `localStorage`, sense afegir
   una base de dades.
5. **Implementar la cerca.** Cercar per text quan l'usuari envia el formulari,
   mostrar un indicador durant la consulta i missatges clars per als estats
   d'error i de cap resultat. Permetre afegir un resultat a la llista actual.
6. **Implementar l'historial.** Mostrar els productes marcats com a comprats i
   permetre tornar-los a afegir a la llista actual.
7. **Afegir les dues interaccions natives.** Fer servir Haptics en una acció
   significativa, com afegir o marcar un producte, i instal·lar
   `@capacitor/network` per detectar la connectivitat de xarxa del dispositiu,
   escoltar-ne els canvis i informar si la cerca en línia està disponible. La
   llista local ha de continuar funcionant sense connexió.
8. **Aplicar un disseny mòbil coherent.** Reutilitzar Ionic i el tema de
   `src/theme/variables.css`; mantenir components petits a `src/components/`,
   espais i botons còmodes per al tacte, tipografia llegible i estats visuals
   consistents. Eliminar els components de plantilla que ja no s'utilitzin.
9. **Documentar el projecte.** Afegir `README.md` amb instal·lació, execució,
   API, plugins i compilació d'Android; crear a `docs/` la documentació del
   projecte i una guia de l'estructura que expliqui les carpetes pròpies i els
   seus punts importants. Mantenir aquest seguiment com a registre dels passos.
10. **Verificar i preparar Android.** Executar les comprovacions disponibles
    del projecte (lint, proves i build web), sincronitzar Capacitor amb
    Android, provar les funcions natives en un dispositiu o emulador i generar
    l'APK instal·lable. Comprovar l'accés de l'APK a l'API i afegir captures
    reals a la documentació quan es puguin obtenir.
11. **Fer una revisió final.** Comprovar que hi ha exactament tres vistes, que
    no queden codi o fitxers de plantilla sense ús, que la cerca no fa
    peticions automàtiques, que la llista funciona sense connexió i que les
    dues funcions natives funcionen a Android.

## Criteris de finalització

- L'aplicació Ionic React té tres vistes i una interfície clara en català.
- La cerca real de productes a Open Food Facts no requereix cap clau d'API,
  respecta els límits publicats i mostra estats de càrrega, error i cap resultat.
- La llista i l'historial persisteixen localment; Haptics i la detecció de
  xarxa estan integrats a Android.
- Les comprovacions del projecte passen, hi ha un APK instal·lable i la
  documentació inclou l'estructura, l'API, els plugins i les instruccions de
  compilació.

## Seguiment final

- [x] Navegació amb les tres vistes de llista, cerca i historial.
- [x] Cerca Open Food Facts amb càrrega, errors, resposta buida i incorporació
  de resultats a la llista.
- [x] Llista i historial persistents al dispositiu, incloent-hi l'ús manual
  sense connexió.
- [x] Haptics i estat de connectivitat amb `@capacitor/network`; la cerca
  requereix xarxa i la gestió local continua disponible fora de línia (canvis
  verificats a Playwright i emulador Android).
- [x] README, documentació del projecte i guia de carpetes; captures reals de
  l'emulador incloses al README.
- [x] Lint, proves unitàries, proves E2E i build web superats; `cap sync` i
  compilació de l'APK de depuració superats; APK instal·lada a l'emulador.
- [x] Cerca real a Open Food Facts provada des de l'aplicació Android.
- [x] Revisió dels fitxers i components de plantilla sense ús.

S'ha ajustat l'estructura principal de Cistella a l'exemple Ionic accessible.
TaskFlow i practicaHarryPotter continuen sense estar disponibles, i no se'ls
atribueixen patrons no verificats.

**Estat:** implementació i verificació completades.

