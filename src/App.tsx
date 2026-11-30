import { IonApp, IonIcon, IonRouterOutlet, IonTabBar, IonTabButton, IonTabs, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { basketOutline, searchOutline, timeOutline } from 'ionicons/icons';
import { Navigate, Route } from 'react-router-dom';

import { CistellaProvider } from './data/cistellaProvider';
import Cerca from './pages/Cerca';
import Historial from './pages/Historial';
import Llista from './pages/Llista';

import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

import './theme/variables.css';
import './theme/app.css';

setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <CistellaProvider>
      <IonReactRouter>
        <IonTabs>
          <IonRouterOutlet>
            <Route path="/llista" element={<Llista />} />
            <Route path="/cerca" element={<Cerca />} />
            <Route path="/historial" element={<Historial />} />
            <Route path="/" element={<Navigate to="/llista" replace />} />
          </IonRouterOutlet>
          <IonTabBar slot="bottom">
            <IonTabButton tab="llista" href="/llista">
              <IonIcon icon={basketOutline} />
              <span>Llista</span>
            </IonTabButton>
            <IonTabButton tab="cerca" href="/cerca">
              <IonIcon icon={searchOutline} />
              <span>Cerca</span>
            </IonTabButton>
            <IonTabButton tab="historial" href="/historial">
              <IonIcon icon={timeOutline} />
              <span>Historial</span>
            </IonTabButton>
          </IonTabBar>
        </IonTabs>
      </IonReactRouter>
    </CistellaProvider>
  </IonApp>
);

export default App;
