import { createSignal, Show } from "solid-js";
import { useAdmin } from "~/store";

export default function Login() {
    const [message, set_message] = createSignal<string|undefined>(undefined);
    const { set_admin_mode } = useAdmin();

    let dialogRef!: HTMLDialogElement;

    function closeDialog(e: HTMLDialogElement) {
        e.close();
    }

    function openDialog(e: HTMLDialogElement) {
        e.showModal();
    }

    async function handleSubmit(event : any) {

        event.preventDefault();

        // make sure the controls have a name attribute set.
        const data = new FormData(event.currentTarget);

        const response = await fetch('/api/login', {
            method: 'POST',
            body: data,
        });

        if (response.ok) {
            console.log("okay - login success");
            closeDialog(dialogRef);
            set_admin_mode(true);
        } else {
            set_message("Invalid Login");
        }
    }

    return (<>
        <button class="login-btn" onClick={() => openDialog(dialogRef)}>Admin</button>
        <dialog class="float-dialog" ref={(e) => (dialogRef = e)} onClose={() => closeDialog(dialogRef)}>
            <header><span class="fs-3 .normal">Admin Login</span></header>
            <Show when={message()} keyed>
                {(m) => <div class="vrnt-danger">{m}</div>}
            </Show>
            <form name="login-form" class="form-root" onSubmit={(e) => handleSubmit(e)}>
                <div class="form-field">
                    <label for="login-username">UserID</label>
                    <input type="text" id="login-username" name="username" autocomplete='username' required placeholder='User ID' />
                </div>
                <div class="form-field">
                    <label for="login-passwd">Password</label>
                    <input type="password" id="login-passwd" name="password" autocomplete='current-password' required placeholder='Password' />
                </div>
                <button class="btn vrnt-brand" type="submit">
                    Submit
                </button>
            </form>
        </dialog>
    </>);

}