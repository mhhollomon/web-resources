export default function Header() {
    return (
        <header class="d-flex header-color align-items-center justify-content-between px-3 pt-2 pb-2">
                <a href="https://tonaldrift.com" target="_blank">
                    <img class="header-logo"
                        src="/viking-treble-clef-vector.svg" alt="Tonal Drift logo" />
                </a>
                <div class="txt-center">
                    <span class="header-title p-2">Music Resources</span>
                </div>
                <div class="header-logo">
                    {/* Emtpy div to balance the logo so the title is centered */}
                </div>
        </header>

    )
}