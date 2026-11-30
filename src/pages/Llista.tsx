import {
  IonButton,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonList,
  IonPage,
  IonTitle,
  IonToast,
  IonToolbar,
} from '@ionic/react';
import { useState, type FormEvent } from 'react';

import EstatConnexio from '../components/EstatConnexio';
import ProducteFila from '../components/ProducteFila';
import { useCistella } from '../data/cistellaContext';
import { activarHaptics } from '../data/haptics';

const Llista: React.FC = () => {
  const { productes, afegirProducte, marcarComprat, eliminarProducte } = useCistella();
  const [nomNou, setNomNou] = useState('');
  const [toast, setToast] = useState('');

  const afegirManualment = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nom = nomNou.trim();

    if (!nom) {
      return;
    }

    afegirProducte({
      codi: '',
      nom,
      marca: '',
      quantitat: '',
      imatge: '',
      unitats: 1,
    });
    setNomNou('');
    setToast(`${nom} s’ha afegit a la llista.`);
    activarHaptics();
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Cistella</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <main className="vista-contenidor">
          <EstatConnexio />
          <section className="presentacio">
            <p className="presentacio__etiqueta">La compra, ben organitzada</p>
            <h1>Què falta a casa?</h1>
            <p>Afegeix productes a mà o cerca’ls al catàleg.</p>
          </section>

          <form className="formulari-afegir" onSubmit={afegirManualment}>
            <IonItem className="camp-producte" lines="none">
              <IonInput
                label="Producte"
                labelPlacement="stacked"
                placeholder="Ex.: pa, pomes..."
                value={nomNou}
                maxlength={80}
                onIonInput={(event) => setNomNou(event.detail.value ?? '')}
              />
            </IonItem>
            <IonButton type="submit" className="boto-afegir" aria-label="Afegeix producte">
              Afegeix
            </IonButton>
          </form>

          <div className="titol-seccio">
            <div>
              <h2>La teva llista</h2>
              <p>
                {productes.length} {productes.length === 1 ? 'producte pendent' : 'productes pendents'}
              </p>
            </div>
          </div>

          {productes.length === 0 ? (
            <section className="estat-buit">
              <span className="estat-buit__icona" aria-hidden="true">
                🧺
              </span>
              <h3>La cistella és buida</h3>
              <p>Afegeix el primer producte i comença la llista.</p>
            </section>
          ) : (
            <IonList className="llista-productes">
              {productes.map((producte) => (
                <ProducteFila
                  key={producte.id}
                  producte={producte}
                  mode="llista"
                  enMarcarComprat={() => {
                    marcarComprat(producte.id);
                    setToast(`${producte.nom} marcat com a comprat.`);
                    activarHaptics();
                  }}
                  enEliminar={() => eliminarProducte(producte.id)}
                />
              ))}
            </IonList>
          )}
        </main>
        <IonToast isOpen={Boolean(toast)} message={toast} duration={2200} onDidDismiss={() => setToast('')} />
      </IonContent>
    </IonPage>
  );
};

export default Llista;
