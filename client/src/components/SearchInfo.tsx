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
                <p>By-and-large punctuation is ignored. Dashes and underbars are
                    considered significant.
                </p>
                <p>For titles and descriptions, the search is substring.
                    So, <samp>mark</samp> will match "mark", "marks", "marker", "remark", etc.
                </p>
                <p>For tags, the search is exact.</p>
                <h1 class="fs-4 bold">Space Separated</h1>
                <p><samp>foo bar</samp> (terms separated by spaces)
                    searchs for bookmarks that contain both terms. It does not
                    matter where they are located - one can be in title and the
                    other in the tags for instance. Nor does it matter the order
                    in which they appear.
                </p>
                <h1 class="fs-4 bold">Double Quotes</h1>
                <p><samp>"foo bar"</samp> (terms surrounded by double quotes)
                searches for bookmarks that contain that exact string.
                </p>
                <h1 class="fs-4 bold">Tag only search</h1>
                <p>
                    Search for a term can be limited to the tags using <samp>tag:</samp>.
                    The term must directly follow the prefix with no
                    spaces - <samp>tag:foo</samp>
                </p>
                <p><samp>tag: foo</samp> is an error.</p>
                <p>Only the first term is modified. <samp>tag:foo bar</samp> will search
                for `foo` in the tags but `bar` can appear anywhere (tags, title, or description).
                </p>
                <h1 class="fs-4 bold">Negation</h1>
                <p> a term may be inverted by placing a `!` in front.</p>
                <p><samp>!foo</samp> selects bookmarks that do NOT contain `foo`</p>
                <p> "!" works with both bare terms and those surrounded by double
                    quotes.</p>
                <p><span class="bold">Tag:</span> - When used with the <samp>tag:</samp> prefix,
                    the negation goes between the
                    the prefix and the term - <samp>tag:!foo</samp></p>

            </main>
        </dialog>

    </>);
}