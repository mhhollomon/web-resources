import { StoreSetter } from "solid-js";
import { useAppStore } from "~/store"

function setLogic(e: Event & {
    currentTarget: HTMLInputElement;
    target: HTMLInputElement;
}, setStore: StoreSetter<{
    tag_logic: string;
    tag_sort: string;
    tag_list: string[];
}>): void {

    if (e.target.checked) {
        const logic = e.target.value.toUpperCase();
        console.log("Setting tag logic to " + logic)
        setStore((b) => {
            b.tag_logic = logic;
        })
    }
}

function setTagSort(e: Event & {
    currentTarget: HTMLInputElement;
    target: HTMLInputElement;
}, setStore: StoreSetter<{
    tag_logic: string;
    tag_sort: string;
    tag_list: string[];
}>): void {

    if (e.target.checked) {
        const logic = e.target.value.toUpperCase();
        console.log("Setting tag sort to " + logic)
        setStore((b) => {
            b.tag_sort = logic;
        })
    }
}

function clearTags(setStore: StoreSetter<{
    tag_logic: string;
    tag_sort: string;
    tag_list: string[];
}>) : void {
    console.log("--- Clearing tag list ---")
    setStore((b) => {b.tag_list.length = 0});
}

function resetStore(setStore: StoreSetter<{
    tag_logic: string;
    tag_sort: string;
    tag_list: string[];
}>) : void {
    console.log("--- Resetting store ---")
    setStore((b) => {
        b.tag_logic = 'AND';
        b.tag_sort = 'COUNT';
        b.tag_list.length = 0;
    });
}

export default function TagOptions() {
    const { appstore, setStore } = useAppStore()

    return (<>
        <div class="tag-option-container">

            {/* TAG LOGIC */}
            <div>Logic</div>
            <div>
                <input type="radio" class="me-1" name="logic" id="option1" autocomplete="off" value="and"
                    checked={appstore.tag_logic === 'AND'}
                    onChange={(e) => setLogic(e, setStore)} />
                <label for="option1">And</label>
            </div>
            <div>
                <input type="radio" class="me-1" name="logic" id="option2" autocomplete="off" value="or"
                    checked={appstore.tag_logic === 'OR'}
                    onChange={(e) => setLogic(e, setStore)} />
                <label for="option2">Or</label>
            </div>

            {/* TAG SORTING */}
            <div>Sort</div>
            <div>
                <input type="radio" class="me-1" name="tag-sort" id="tag-sort1" autocomplete="off" value="count"
                    checked={appstore.tag_sort === 'COUNT'}
                    onChange={(e) => setTagSort(e, setStore)} />
                <label for="tag-sort1">Count</label>
            </div>
            <div>
                <input type="radio" class="me-1" name="tag-sort" id="tag-sort2" autocomplete="off" value="name"
                    checked={appstore.tag_sort === 'NAME'}
                    onChange={(e) => setTagSort(e, setStore)} />
                <label for="tag-sort2">Name</label>
            </div>
        </div>

        {/* Clear / Reset  */}
        <div class="d-flex mb-4">
            <div>
                <button class="btn ms-4 me-5" onClick={() => clearTags(setStore)}>Clear</button>
            </div>
            <div>
                <button class="btn ms-4" onClick={() => resetStore(setStore)}>Reset</button>
            </div>
        </div>

    </>)

}