import TagList from "~/components/TagList";
import TagOptions from "~/components/TagOptions";

export default function Tags() {
    return (
    <div class="w-2 bd-right-1 pe-2 pt-2 bd-warning tag-container">

      <TagOptions />
      <TagList />

    </div>

    );
}