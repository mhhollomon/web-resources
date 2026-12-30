import { query } from "@solidjs/router";
import { createMemo, createSignal, createUniqueId, For, Loading, Show } from "solid-js";
import { BookmarkType } from "~/types";
import CreateDialog from "~/components/CreateDialog";
import EditDialog from "~/components/EditDialog";
import DeleteDialog from "~/components/DeleteDialog";
import SearchInfo from "~/components/SearchInfo";
import { useTagStore, useAdmin } from "~/store";

import Flex from "@styleworks/ui-solid/Flex.tsx";
import Icon from "@styleworks/ui-solid/Icon.tsx";
import IconBtn from "@styleworks/ui-solid/IconBtn.tsx";
import Toggle from "@styleworks/ui-solid/Toggle.tsx";
import { x_circle, box_arrow_up_right } from "@styleworks/ui-solid/icons.tsx";
import { bookmark_matches, ParseError } from "~/utils";


const getBookmarks = query(async (logic : string, tags : string[], version : number) => {
    // Yes, version is not use. Just there to be sure this updates.
    let params = `?logic=${logic}`;
    if (tags.length > 0) {
        params = params + '&tags=' + tags.join(',');
    }
    const response = await fetch(`/api/bookmarks${params}`);
    return (await response.json()) as BookmarkType[];
}, "bookmarks");


export default function Bookmarks() {
    const [bk_sort, set_bk_sort] = createSignal('DATE');
    const [version, set_version] = createSignal(1);
    const [show_url, set_show_url] = createSignal(false);
    const [ search_term, set_search_term ] = createSignal<string | undefined>(undefined);

    const { tag_store, setStore } = useTagStore();
    const { is_admin} = useAdmin();
    const bookmarks = createMemo(() => getBookmarks(tag_store.tag_logic, tag_store.tag_list, version()));

    const date_sort_id = createUniqueId();
    const title_sort_id = createUniqueId();
    const search_id = createUniqueId();

    let search_ref! : HTMLInputElement;

    // Error Dialog
    const [err_data, set_err_data] =
        createSignal<ParseError | undefined>(undefined,  {
                                    ownedWrite: true,
                                    });
    let dialogRef! : HTMLDialogElement;


    function closeDialog() {
        dialogRef.close();
        set_err_data(undefined);
    }

    function openDialog() {
        dialogRef.showModal();
    }



    function filterTag(tag : string) : void {
        // Set the list of tags to filter on when a tag
        // is clicked on in the bookmark list.
        setStore((b) => {
            b.tag_list.length = 0;
            b.tag_list.push(tag);
        })
    }

    async function bookmarkChanged() {
        set_version((d) => d = d+1);
    }

    function setSort(e: Event & {
        currentTarget: HTMLInputElement;
        target: HTMLInputElement;
    }): void {

        if (e.target.checked) {
            const logic = e.target.value.toUpperCase();
            console.log("Setting tag sort to " + logic)
            set_bk_sort(logic);
        }
    }

    function sorted_bookmarks() : BookmarkType[] {
        let filtered = bookmarks();

        const st = search_term();
        if (st !== undefined) {
            try {
                filtered = bookmarks().filter(b => bookmark_matches(b, st));
            } catch (e) {
                if (e instanceof ParseError) {
                    set_err_data(e);
                    openDialog();
                } else
                    throw e
            }
        }
        return filtered.toSorted((a, b) => {
            return ((bk_sort() === 'DATE') ?
                // New stuff on top
                b.date_created.localeCompare(a.date_created) :
                // A-Z
                a.title.toLowerCase().localeCompare(b.title.toLowerCase()));
        });
    }

    function text_type(e : Event & {
    currentTarget: HTMLInputElement;
    target: HTMLInputElement; } ) {

        console.log("search term = ", e.currentTarget.value);
        const term = e.currentTarget.value.trim();
        if (term.length == 0) {
            set_search_term(undefined);
        } else {
            set_search_term(term.toLocaleLowerCase());
        }
    }

    function clear_search() {
        if (search_ref) {
            search_ref.value = '';
            set_search_term(undefined);
            set_err_data(undefined);
        }

    }

    function toggleHandler(new_state : boolean) : void {
        set_show_url(new_state);
    }

    return (<Loading fallback={<div>Loading Bookmarks ...</div>}>
        <div class="w-10 ms-3">
            <Flex dir="row" justify="between" classes="align-items-center">

                <Flex dir="row" gap={2} classes="align-items-center">
                    <div>Sort</div>
                    <div>
                        <input type="radio" class="me-1" name="bk-sort" id={date_sort_id}
                            autocomplete="off"
                            value="DATE"
                            checked={bk_sort() === 'DATE'}
                            onChange={(e) => setSort(e)}
                            />
                        <label for={date_sort_id}>Date</label>
                    </div>
                    <div>
                        <input type="radio" class="me-1" name="bk-sort" id={title_sort_id}
                            autocomplete="off"
                            value="TITLE"
                            checked={bk_sort() === 'TITLE'}
                            onChange={(e) => setSort(e)}
                            />
                        <label for={title_sort_id}>Title</label>
                    </div>
                    <Flex classes="ps-3 align-items-center">
                        <label for={search_id} >Search</label>
                        <SearchInfo />
                        <input type="text" ref={(e) => { search_ref = e}}
                            id={search_id}
                            onChange={(e) => text_type(e)} />
                        <IconBtn icon={x_circle()} classes="bg-inherit" onClick={clear_search} />
                    </Flex>
                    <Toggle state={show_url()} title="Show URL" onStateChange={toggleHandler} />
                </Flex>

                <Show when={is_admin()} fallback={<div style={{'min-height': '40px'}} />}>
                    <Flex>
                        <CreateDialog classes="flex-no-grow" success={bookmarkChanged}/>
                    </Flex>
                </Show>
            </Flex>


            <For each={sorted_bookmarks()}
                    fallback={<div class="fs-3">No items found</div>}>
                {(bookmark) => <div class="card mt-1">
                    <div class="card-img-top px-3 pt-2 position-relative">
                        <Flex classes="justify-content-between">
                        <a class="card-title fs-4 pb-0 mb-0" target="_blank"
                                href={bookmark.url}>
                            {bookmark.title}
                            <Icon icon={box_arrow_up_right()}
                                size="0.75rem" classes="ms-2"/>
                        </a>
                        <Show when={is_admin()}>
                            <div>
                                <EditDialog bookmark={bookmark} success={bookmarkChanged} />
                                <DeleteDialog bookmark={bookmark} success={bookmarkChanged}/>
                            </div>
                        </Show>
                        </Flex>
                        <Show when={show_url()}>
                            <a class="card-subtitle mb-2 text-muted italic" target="_blank"
                                href={bookmark.url}>{bookmark.url}</a>
                        </Show>
                    </div>
                    <div class="card-body pb-0">
                        <p class="card-text" innerHTML={bookmark.description} />
                        <p class="mb-0 ps-2">

                            <For each={bookmark.tags}>
                                {(tag) => <a class="tag-link me-2 cursor-arrow"
                                    onClick={() => filterTag(tag)}>{tag}</a>}
                            </For>

                            <Show when={is_admin()}>
                                <span class="italic txt-muted fs-6">({bookmark.date_created.substring(0, 19)})</span>
                            </Show>
                        </p>
                    </div>
                </div>}
            </For>

        </div>
        {/* Dialog for handling search errors */}
        <dialog class="float-dialog" ref={(e) => {dialogRef = e}} onClose={closeDialog}>
            <header class="d-flex flex-dir-row justify-content-between">
                <span class="fs-3 normal">Search Error!</span>
                <IconBtn variant="danger" icon={x_circle()}
                    onClick={closeDialog} />
            </header>
            <main class="mt-2">
                <p>{err_data()?.message}</p>
                {search_term()?.substring(0, err_data()?.position)}
                <span class="bg-error">{search_term()?.at(err_data()?.position || 0)}</span>
                {search_term()?.substring((err_data()?.position || 0)+1)}
            </main>

        </dialog>

    </Loading>);
}