import type { ParentProps } from 'solid-js';

// The document shell (the index.html replacement), picked up by the
// src/Document.* convention; it must render the full <html> and ships no
// client JS.
export default function Document(props: ParentProps) {
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/viking-treble-clef-vector.svg" />
        <title>Music Resources</title>
      </head>
      <body>{props.children}</body>
    </html>
  );
}
