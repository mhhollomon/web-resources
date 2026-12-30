import { useTagStore } from "~/store"



export default function TagOptions() {
    const { tag_store, setStore } = useTagStore()

    function clearTags() : void {
        console.log("--- Clearing tag list ---")
        setStore((b) => {b.tag_list.length = 0});
    }


    function resetStore() : void {
        console.log("--- Resetting store ---")
        setStore((b) => {
            b.tag_logic = 'AND';
            b.tag_sort = 'COUNT';
            b.tag_list.length = 0;
        });
    }

    function setLogic(e: Event & {
        currentTarget: HTMLInputElement;
        target: HTMLInputElement;
    }): void {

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
    }): void {

        if (e.target.checked) {
            const logic = e.target.value.toUpperCase();
            console.log("Setting tag sort to " + logic)
            setStore((b) => {
                b.tag_sort = logic;
            })
        }
    }

    return (<>
        <div class="tag-option-container">

            {/* TAG LOGIC */}
            <div>Logic</div>
            <div>
                <input type="radio" class="me-1" name="logic" id="option1" autocomplete="off" value="and"
                    checked={tag_store.tag_logic === 'AND'}
                    onChange={(e) => setLogic(e)} />
                <label for="option1">And</label>
            </div>
            <div>
                <input type="radio" class="me-1" name="logic" id="option2" autocomplete="off" value="or"
                    checked={tag_store.tag_logic === 'OR'}
                    onChange={(e) => setLogic(e)} />
                <label for="option2">Or</label>
            </div>

            {/* TAG SORTING */}
            <div>Sort</div>
            <div>
                <input type="radio" class="me-1" name="tag-sort" id="tag-sort1" autocomplete="off" value="count"
                    checked={tag_store.tag_sort === 'COUNT'}
                    onChange={(e) => setTagSort(e)} />
                <label for="tag-sort1">Count</label>
            </div>
            <div>
                <input type="radio" class="me-1" name="tag-sort" id="tag-sort2" autocomplete="off" value="name"
                    checked={tag_store.tag_sort === 'NAME'}
                    onChange={(e) => setTagSort(e)} />
                <label for="tag-sort2">Name</label>
            </div>
        </div>

        {/* Clear / Reset  */}
        <div class="d-flex mb-4 tag-option-actions">
            <div>
                <button class="btn vrnt-brand ms-4 me-5" onClick={() => clearTags()}>Clear</button>
            </div>
            <div>
                <button class="btn vrnt-brand ms-4" onClick={() => resetStore()}>Reset</button>
            </div>
        </div>

    </>)

}