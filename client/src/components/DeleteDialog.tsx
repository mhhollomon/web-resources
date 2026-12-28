import IconBtn from "@styleworks/ui-solid/IconBtn.tsx";
import { trash3 } from "@styleworks/ui-solid/icons.tsx";
import { BookmarkType } from "~/types";
import { concat } from "radashi";
import { createSignal, Show } from "solid-js";

type DeleteDialogProps = {
    bookmark : BookmarkType;
    classes? : string | string[];
    success? : () => void;
}

export default function DeleteDialog({bookmark, classes, success} : DeleteDialogProps) {
    const [message, set_message] = createSignal<string|undefined>(undefined);

    let dialogRef!: HTMLDialogElement;

    function closeDialog(e: HTMLDialogElement) {
        e.close();
    }

    function openDialog(e: HTMLDialogElement) {
        e.showModal();
    }

    async function deleteBookmark(bookmark : BookmarkType) {
        console.log("deleting bookmark = ", bookmark);
        const response = await fetch(`/api/admin/bookmark/${bookmark.id}`, {
            method:'DELETE'
        });
        if (response.ok) {
            closeDialog(dialogRef);
            if (success) {
                success();
            }
        } else {
            set_message("Delete failed : " + response.statusText);
        }
    }

    const class_list = concat("d-inline-flex", classes);
    return (<>
        <IconBtn classes={class_list} icon={trash3()}
                onClick={() => openDialog(dialogRef)}/>
        <dialog class="float-dialog" ref={(e) => (dialogRef = e)}
                onClose={() => closeDialog(dialogRef)}>
            <header><span class="fs-3 normal">Delete Bookmark</span></header>
            <Show when={message()} keyed>
                {(m) => <div class="vrnt-danger">{m}</div>}
            </Show>
            <div>
                <p>Are you sure you want to delete this bookmark?</p>
                <p>Title = {bookmark.title}</p>
                <p>URL = {bookmark.url}</p>
                <p>Description = {bookmark.description}</p>
            </div>
            <footer>
                <button class="btn" onClick={() => closeDialog(dialogRef)}>Cancel</button>
                <button class="btn vrnt-danger"
                        onClick={() => deleteBookmark(bookmark)}>
                    Delete Bookmark
                </button>
            </footer>
        </dialog>

    </>);
}