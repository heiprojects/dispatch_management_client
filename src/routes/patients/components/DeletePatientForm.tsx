import {observer} from "mobx-react-lite";
import PatientForm from "./PatientForm.tsx";
import getPatientsStore from "../../../stores/patients";

const DeletePatientForm = observer(({handleClose}: { handleClose: () => void }) => {
    return (
        <PatientForm actionType={"delete"} isEditable={false} isEnabled={true} actionLabel={"DELETE_PATIENT_BUTTON"}
                     handleClose={handleClose}
                     onSubmit={async () => {
                         await getPatientsStore().deactivatePatient()
                     }}/>);
});

export default DeletePatientForm;