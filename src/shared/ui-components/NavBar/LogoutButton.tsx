import {Button} from '@mui/material';
import i18n from "../../i18n/i18n.ts";
import getAuthStore from "../../../stores/auth";
import {observer} from "mobx-react-lite";

const Navbar = observer(() => {
    const isLoggedIn = getAuthStore().isLoggedIn.get()

    return isLoggedIn ? <Button
        variant="contained"
        color="secondary"
        onClick={async () => {
            await getAuthStore().logout()
        }}
    >
        {i18n.get("SIGN_OUT_BUTTON")}
    </Button> : null
});

export default Navbar;
