import { createSignal, createUniqueId, Show } from "solid-js";

import { plus_lg as plus_icon } from "@styleworks/ui-solid/icons.tsx"
import IconBtn from "@styleworks/ui-solid/IconBtn.tsx";

type CreateDialogProps = {
    classes? : string | string[];
}

export default function CreateDialog({classes} : CreateDialogProps) {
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

        const tag_string : string | null = form_data.get('tags') as string;
        console.log("tag_string = ", tag_string);
        let tag_list : string [] = [];
        if (tag_string) {
            // clean up the tags
            console.log("Cleaning up tags");
            const tag_set = new Set(tag_string.split(/\s*,\s*/));
            if (tag_set) {
                tag_list = [...tag_set].filter(t => t !== undefined)
                        .map(t => t.trim())
                        .filter(t => t.length > 0);
            }
        }

        console.log("tag_list = ", tag_list);

        form_data.set('tags', tag_list.join(","));

        console.log("Creation2 data -- ");
        form_data.forEach((v, k) => {
            console.log("--- ", k, " = ", v);
        });

        let data : any = {
            url : (form_data.get('url') as string).trim(),
            title : (form_data.get('title') as string).trim(),
            description : (form_data.get('description') as string).trim(),
        };

        if (tag_list.length > 0) {
            data = {...data, tags : tag_list };

        }

        console.log("final data for create -- ", data);

        const response = await fetch('/api/admin/bookmark', {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });

        if (response.ok) {
            closeDialog(dialogRef);
        } else {
            set_message("Create didn't happen : " + response.statusText);
        }

    }

    const url_id = createUniqueId();
    const title_id = createUniqueId();
    const description_id = createUniqueId();
    const tag_id = createUniqueId();


    return (<>
        <IconBtn icon={plus_icon()} classes={classes} variant="brand"
            text="New Resource"
            onClick={() => openDialog(dialogRef)} />
        <dialog class="float-dialog" ref={(e) => (dialogRef = e)}
                onClose={() => closeDialog(dialogRef)}>
            <header><span class="fs-3 normal">Create Bookmark</span></header>
            <Show when={message()} keyed>
                {(m) => <div class="vrnt-danger">{m}</div>}
            </Show>
            <form name="create-form" class="form-root" onSubmit={(e) => handleSubmit(e)}>
                <div class="form-field">
                    <label for={url_id}>URL*</label>
                    <input type="url" id={url_id} name="url" required placeholder='URL' />
                </div>
                <div class="form-field">
                    <label for={title_id}>Title*</label>
                    <input type="text" id={title_id} name="title" required placeholder='Title' />
                </div>
                <div class="form-field">
                    <label for={description_id}>Description*</label>
                    <textarea rows={3} id={description_id} name="description" required placeholder='Description (html allowed)' />
                </div>
                <div class="form-field">
                    <label for={tag_id}>Tags</label>
                    <input type="text" id={tag_id} name="tags" required placeholder='Tags (comma separated)' />
                </div>
                <button class="btn vrnt-brand" type="submit">
                    Submit
                </button>
            </form>
        </dialog>

    </>);
}