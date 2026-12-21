import { Loading } from 'solid-js';
import { Router } from './router';
import {AppStoreProvider} from './store';
import './App.scss';
import Header from '~/components/Header';


export default function App() {
  return (
    <Router>
      {(props) => (
        <AppStoreProvider>
          <Header />
          <Loading fallback={<main>Loading…</main>}>{props.children}</Loading>
        </AppStoreProvider>
      )}
    </Router>
  );
}
