// /src/components/BlockerPopup.tsx
import {Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography} from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import {useTheme} from '@mui/material/styles';
import {ComponentThemeWrapper} from "../../theme";

const BlockerModal = ComponentThemeWrapper(() => {
    const theme = useTheme();
    const matches = useMediaQuery(theme.breakpoints.down('sm'));

    return (
        <Dialog
            open={matches}
            aria-labelledby="blocker-dialog-title"
            aria-describedby="blocker-dialog-description"
        >
            <DialogTitle id="blocker-dialog-title">Unsupported Screen Size</DialogTitle>
            <DialogContent>
                <Typography id="blocker-dialog-description">
                    This application is not supported on mobile or tablet devices. Please use a larger screen to access
                    the application.
                </Typography>
            </DialogContent>
            <DialogActions>
                <Button onClick={() => {
                }} color="primary" disabled>
                    Close
                </Button>
            </DialogActions>
        </Dialog>
    );
});

export default BlockerModal;