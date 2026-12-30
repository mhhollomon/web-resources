import { memo, unique } from "radashi";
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


export class ParseError {
    message : string;
    position : number;
    constructor(msg : string, pos : number) {
        this.message = msg;
        this.position = pos;
    }
}

function parse_search_fn(input : string) : string[] {
    let term = input.toLocaleLowerCase();
    const output_terms : string[] = [];
    let position = 0;
    while (term.length > 0) {
        //console.log(`loop top pos = ${position}, term = ${term}`);

        // Check for a alphanumeric term
        let match = /^[a-zA-Z0-9_\-]+/.exec(term);
        if (match) {
            output_terms.push(match[0]);
            term = term.substring(match[0].length);
            position += match[0].length;
            continue;
        }

        // Skip spaces
        match = /^\s+/.exec(term);
        if (match) {
            term = term.substring(match[0].length);
            position += match[0].length;
            continue;
        }

        // Double quoted string
        match = /^"[^"]+?"/.exec(term);
        if (match) {
            // Remove the double quotes
            const new_term = match[0].substring(1, match[0].length-1);
            output_terms.push(new_term);
            term = term.substring(match[0].length);
            position += match[0].length;
            continue;
        } else if (term[0] === '"') {
            throw new ParseError(
                `Unclosed double quote started at position ${position}`,
                position);
        }

        throw new ParseError (
            `Unrecognized character at position ${position} in search string.`,
            position);
    }

    console.log("parse return = ", output_terms)

    return output_terms;
}

const parse_search = memo(parse_search_fn, { ttl : 300 });

export function bookmark_matches(b : BookmarkType, term : string) : boolean {

    // use non-printable to separate them so it can't be put into the search string.
    const full_text = b.title.toLocaleLowerCase() + (b.clean_desc ? '\x1F' + b.clean_desc : '');
    //console.log("bookmark for match = ", b);
    //console.log("full_text = ", full_text);
    let matches = true;
    parse_search(term).forEach(e => {
        const e_match = (full_text.includes(e) || b.tags.includes(e));
        //console.log(`filter -- subterm = ${e}, e_match = ${e_match}`);
        matches = matches && e_match;

    });

    return matches;

}