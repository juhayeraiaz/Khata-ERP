import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useParams } from 'react-router-dom';
import Shell from './components/Shell';
import { Toaster } from './components/Toaster';
import { SCREENS } from './data/roles';
import { useErp } from './lib/context';
import Bills from './screens/Bills';
import Bookings from './screens/Bookings';
import Fields from './screens/Fields';
import FrontDesk from './screens/FrontDesk';
import Housekeeping from './screens/Housekeeping';
import NightAudit from './screens/NightAudit';
import Outside from './screens/Outside';
import Overview from './screens/Overview';
import Problems from './screens/Problems';
import Reports from './screens/Reports';
import Research from './screens/Research';
import Restaurant from './screens/Restaurant';
import Rooms from './screens/Rooms';
import Staff from './screens/Staff';
import Start from './screens/Start';
import Store from './screens/Store';

const VIEWS = {
  desk: FrontDesk, bookings: Bookings, rooms: Rooms, bills: Bills, housekeeping: Housekeeping, restaurant: Restaurant, store: Store,
  audit: NightAudit, staff: Staff, overview: Overview, outside: Outside, reports: Reports, fields: Fields, problems: Problems, research: Research,
};

function Page({ missing = false }) {
  const { screen } = useParams();
  const { lang, t } = useErp();
  const known = !missing && (!screen || Object.hasOwn(VIEWS, screen));

  const title = known && screen ? `${t(SCREENS[screen].name)} | Khata` : t('Khata, hotel ERP');

  useEffect(() => {
    document.title = title;
    document.documentElement.lang = lang;
  }, [title, lang]);

  useEffect(() => {
    // Braces matter: newer browsers return a promise here, which React would take for a clean-up.
    window.scrollTo(0, 0);
  }, [screen]);

  if (!known)
    return (
      <main id="main" className="k-main">
        <h1>{t('Page not found')}</h1>
        <p>
          <Link to="/" className="k-link">
            {t('Go to the start page')}
          </Link>
        </p>
      </main>
    );
  if (!screen)
    return <Start />;
  const View = VIEWS[screen];
  return (
    <Shell screen={screen}>
      <View key={screen} />
    </Shell>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="erp">
        <Routes>
          <Route path="/:screen?" element={<Page />} />
          <Route path="*" element={<Page missing />} />
        </Routes>
        <Toaster />
      </div>
    </BrowserRouter>
  );
}
