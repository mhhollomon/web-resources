import { useTagStore } from "~/store";

export default function Logout() {

    const { setIsAdmin } = useTagStore();

    async function handleClick(event: MouseEvent & {
        currentTarget: HTMLAnchorElement;
        target: Element;
    }) {
        event.preventDefault();

        const response = await fetch('/api/logout', {
            method: 'GET',
        });

        if (response.ok) {
            console.log("okay - logout success");
            setIsAdmin(false);
        }

    }

    return (<>
        <a class="login-btn" onClick={(e) => handleClick(e)}>Logout</a>
    </>);
}