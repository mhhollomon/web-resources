import { Router } from './router';
import { TagStoreContext, createTagStore } from './store';
import { AdminContext, createAdminStore } from './store';
import './App.scss';
import Header from '~/components/Header';
import Footer from '~/components/Footer';
import { Loading } from 'solid-js';


export default function App() {
    return (
        <Router>
            {(props) => (<>
                <Loading>
                <TagStoreContext value={createTagStore()}>
                <AdminContext value={createAdminStore()}>
                    <Header />
                    {props.children}
                    <Footer />
                </AdminContext>
                </TagStoreContext>
                </Loading>
            </>)}
        </Router>
    );
}
