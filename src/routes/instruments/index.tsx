import {ComponentThemeWrapper} from "../../shared/theme";
import {useState} from "react";
import {Box, Fab, Typography} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CustomModal from "../../shared/ui-components/CustomModal";
import GetInstrumentsForm from "./components/GetInstrumentsForm.tsx";
import InstrumentTable from "./components/InstrumentsTable.tsx";
import CreateInstrumentForm from "./components/CreateInstrumentForm.tsx";

const InstrumentsRoute= ComponentThemeWrapper(() => {
    const [open, setOpen] = useState(false);

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    return (
        <>
            <Typography component="h1" variant="h4" gutterBottom sx={{mt: 2}}>
                Instruments Management
            </Typography>
            <Box sx={{width: '100%'}}>
                <GetInstrumentsForm/>
            </Box>
            <Box sx={{width: '100%', mt: 4}}>
                <InstrumentTable/>
            </Box>
            <Fab
                color="primary"
                aria-label="add"
                onClick={handleClickOpen}
                sx={{position: 'fixed', bottom: 16, right: 16}}
            >
                <AddIcon/>
            </Fab>
            <CustomModal content={
                <CreateInstrumentForm handleClose={handleClose}/>
            } modalTitle={"CREATE_INSTRUMENT_MODAL_TITLE"} handleClose={handleClose} isOpen={open}
            />
        </>
    );
});
export default InstrumentsRoute