import { createContext, createStore, useContext } from "solid-js";

type TagStore = {
    tag_logic : string;
    tag_sort  : string;
    tag_list : string[];

}

export function createTagStore() {
    const [appstore, setStore] = createStore<TagStore>({tag_logic: 'AND', tag_sort : 'COUNT', tag_list : [] as string[]});
    return { appstore, setStore };
}

export const TagStoreContext = createContext<ReturnType<typeof createTagStore>>();

export function useTagStore() {
    return useContext(TagStoreContext);
}