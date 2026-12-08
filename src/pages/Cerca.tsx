import {
  IonButton,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonProgressBar,
  IonTitle,
  IonToast,
  IonToolbar,
} from '@ionic/react';
import { addOutline, searchOutline } from 'ionicons/icons';
import { useState, type FormEvent } from 'react';

import EstatConnexio from '../components/EstatConnexio';
import { useCistella } from '../data/cistellaContext';
import { activarHaptics } from '../data/haptics';
import { cercarProductesAPI } from '../data/openFoodFacts';
import type { ProducteNou } from '../types/producte';

const Cerca: React.FC = () => {
  const { afegirProducte, connectat } = useCistella();
  const [consulta, setConsulta] = useState('');
  const [resultats, setResultats] = useState<ProducteNou[]>([]);
  const [carregant, setCarregant] = useState(false);
  const [cercaFeta, setCercaFeta] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  const cercar = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const terme = consulta.trim();

    if (!terme) {
      setError('Escriu el nom d’un producte per cercar.');
      setResultats([]);
      setCercaFeta(true);
      return;
    }

    if (connectat !== true) {
      setError(
        connectat === false
          ? 'No hi ha connexió de xarxa. Connecta’t per cercar productes.'
          : 'Espera que comprovem la connexió abans de cercar.',
      );
      setResultats([]);
      setCercaFeta(true);
      return;
    }

    setCarregant(true);
    setCercaFeta(true);
    setError('');
    setResultats([]);

    try {
      setResultats(await cercarProductesAPI(terme));
    } catch (error) {
      console.error('No s’ha pogut cercar a Open Food Facts.', error);
      setError(
        error instanceof Error && error.message.startsWith('Open Food Facts ha respost')
          ? error.message
          : error instanceof Error && error.message.includes('límit temporal')
            ? error.message
            : error instanceof Error && error.message.includes('autenticació')
              ? error.message
              : 'No s’ha pogut connectar amb Open Food Facts. Comprova la connexió i torna-ho a provar.',
      );
    } finally {
      setCarregant(false);
    }
  };

  const afegirResultat = (producte: ProducteNou) => {
    afegirProducte(producte);
    setToast(`${producte.nom} afegit a la llista.`);
    activarHaptics();
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Cerca productes</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <main className="vista-contenidor">
          <EstatConnexio />
          <section className="presentacio presentacio--compacta">
            <p className="presentacio__etiqueta">Catàleg obert</p>
            <h1>Troba el que busques</h1>
            <p>Cerca aliments i afegeix-los directament a la cistella.</p>
          </section>

          <form className="formulari-cerca" onSubmit={cercar} aria-busy={carregant}>
            <IonItem className="camp-producte" lines="none">
              <IonInput
                label="Nom del producte"
                labelPlacement="stacked"
                aria-describedby="ajuda-cerca"
                placeholder="Ex.: llet, arròs..."
                value={consulta}
                maxlength={60}
                onIonInput={(event) => setConsulta(event.detail.value ?? '')}
              />
            </IonItem>
            <IonButton type="submit" expand="block" disabled={carregant || connectat !== true}>
              <IonIcon slot="start" icon={searchOutline} />
              Cerca
            </IonButton>
          </form>
          <span id="ajuda-cerca" className="sr-only">
            Escriu un aliment i prem Cerca per consultar el catàleg.
          </span>

          {connectat === false && (
            <p className="missatge-xarxa" role="status">
              La cerca necessita Internet. Pots afegir productes manualment des de la llista.
            </p>
          )}

          {carregant && (
            <div className="estat-carrega" role="status" aria-live="polite">
              <IonProgressBar type="indeterminate" aria-label="Cercant productes" />
              <p>Buscant productes...</p>
            </div>
          )}

          {error && (
            <p className="missatge-error" role="alert">
              {error}
            </p>
          )}

          {cercaFeta && !carregant && !error && resultats.length === 0 && (
            <section className="estat-buit">
              <span className="estat-buit__icona" aria-hidden="true">
                🔎
              </span>
              <h2>No hem trobat cap producte</h2>
              <p>Prova amb un altre nom o afegeix-lo manualment a la llista.</p>
            </section>
          )}

          {resultats.length > 0 && (
            <>
              <div className="titol-seccio">
                <div>
                  <h2>Resultats</h2>
                  <p role="status" aria-live="polite">
                    {resultats.length} {resultats.length === 1 ? 'producte trobat' : 'productes trobats'}
                  </p>
                </div>
              </div>
              <IonList className="llista-productes">
                {resultats.map((producte, index) => (
                  <IonItem className="producte-fila" lines="none" key={`${producte.codi || producte.nom}-${index}`}>
                    {producte.imatge ? (
                      <img className="producte-fila__imatge" src={producte.imatge} alt="" />
                    ) : (
                      <div className="producte-fila__imatge producte-fila__imatge--buit" aria-hidden="true">
                        🛒
                      </div>
                    )}
                    <IonLabel>
                      <h2>{producte.nom}</h2>
                      <p>
                        {producte.marca || 'Sense marca'}
                        {producte.quantitat ? ` · ${producte.quantitat}` : ''}
                      </p>
                    </IonLabel>
                    <IonButton
                      fill="clear"
                      aria-label={`Afegeix ${producte.nom}`}
                      onClick={() => afegirResultat(producte)}
                    >
                      <IonIcon slot="icon-only" icon={addOutline} />
                    </IonButton>
                  </IonItem>
                ))}
              </IonList>
            </>
          )}
        </main>
        <IonToast isOpen={Boolean(toast)} message={toast} duration={1800} onDidDismiss={() => setToast('')} />
      </IonContent>
    </IonPage>
  );
};

export default Cerca;
