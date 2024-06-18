// /src/pages/Login.tsx
import React from 'react';
import { TextField, Button, Box, Typography, Avatar } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import i18n from "../../shared/i18n/i18n.ts";
import getAuthStore from "../../stores/auth";

const Login: React.FC = () => {
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 8 }}>
            <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
                <LockOutlinedIcon />
            </Avatar>
            <Typography component="h1" variant="h5">
                {i18n.get("SIGN_IN_BUTTON")}
            </Typography>
            <Box component="form" sx={{ mt: 1, width: '100%', maxWidth: '400px' }}>
                <TextField
                    margin="normal"
                    required
                    fullWidth
                    id="email"
                    label="Email Address"
                    name="email"
                    autoComplete="email"
                    autoFocus
                />
                <TextField
                    margin="normal"
                    required
                    fullWidth
                    name="password"
                    label="Password"
                    type="password"
                    id="password"
                    autoComplete="current-password"
                />
                <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    onClick={() => {getAuthStore().signIn()}}
                    sx={{ mt: 3, mb: 2 }}
                >
                    {i18n.get("SIGN_IN_BUTTON")}
                </Button>
            </Box>
        </Box>
    );
};

export default Login;