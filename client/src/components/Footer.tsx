import Login from "~/components/Login";
import Logout from "~/components/Logout";
import { useTagStore } from "~/store";

declare const __BUILD_INFO__: {
    name: string;
    version: string;
    commitHash: string;
    commitShort: string;
    commitTime: string;
    branch: string;
    isDirty: boolean;
    lastTag: string;
    commitsSinceTag: number;
    buildTime: string;
};


export default function Footer() {
    const {commitShort, isDirty, branch, buildTime} = __BUILD_INFO__;
    const {appstore} = useTagStore();

    return (
        <footer class="d-flex header-color align-items-center justify-content-around p-2 mt-2 italic">
            <span>Commit : {commitShort + (isDirty?'+':'')} ({branch})</span>
            <span>Build Time : {buildTime.substring(0, 19)}</span>
            {
            appstore.is_admin ? <Logout /> : <Login />
            }
        </footer>
    )
}