import {Button, CircularProgress} from '@mui/material';
import i18n from "../../shared/i18n/i18n.ts";
import {observer} from "mobx-react-lite";
import getAuthStore from "../../stores/auth";


const LoginButton = observer(() => {
    const isLoading = getAuthStore().isLoading.get();
    return (
        <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{mt: 3, mb: 2}}
            disabled={isLoading}
        >
            {isLoading ? <CircularProgress size={24}/> : i18n.get("SIGN_IN_BUTTON")}
        </Button>
    );
});

export default LoginButton;