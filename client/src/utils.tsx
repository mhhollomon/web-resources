import { unique } from "radashi";
import { BookmarkType } from "~/types";

export function tag_string_to_list(tag_string : string | null | undefined ) : string[] {
    if (tag_string === null || tag_string === undefined ) return [];
    tag_string = tag_string.trim();
    if (tag_string.length === 0) return [];

    let tag_list : string [] = [];
    tag_list = tag_string.split(/\s+|,/)
                .filter(t => t !== undefined)
                .map(t => t.trim())
                .filter(t => t.length > 0)
                .toSorted();
    tag_list = unique(tag_list);

    return tag_list;
}


export function bookmark_matches(b : BookmarkType, term : string) : boolean {
    const st = term.toLocaleLowerCase();
    const full_text = b.title.toLocaleLowerCase() + (b.clean_desc ? ':' + b.clean_desc : '');
    return  (full_text.includes(st) ||(st in b.tags));
}