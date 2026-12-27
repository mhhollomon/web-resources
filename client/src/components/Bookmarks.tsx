import { query } from "@solidjs/router";
import { createMemo, For, Loading, Show } from "solid-js";
import CreateDialog from "~/components/CreateDialog";
import { useTagStore, useAdmin } from "~/store";

import { pencil } from "@styleworks/ui-solid/icons.tsx";
import IconBtn from "@styleworks/ui-solid/IconBtn.tsx";
import Flex from "@styleworks/ui-solid/Flex.tsx";
import DeleteDialog from "~/components/DeleteDialog";
import { BookmarkType } from "~/types";


const getBookmarks = query(async (logic : string, tags : string[]) => {
    let params = `?logic=${logic}`;
    if (tags.length > 0) {
        params = params + '&tags=' + tags.join(',');
    }
    const response = await fetch(`/api/bookmarks${params}`);
    return (await response.json()) as BookmarkType[];
}, "bookmarks");


export default function Bookmarks() {
    const { tag_store, setStore } = useTagStore();
    const { is_admin} = useAdmin();
    const bookmarks = createMemo(() => getBookmarks(tag_store.tag_logic, tag_store.tag_list));

    function filterTag(tag : string) : void {
        setStore((b) => {
            b.tag_list.length = 0;
            b.tag_list.push(tag);
        })
    }

    return (<Loading fallback={<div>Loading Bookmarks ...</div>}>
        <div class="w-9 ms-3">
            <Show when={is_admin()}>
                <Flex  dir="row-reverse">
                    <CreateDialog classes="flex-no-grow" />
                </Flex>
            </Show>

            <For each={bookmarks()}>
                {(bookmark) => <div class="card mt-1">
                    <div class="card-img-top px-3 pt-2 position-relative">
                        <Flex classes="justify-content-between">
                        <p class="card-title fs-4 pb-0 mb-0" >{bookmark.title}</p>
                        <Show when={is_admin()}>
                            <div>
                                <DeleteDialog bookmark={bookmark} />
                                <IconBtn classes="d-inline-block" icon={pencil()} />
                            </div>
                        </Show>
                        </Flex>
                        <a class="card-subtitle mb-2 text-muted italic" target="_blank"
                            href={bookmark.url}>{bookmark.url}</a>
                    </div>
                    <div class="card-body pb-0">
                        <p class="card-text" innerHTML={bookmark.description} />
                        <p class="mb-0 ps-2">

                            <For each={bookmark.tags}>
                                {(tag) => <a class="tag-link text-black txt-muted italic me-2 cursor-arrow"
                                    onClick={() => filterTag(tag)}>{tag}</a>}
                            </For>

                        </p>
                    </div>
                </div>}
            </For>

        </div>

    </Loading>);
}