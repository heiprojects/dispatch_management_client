import {Fab} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import {ComponentThemeWrapper} from "../../theme";

const FloatingAddButton = ComponentThemeWrapper<{onClick: () => void} >((props) => {
    const {onClick} = props
    return (
            <Fab
                color="primary"
                aria-label="add"
                onClick={onClick}
                sx={{position: 'fixed', bottom: 16, right: 16, width: 65, height: 65}}
            >
                <AddIcon fontSize={"large"}/>
            </Fab>

    );
});
export default FloatingAddButton