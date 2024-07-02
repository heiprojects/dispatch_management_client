// /src/components/Layout.tsx
import React from 'react';
import { Container, Box } from '@mui/material';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <Container component="main" maxWidth={false} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 8 }}>
            <Box sx={{ width: '100%' }}>
                {children}
            </Box>
        </Container>
    );
};

export default Layout;