import { IonContent, IonHeader, IonList, IonPage, IonTitle, IonToolbar } from '@ionic/react';

import EstatConnexio from '../components/EstatConnexio';
import ProducteFila from '../components/ProducteFila';
import { useCistella } from '../data/cistellaContext';
import { activarHaptics } from '../data/haptics';

const Historial: React.FC = () => {
  const { historial, tornarAfegir, eliminarDeHistorial } = useCistella();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Historial</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <main className="vista-contenidor">
          <EstatConnexio />
          <section className="presentacio presentacio--compacta">
            <p className="presentacio__etiqueta">Les compres fetes</p>
            <h1>Historial</h1>
            <p>Recupera un producte o esborra’l del registre.</p>
          </section>

          {historial.length === 0 ? (
            <section className="estat-buit">
              <span className="estat-buit__icona" aria-hidden="true">
                ✅
              </span>
              <h2>Encara no hi ha compres</h2>
              <p>Els productes que marquis com a comprats apareixeran aquí.</p>
            </section>
          ) : (
            <IonList className="llista-productes">
              {historial.map((producte) => (
                <ProducteFila
                  key={producte.id}
                  producte={producte}
                  mode="historial"
                  enTornarAfegir={() => {
                    tornarAfegir(producte);
                    activarHaptics();
                  }}
                  enEliminar={() => eliminarDeHistorial(producte.id)}
                />
              ))}
            </IonList>
          )}
        </main>
      </IonContent>
    </IonPage>
  );
};

export default Historial;
