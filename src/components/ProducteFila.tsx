import { IonButton, IonIcon, IonItem, IonLabel } from '@ionic/react';
import { addOutline, checkmarkCircleOutline, trashOutline } from 'ionicons/icons';

import type { ProducteCistella, ProducteComprat } from '../types/producte';

interface ProducteFilaProps {
  producte: ProducteCistella | ProducteComprat;
  mode: 'llista' | 'historial';
  enMarcarComprat?: () => void;
  enTornarAfegir?: () => void;
  enEliminar?: () => void;
}

const ProducteFila: React.FC<ProducteFilaProps> = ({ producte, mode, enMarcarComprat, enTornarAfegir, enEliminar }) => (
  <IonItem className="producte-fila" lines="none">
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
      <p className="producte-fila__unitats">
        {producte.unitats} {producte.unitats === 1 ? 'unitat' : 'unitats'}
      </p>
      {'compratEl' in producte && <p>Comprat el {new Date(producte.compratEl).toLocaleDateString('ca-ES')}</p>}
    </IonLabel>
    <div className="producte-fila__accions">
      {mode === 'llista' && enMarcarComprat && (
        <IonButton fill="clear" aria-label={`Marca ${producte.nom} com a comprat`} onClick={enMarcarComprat}>
          <IonIcon slot="icon-only" icon={checkmarkCircleOutline} />
        </IonButton>
      )}
      {mode === 'historial' && enTornarAfegir && (
        <IonButton fill="clear" aria-label={`Torna a afegir ${producte.nom}`} onClick={enTornarAfegir}>
          <IonIcon slot="icon-only" icon={addOutline} />
        </IonButton>
      )}
      {enEliminar && (
        <IonButton fill="clear" color="medium" aria-label={`Elimina ${producte.nom}`} onClick={enEliminar}>
          <IonIcon slot="icon-only" icon={trashOutline} />
        </IonButton>
      )}
    </div>
  </IonItem>
);

export default ProducteFila;
