import {ComponentThemeWrapper} from "../../shared/theme";
import {useEffect} from "react";
import {Box, Typography} from "@mui/material";
import CustomModal from "../../shared/ui-components/CustomModal";
import GetPatientsForm from "./components/GetPatientsForm.tsx";
import PatientTable from "./components/PatientsTable.tsx";
import CreatePatientForm from "./components/CreatePatientForm.tsx";
import getPatientsStore from "../../stores/patients";
import DeletePatientForm from "./components/DeletePatientForm.tsx";
import FloatingAddButton from "../../shared/ui-components/FloatingAddButton";

const PatientsRoute = ComponentThemeWrapper(() => {
    useEffect(() => {
        getPatientsStore().getPatients(1)
    }, []);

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
            <FloatingAddButton onClick={() => getPatientsStore().setIsCreateModalOpen(true)}/>
            <CustomModal content={
                <CreatePatientForm handleClose={getPatientsStore().closeCreatePatientModal}/>
            } modalTitle={"CREATE_PATIENT_MODAL_TITLE"} handleClose={getPatientsStore().closeCreatePatientModal}
                         isOpen={getPatientsStore().isCreateModalOpen.get()}
            />
            <CustomModal content={
                <DeletePatientForm handleClose={getPatientsStore().closeEditPatientModal}/>
            } modalTitle={"UPDATE_PATIENT_MODAL_TITLE"} handleClose={getPatientsStore().closeEditPatientModal}
                         isOpen={getPatientsStore().isEditModalOpen.get()}
            />
        </>
    );
});
export default PatientsRoute