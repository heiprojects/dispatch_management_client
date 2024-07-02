import {observer} from "mobx-react-lite";
import PatientForm from "./PatientForm.tsx";
import getPatientsStore from "../../../stores/patients";

const CreatePatientForm = observer(({handleClose}: { handleClose: () => void }) => {
    return (
        <PatientForm actionLabel={"CREATE_PATIENT_BUTTON"} handleClose={handleClose} onSubmit={async () => {
            getPatientsStore().createPatient()
        }}/>);
});

export default CreatePatientForm;