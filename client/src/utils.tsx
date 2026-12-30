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


/*********************************************************
 * Searching
 *********************************************************/

export class ParseError {
    message : string;
    position : number;
    constructor(msg : string, pos : number) {
        this.message = msg;
        this.position = pos;
    }
}

type TargetType = "tag" | "any";
type SearchOperator = "or" | "and";

const full_text = memo((b : BookmarkType) => {
    return b.title.toLocaleLowerCase() + (b.clean_desc ? '\x1F' + b.clean_desc : '');
}, { ttl : 30000 /* 30 seconds */ });

class SearchTerm {
    term : string;
    target : TargetType;

    constructor(term : string, target : TargetType = "any") {
        this.term = term;
        this.target = target;
    }

    matches(bookmark : BookmarkType) : boolean {
        if (this.target === "tag") {
            return bookmark.tags.includes(this.term);
        } else {
            return (full_text(bookmark).includes(this.term) || bookmark.tags.includes(this.term));
        }
    }
}

class SearchExpr {
    operator : SearchOperator;
    terms : (SearchTerm | SearchExpr) [] = [];
    constructor(op : SearchOperator = "and") {
        this.operator = op;
    }
    matches(bookmark : BookmarkType) : boolean {
        let retval = this.operator === "and";

        this.terms.forEach((t) => {
            const new_bool = t.matches(bookmark);
            retval = (this.operator === "and") ?
                (retval && new_bool) :
                (retval || new_bool);

        });

        return retval;
    }

}

function parse_search_fn(input : string) : SearchExpr {

    let term = input.toLocaleLowerCase();
    let position = 0;
    let in_tag = false;

    function consume(m : RegExpExecArray) {
        term = term.substring(m[0].length);
        position += m[0].length;
    }

    const retval = new SearchExpr();

    while (term.length > 0) {
        //console.log(`loop top pos = ${position}, term = ${term}`);
        let match : RegExpExecArray | null = null;

        if (in_tag) {

            // Check for an alphanumeric term
            match = /^[a-zA-Z0-9_\-]+/.exec(term);
            if (match) {
                retval.terms.push(new SearchTerm(match[0], 'tag'));
                consume(match);
                in_tag = false;
                continue;
            }

            match = /^"[^"]+?"/.exec(term);
            if (match) {
                // Remove the double quotes
                const new_term = match[0].substring(1, match[0].length-1);
                retval.terms.push(new SearchTerm(new_term));
                consume(match);
                in_tag = false;
                continue;
            } else if (term[0] === '"') {
                throw new ParseError(
                    `Unclosed double quote started at position ${position}`,
                    position);
            } else {
                throw new ParseError(
                    `Missing search term after 'tag:' specifier at position ${position}`,
                    position
                )
            }

        }

        match = /^tag:/.exec(term);
        if (match) {
            consume(match);
            in_tag = true;
            continue;
        }

        // Check for an alphanumeric term
        match = /^[a-zA-Z0-9_\-]+/.exec(term);
        if (match) {
            retval.terms.push(new SearchTerm(match[0]));
            consume(match);
            continue;
        }

        // Skip spaces
        match = /^\s+/.exec(term);
        if (match) {
            consume(match);
            continue;
        }

        // Double quoted string
        match = /^"[^"]+?"/.exec(term);
        if (match) {
            // Remove the double quotes
            const new_term = match[0].substring(1, match[0].length-1);
            retval.terms.push(new SearchTerm(new_term));
            consume(match);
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

    console.log("parse return = ", retval);

    return retval;
}

const parse_search = memo(parse_search_fn, { ttl : 300 });

export function bookmark_matches(b : BookmarkType, term : string) : boolean {
    return parse_search(term).matches(b);
}