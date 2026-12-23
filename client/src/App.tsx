import { Router } from './router';
import { TagStoreContext, createTagStore } from './store';
import './App.scss';
import Header from '~/components/Header';
import Footer from '~/components/Footer';


export default function App() {
    return (
        <Router>
            {(props) => (<>
                <TagStoreContext value={createTagStore()}>
                    <Header />
                    {props.children}
                    <Footer />
                </TagStoreContext>
            </>)}
        </Router>
    );
}
