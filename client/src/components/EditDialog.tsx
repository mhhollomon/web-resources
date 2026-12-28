import { createSignal, createUniqueId, Show } from "solid-js";

import { pencil} from "@styleworks/ui-solid/icons.tsx"
import IconBtn from "@styleworks/ui-solid/IconBtn.tsx";
import { BookmarkType } from "~/types";
import { concat, diff } from "radashi";
import { tag_string_to_list } from "~/utils"

type EditDialogProps = {
    bookmark : BookmarkType;
    classes? : string | string[];
    success? : () => void;
}

export default function EditDialog({classes, bookmark, success} : EditDialogProps) {
    const [message, set_message] = createSignal<string|undefined>(undefined);

    let dialogRef!: HTMLDialogElement;

    function closeDialog(e: HTMLDialogElement) {
        e.close();
    }

    function openDialog(e: HTMLDialogElement) {
        e.showModal();
    }

    async function handleSubmit(event : any) {

        event.preventDefault();

        // make sure the controls have a name attribute set.
        const form_data = new FormData(event.currentTarget);

        let data : {[k: string]: any} = {};

        const new_url = (form_data.get('url') as string).trim();
        if (new_url && new_url !== bookmark.url) {
            data.url = new_url;
        }

        const new_title = (form_data.get('title') as string).trim();
        if (new_title && new_title !== bookmark.title) {
            data.title = new_title;
        }


        const new_description = (form_data.get('description') as string).trim();
        if (new_description && new_description !== bookmark.description) {
            data.description = new_description;
        }

        const tag_list = tag_string_to_list(form_data.get('tags') as string);
        const old_tags = bookmark.tags;

        console.log("New Tag List = ", tag_list);
        console.log("Old Tag List = ", old_tags);

        if ((tag_list.length !== old_tags.length) || diff(tag_list, old_tags).length > 0) {
            data.tags = tag_list;
        }

        console.log("final data for edit -- ", data);

        const response = await fetch(`/api/admin/bookmark/${bookmark.id}`, {
            method: 'PATCH',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });

        if (response.ok) {
            closeDialog(dialogRef);
            set_message(undefined);
            if (success) success();
        } else {
            let text = response.statusText;
            try {
                const body = await response.json();
                console.log("full body = ", body);
                text = body.detail;
            } catch {
                console.log("Got a exception parsing response jason");
            }

            set_message("Edit failed : " + text);
        }

    }

    const url_id = createUniqueId();
    const title_id = createUniqueId();
    const description_id = createUniqueId();
    const tag_id = createUniqueId();

    const class_list = concat("d-inline-flex", classes);

    return (<>
        <IconBtn icon={pencil()} classes={class_list}
            onClick={() => openDialog(dialogRef)} />
        <dialog class="float-dialog" ref={(e) => (dialogRef = e)}
                onClose={() => closeDialog(dialogRef)}>
            <header><span class="fs-3 normal">Edit Bookmark</span></header>
            <Show when={message()} keyed>
                {(m) => <div class="vrnt-danger">{m}</div>}
            </Show>
            <form name="create-form" class="form-root" onSubmit={(e) => handleSubmit(e)}>
                <div class="form-field">
                    <label for={url_id}>URL</label>
                    <input type="url" id={url_id} name="url" value={bookmark.url} />
                </div>
                <div class="form-field">
                    <label for={title_id}>Title*</label>
                    <input type="text" id={title_id} name="title" value={bookmark.title} />
                </div>
                <div class="form-field">
                    <label for={description_id}>Description*</label>
                    <textarea rows={3} id={description_id} name="description" value={bookmark.description} />
                </div>
                <div class="form-field">
                    <label for={tag_id}>Tags</label>
                    <input type="text" id={tag_id} name="tags" value={bookmark.tags.join(",")} />
                </div>
                <button class="btn vrnt-brand" type="submit">
                    Submit
                </button>
            </form>
        </dialog>

    </>);
}