import { action, createContext, createStore, useContext } from "solid-js";
import { Bookmark } from "~/types";

type TagStore = {
    tag_logic : string;
    tag_sort  : string;
    tag_list : string[];

}

export function createTagStore() {
    const [tag_store, setStore] = createStore<TagStore>({tag_logic: 'AND', tag_sort : 'COUNT', tag_list : [] as string[]});


    return { tag_store, setStore };
}

export const TagStoreContext = createContext<ReturnType<typeof createTagStore>>();

export function useTagStore() {
    return useContext(TagStoreContext);
}

//============================================================

type AdminStore = {
    admin_mode : boolean;
}

export function createAdminStore() {
    const [admin_store, set_admin] = createStore<AdminStore>(
        async () => {
            const r = await fetch("/api/is_admin").then((r)=> r.json());
            console.log("fetching is_admin --- ", r);
            return r as AdminStore;
        }
    )

    function is_admin() {
        return admin_store.admin_mode;
    }

    function set_admin_mode(mode : boolean) {
        set_admin((d) => { d.admin_mode = mode });
    }

    return { is_admin, set_admin_mode };
}

export const AdminContext = createContext<ReturnType<typeof createAdminStore>>();

export function useAdmin() {
    return useContext(AdminContext);
}
