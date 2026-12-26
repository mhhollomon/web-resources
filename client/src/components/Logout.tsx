import { useAdmin } from "~/store";

export default function Logout() {

    const { set_admin_mode } = useAdmin();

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
            set_admin_mode(false);
        }

    }

    return (<>
        <a class="login-btn" onClick={(e) => handleClick(e)}>Logout</a>
    </>);
}