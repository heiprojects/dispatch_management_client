import {AppBar, Toolbar, Typography, Tabs, Tab, Box, Button} from '@mui/material';
import {styled} from '@mui/system';
import {NAVBAR_ENTRIES} from "../../../constants/navigation.ts";
import {Link, useLocation} from 'react-router-dom';
import i18n from "../../i18n/i18n.ts";
import getNavigationStore from "../../../stores/navigation";

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
//@ts-ignore
const Offset = styled('div')(({theme}) => theme.mixins.toolbar);

const Navbar = () => {

    const location = useLocation()
    const isInLoginPage = location.pathname === "/"

    return (
        <>
            <AppBar position="fixed">
                <Box sx={{display: "flex", flexDirection: "row"}}>
                    <Box sx={{flexGrow: 1, pt: 2, pb: 2}}>
                    </Box>
                    <Typography color={"white"} variant="h5" sx={{flexGrow: 1, textAlign: 'center', pt: 2, pb: 2}}>
                        Health Agent Dispatch System
                    </Typography>
                    <Box sx={{ flexGrow: 1, pl: 1, pr: 1, display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                        <Button
                            variant="contained"
                            color="secondary"
                            onClick={() => {
                            }}
                        >
                            {i18n.get("SIGN_OUT_BUTTON")}
                        </Button>
                    </Box>
                </Box>

                {isInLoginPage ? null : <Toolbar>
                    <Box>
                        <Tabs
                            value={getNavigationStore().selectedTab.get()}
                            onChange={(_, newValue) => {
                                getNavigationStore().setSelectedTab(newValue)
                            }}
                            sx={{
                                '& .Mui-selected': {
                                    color: "white", // Change this to your desired color,
                                    textDecoration: "underline"
                                },
                            }}
                        >
                            {NAVBAR_ENTRIES.map((entry) => {
                                return (
                                    <Tab key={entry.link} label={i18n.get(entry.title)}
                                         component={Link}
                                         to={entry.link}/>
                                )
                            })}
                        </Tabs>
                    </Box>
                </Toolbar>}
            </AppBar>
            <Offset/>
        </>
    );
};

export default Navbar;
