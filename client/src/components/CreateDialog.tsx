import { createSignal, createUniqueId, Show } from "solid-js";
import { tag_string_to_list } from "~/utils";
import { plus_lg as plus_icon, x_circle } from "@styleworks/ui-solid/icons.tsx"
import IconBtn from "@styleworks/ui-solid/IconBtn.tsx";

type CreateDialogProps = {
    classes? : string | string[];
    success? : () => void;
}

export default function CreateDialog({classes, success} : CreateDialogProps) {
    const [message, set_message] = createSignal<string|undefined>(undefined);

    let dialogRef!: HTMLDialogElement;

    function closeDialog() {
        dialogRef.close();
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
        const tag_list : string [] = tag_string_to_list(form_data.get('tags') as string);


        console.log("Creation2 data -- ");
        form_data.forEach((v, k) => {
            console.log("--- ", k, " = ", v);
        });

        let data : any = {
            url : (form_data.get('url') as string).trim(),
            title : (form_data.get('title') as string).trim(),
            description : (form_data.get('description') as string).trim(),
            tags : tag_list // Yes, it is fine if it is empty.
        };

        console.log("final data for create -- ", data);

        const response = await fetch('/api/admin/bookmark', {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });

        if (response.ok) {
            closeDialog();
            // make sure any message is cleared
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

            set_message("Create failed : " + text);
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
                onClose={closeDialog}>
            <header class="d-flex flex-dir-row justify-content-between">
                <span class="fs-3 normal">Create Bookmark</span>
                <IconBtn variant="danger" icon={x_circle()}
                    onClick={closeDialog} />
            </header>
            <Show when={message()} keyed>
                {(m) => <div class="vrnt-danger">{m}</div>}
            </Show>
            <form name="create-form" class="form-root"
                    onSubmit={(e) => handleSubmit(e)}>
                <div class="form-field">
                    <label for={url_id}>URL*</label>
                    <input type="url" id={url_id} name="url" required placeholder='URL' />
                </div>
                <div class="form-field">
                    <label for={title_id}>Title*</label>
                    <input type="text" id={title_id} name="title"
                        required
                        placeholder='Title' />
                </div>
                <div class="form-field">
                    <label for={description_id}>Description*</label>
                    <textarea rows={3} id={description_id}
                        name="description"
                        required
                        placeholder='Description (html allowed)' />
                </div>
                <div class="form-field">
                    <label for={tag_id}>Tags</label>
                    <input type="text" id={tag_id} name="tags"
                        placeholder='Tags (comma or space separated)' />
                </div>
                <button class="btn vrnt-brand" type="submit">
                    Submit
                </button>
            </form>
        </dialog>

    </>);
}