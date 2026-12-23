import { action, createContext, createStore, useContext } from "solid-js";

type TagStore = {
    tag_logic : string;
    tag_sort  : string;
    tag_list : string[];
    is_admin : boolean;

}

export function createTagStore() {
    const [appstore, setStore] = createStore<TagStore>({tag_logic: 'AND', tag_sort : 'COUNT', tag_list : [] as string[], is_admin : false});

    function setIsAdmin(state : boolean) {
        setStore((b) => {b.is_admin = state})
    }


    return { appstore, setStore, setIsAdmin };
}

export const TagStoreContext = createContext<ReturnType<typeof createTagStore>>();

export function useTagStore() {
    return useContext(TagStoreContext);
}