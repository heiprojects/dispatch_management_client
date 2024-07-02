import {ComponentThemeWrapper} from "../../shared/theme";
import {useState} from "react";
import {Box, Typography} from "@mui/material";
import CustomModal from "../../shared/ui-components/CustomModal";
import GetPatientsForm from "./components/GetPatientsForm.tsx";
import PatientTable from "./components/PatientsTable.tsx";
import CreatePatientForm from "./components/CreatePatientForm.tsx";
import getPatientsStore from "../../stores/patients";
import UpdatePatientForm from "./components/UpdatePatientForm.tsx";
import FloatingAddButton from "../../shared/ui-components/FloatingAddButton";

const PatientsRoute = ComponentThemeWrapper(() => {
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
            <FloatingAddButton onClick={handleClickOpen} />
            <CustomModal content={
                <CreatePatientForm handleClose={handleClose}/>
            } modalTitle={"CREATE_PATIENT_MODAL_TITLE"} handleClose={handleClose} isOpen={open}
            />
            <CustomModal content={
                <UpdatePatientForm handleClose={handleClose}/>
            } modalTitle={"UPDATE_PATIENT_MODAL_TITLE"} handleClose={() => getPatientsStore().closeEditAgentModal()}
                         isOpen={getPatientsStore().isEditModalOpen.get()}
            />
        </>
    );
});
export default PatientsRoute