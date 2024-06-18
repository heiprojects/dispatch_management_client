import {Button, Dialog, DialogActions, DialogContent, DialogTitle} from "@mui/material";
import i18n, {TI18nKeys} from "../../i18n/i18n.ts";
import {ComponentThemeWrapper} from "../../theme";


const CustomModal = ComponentThemeWrapper<{
    modalTitle: TI18nKeys,
    isOpen: boolean,
    handleClose: () => void,
    content: React.ReactNode
}>((props) => {
    const { content, modalTitle, isOpen, handleClose} = props

    return (<Dialog open={isOpen} onClose={handleClose} fullWidth maxWidth="md">
        <DialogTitle>{i18n.get(modalTitle)}</DialogTitle>
        <DialogContent>
            {content}
        </DialogContent>
        <DialogActions>
            <Button onClick={handleClose} color="primary">
                {i18n.get("CANCEL")}
            </Button>
        </DialogActions>
    </Dialog>)
})

export default CustomModal