import { memo, unique } from "radashi";
import { BookmarkType } from "~/types";

export function tag_string_to_list(tag_string : string | null | undefined ) : string[] {
    if (tag_string === null || tag_string === undefined ) return [];
    tag_string = tag_string.trim();
    if (tag_string.length === 0) return [];

    let tag_list : string [] = [];
    tag_list = tag_string.split(/\s+|,/)
                .filter(t => !!t)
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


type SearchTermArgs = {
    term: string,
    target? : TargetType,
    invert? : boolean
};

class SearchTerm {
    term : string;
    target : TargetType;
    invert : boolean;

    constructor({term, target = "any", invert  = false} : SearchTermArgs) {
        this.term = term;
        this.target = target;
        this.invert = invert;
    }

    matches(bookmark : BookmarkType) : boolean {
        let check = false;
        if (this.target === "tag") {
            check = bookmark.tags.includes(this.term);
        } else {
            check = (full_text(bookmark).includes(this.term) || bookmark.tags.includes(this.term));

        }
        console.log("")
        return this.invert !== check;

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
    const retval = new SearchExpr();

    function consume(m : RegExpExecArray) : void {
        term = term.substring(m[0].length);
        position += m[0].length;
    }

    function try_bare_term(target : TargetType = 'any') : boolean {

        // Check for an alphanumeric term
        const match = /^!?[a-zA-Z0-9_\-]+/.exec(term);
        if (match) {
            let invert = false;
            let new_match = match[0];
            if (new_match[0] === "!") {
                invert = true;
                new_match = new_match.substring(1);

            }
            retval.terms.push(new SearchTerm({term : new_match,
                target : target,
                invert: invert}));
            consume(match);
            return true;
        }

        return false;
    }

    function try_quote_term(target : TargetType = 'any') : boolean {
        const match = /^!?"[^"]+?"/.exec(term);
        if (match) {
            let invert = false;
            let new_match = match[0];

            // Remove the ! negation
            if (new_match[0] === "!") {
                invert = true;
                new_match = new_match.substring(1);

            }
            // Remove the double quotes
            new_match = new_match.substring(1, new_match.length-1);
            retval.terms.push(new SearchTerm({term : new_match, target : target, invert : invert}));

            consume(match);
            return true;
        } else if (term[0] === '"') {
            throw new ParseError(
                `Unclosed double quote started at position ${position}`,
                position);
        }


        return false;
    }


    while (term.length > 0) {
        //console.log(`loop top pos = ${position}, term = ${term}`);
        let match : RegExpExecArray | null = null;

        if (in_tag) {

            if (try_bare_term('tag') || try_quote_term('tag') ) {
                in_tag = false;
                continue;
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
        if (try_bare_term()) continue;

        // Skip spaces
        match = /^\s+/.exec(term);
        if (match) {
            consume(match);
            continue;
        }

        // Double quoted string
        if ( try_quote_term() ) continue;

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