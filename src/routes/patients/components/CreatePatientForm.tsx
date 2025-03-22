import {observer} from "mobx-react-lite";
import PatientForm from "./PatientForm.tsx";
import getPatientsStore from "../../../stores/patients";

const CreatePatientForm = observer(({handleClose}: { handleClose: () => void }) => {
    return (
        <PatientForm actionType={"add"} isEditable={true}
                     isEnabled={getPatientsStore().isCreatePatientSubmitButtonEnabled.get()}
                     actionLabel={"CREATE_PATIENT_BUTTON"} handleClose={handleClose} onSubmit={async () => {
            getPatientsStore().createPatient()
        }}/>);
});

export default CreatePatientForm;