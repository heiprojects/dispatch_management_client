// /src/App.tsx
import React from 'react';
import {BrowserRouter as Router} from 'react-router-dom';
import {ThemeProvider} from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import AppRouter from "./routes/AppRouter.tsx";
import muiTheme from "./shared/theme/mui-theme.ts";
import Navbar from "./shared/ui-components/NavBar";
import Layout from "./shared/ui-components/Layout.tsx";
import BlockerModal from "./shared/ui-components/BlockerModal";

const App: React.FC = () => {

    return (
        <ThemeProvider theme={muiTheme}>
            <CssBaseline/>
            <Router >
                <Navbar/>
                <BlockerModal/>
                <Layout>
                    <AppRouter/>
                </Layout>
            </Router>
        </ThemeProvider>
    );
};

export default App;