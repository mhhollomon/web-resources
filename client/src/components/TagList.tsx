import { useTagStore } from "~/store";
import { query } from "@solidjs/router";
import { createMemo, For, Loading } from "solid-js";

type Tag = { id: number, name: string; count: number }

const getTags = query(async () => {
    const response = await fetch(`/api/tags`);
    return (await response.json()) as Tag[];
}, "tags");

export default function TagList() {
    const { tag_store, setStore } = useTagStore()
    const tags = createMemo(() => getTags());

    function sorted_tags() : Tag[] {
        return tags().toSorted(
            // DESC for count but ASC for name
            (a,b) => tag_store.tag_sort === 'COUNT' ? b.count - a.count : a.name.localeCompare(b.name)
        );
    }

    return <Loading fallback={<div>Loading Tags ...</div>}>
        <div>tag count = {tag_store.tag_list.length}</div>
        <For each={sorted_tags()}
        fallback={<div>No tags</div>}>
            {(tag) => <div class="me-1 mb-1 py-1 list-group-item list-group-item-action alternating-tag-list tag-item"
            >
                <input type="checkbox" class="ms-3 me-2" id="`btn-check-${tag.id}`"
                    value={tag.name} autocomplete="off"
                    checked={tag_store.tag_list.includes(tag.name)}
                    onChange={(e) => {
                        setStore((b) => {
                            if (e.target.checked) {
                                b.tag_list.push(tag.name);
                            } else {
                                const index = b.tag_list.indexOf(tag.name);
                                if (index !== -1) {
                                    b.tag_list.splice(index, 1);
                                }
                            }
                        })
                    }} />
                <label for="`btn-check-${tag.id}`">{`${tag.name} (${tag.count})`}</label>
            </div>}

        </For>
    </Loading>
}