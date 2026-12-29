import IconBtn from "@styleworks/ui-solid/IconBtn.tsx";
import { question_circle, x_circle } from "@styleworks/ui-solid/icons.tsx";


export default function SearchInfo() {

    let dialogRef! : HTMLDialogElement;

    function closeDialog() {
        dialogRef.close();
    }

    function openDialog() {
        dialogRef.showModal();
    }

    return (<>
        <IconBtn icon={question_circle()} classes="bg-inherit" onClick={openDialog}/>
        <dialog class="float-dialog" ref={(e) => (dialogRef = e)}
                onClose={closeDialog}>
            <header class="d-flex flex-dir-row justify-content-between">
                <span class="fs-3 normal">Searching</span>
                <IconBtn variant="danger" icon={x_circle()}
                    onClick={closeDialog} />
            </header>
            <main class="mt-2">
                <p>Titles, descriptions, and tags are searched.</p>
                <p>Searching is done case-insensitively.</p>
                <p>By-and-large punctuation is ignored.</p>
                <p>For titles and descriptions, the search is substring.
                    So, <samp>mark</samp> will match "mark", "marks", "marker", "remark", etc.
                </p>
                <p>For tags, the search is exact.</p>
            </main>
        </dialog>

    </>);
}