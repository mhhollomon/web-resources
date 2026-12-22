import Tags from '~/components/Tags';

export default function Home() {
    return (
<main class="d-flex mx-3 mt-2">
    <Tags />

    {/* <!----- BOOKMARKS --> */}
    <div class="w-9" x-data="bookmark_data"
        x-init="bookmarks = await getBookmarks()"
        x-effect="bookmarks = await getBookmarks()" >

        {/* <template x-for="bookmark in bookmarks">
          <div class="card mt-1">
            <div class="card-img-top px-3 pt-2 position-relative">
              <p class="card-title h4 pb-0 mb-0" x-text="bookmark.title"></p>
              <a class="card-subtitle mb-2 text-muted fst-italic stretched-link" target="_blank"
                :href="bookmark.url" x-text="bookmark.url"></a>
            </div>
            <div class="card-body pb-0">
              <p class="card-text" x-html="bookmark.description"></p>
              <p class="mb-0">
                <template x-for="tag in bookmark.tags">
                    <a class="text-black text-muted fst-italic me-2 cursor-arrow"
                      x-on:click="$store.activeTags = [tag]" x-text="`#${tag}`"></a>
                </template>
              </p>
            </div>
          </div>
        </template> */}
    </div> {/* <!--- End BOOKMARKS --> */}
</main>

    )
}