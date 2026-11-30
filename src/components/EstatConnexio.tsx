import { IonIcon } from '@ionic/react';
import { cloudOfflineOutline, wifiOutline } from 'ionicons/icons';

import { useCistella } from '../data/cistellaContext';

const EstatConnexio: React.FC = () => {
  const { connectat } = useCistella();
  const missatge =
    connectat === null
      ? 'Comprovant la connexió...'
      : connectat
        ? 'Connexió de xarxa disponible'
        : 'Sense connexió de xarxa. La llista local continua disponible.';

  return (
    <div
      className={`estat-connexio ${connectat === false ? 'estat-connexio--offline' : ''}`}
      role="status"
      aria-live="polite"
    >
      <IonIcon icon={connectat === false ? cloudOfflineOutline : wifiOutline} aria-hidden="true" />
      <span>{missatge}</span>
    </div>
  );
};

export default EstatConnexio;
