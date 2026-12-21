import { Loading } from 'solid-js';
import { Router } from './router';
import { AppStoreProvider } from './store';
import './App.scss';
import Header from '~/components/Header';
import Footer from '~/components/Footer';


export default function App() {
    return (
        <Router>
            {(props) => (<>
                <AppStoreProvider>
                    <Header />
                    <Loading fallback={<main>Loading…</main>}>{props.children}</Loading>
                    <Footer />
                </AppStoreProvider>
            </>)}
        </Router>
    );
}
