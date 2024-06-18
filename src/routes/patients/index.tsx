import {ComponentThemeWrapper} from "../../shared/theme";
import {useState} from "react";
import {Box, Fab, Typography} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CustomModal from "../../shared/ui-components/CustomModal";
import GetPatientsForm from "./components/GetPatientsForm.tsx";
import PatientTable from "./components/PatientsTable.tsx";
import CreatePatientForm from "./components/CreatePatientForm.tsx";

const PatientsRoute= ComponentThemeWrapper(() => {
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
                Patients Management
            </Typography>
            <Box sx={{width: '100%'}}>
                <GetPatientsForm/>
            </Box>
            <Box sx={{width: '100%', mt: 4}}>
                <PatientTable/>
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
                <CreatePatientForm handleClose={handleClose}/>
            } modalTitle={"CREATE_PATIENT_MODAL_TITLE"} handleClose={handleClose} isOpen={open}
            />
        </>
    );
});
export default PatientsRoute