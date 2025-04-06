import React from 'react';
import {Typography} from '@mui/material';
import getAuthStore from "../../stores/auth";
import {observer} from "mobx-react-lite";

const ErrorMessage: React.FC = observer(() => {
    const errorMessage = getAuthStore().errorMessage.get();
    return errorMessage && (
        <Typography color="error" variant="body2" sx={{mt: 2, textAlign: "center"}}>
            {errorMessage}
        </Typography>
    )
});

export default ErrorMessage;