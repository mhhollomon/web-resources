import { createContext, createStore, useContext, type ParentProps } from "solid-js";

type AppStore = {
    tag_logic : string;
    tag_sort  : string;
    tag_list : string[];

}

function createAppStore() {
    const [appstore, setStore] = createStore({tag_logic: 'AND', tag_sort : 'COUNT', tag_list : [] as string[]});
    return { appstore, setStore };
}

const AppStoreContext = createContext<ReturnType<typeof createAppStore>>();

export function AppStoreProvider(props: ParentProps) {
    return <AppStoreContext value={createAppStore()}>{props.children}</AppStoreContext>;
}

export function useAppStore() {
    return useContext(AppStoreContext);
}