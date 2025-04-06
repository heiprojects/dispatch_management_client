import React from 'react';
import {Box, Typography, Avatar} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import i18n from "../../shared/i18n/i18n.ts";
import getAuthStore from "../../stores/auth";
import ErrorMessage from "./ErrorMessage.tsx";
import CustomTextInput from "../../shared/ui-components/CustomTextInput";
import {observer} from "mobx-react-lite";
import CustomPasswordInput from "../../shared/ui-components/CustomPasswordInput";
import LoginButton from "./LoginButton.tsx";

const Login: React.FC = observer(() => {
    React.useEffect(() => {
        getAuthStore().checkIsLoggedIn()
    }, [])

    return (
        <Box sx={{display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 8}}>
            <Avatar sx={{m: 1, bgcolor: 'secondary.main'}}>
                <LockOutlinedIcon/>
            </Avatar>
            <Typography component="h1" variant="h5">
                {i18n.get("SIGN_IN_BUTTON")}
            </Typography>
            <Box component="form" onSubmit={async (e) => {
                e.preventDefault()
                await getAuthStore().login();
            }} sx={{mt: 1, width: '100%', maxWidth: '400px'}} noValidate>
                <CustomTextInput
                    label={"USERNAME"}
                    value={getAuthStore().username.get()}
                    onChange={(e) => {
                        getAuthStore().setUsername(e.target.value)
                    }}
                />
                <CustomPasswordInput
                    label={"PASSWORD"}
                    value={getAuthStore().password.get()}
                    onChange={(e) => {
                        getAuthStore().setPassword(e.target.value)
                    }}
                />
                <LoginButton/>
                <ErrorMessage/>
            </Box>
        </Box>
    );
});

export default Login;