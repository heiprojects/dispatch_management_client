import {observer} from "mobx-react-lite";
import PatientForm from "./PatientForm.tsx";
import getPatientsStore from "../../../stores/patients";

const UpdateAgentForm = observer(({handleClose}: { handleClose: () => void }) => {
    return (
        <PatientForm actionLabel={"UPDATE_PATIENT_BUTTON"} handleClose={handleClose} onSubmit={async () => {
            await getPatientsStore().updatePatientData()
        }}/>);
});

export default UpdateAgentForm;