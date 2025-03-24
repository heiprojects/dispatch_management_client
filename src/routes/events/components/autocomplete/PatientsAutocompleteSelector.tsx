import CustomAutoComplete from "../../../../shared/ui-components/CustomAutoComplete";
import getPatientsStore from "../../../../stores/patients";
import getEventsStore from "../../../../stores/events";
import getNavigationStore from "../../../../stores/navigation";
import {ComponentThemeWrapper} from "../../../../shared/theme";

const setQueryString = (query: string) => {
    getPatientsStore().setPatientNameQuery(query);
    getPatientsStore().getPatientsByPatientName();
}

const setOptions = (options: { id: number; name: string }[]) => {
    if (options.length > 0) {
        // Only one patient should be selected
        getEventsStore().setSelectedPatientID(options[0].id ?? -1);
    }
}

const onAddNewValuePressed = () => {
    getNavigationStore().navigateTo('patients');
}

const PatientsAutocompleteSelector = ComponentThemeWrapper<{ isEnabled: boolean }>(({isEnabled}) => {
    const data = getPatientsStore().patientsOptions.get();
    const isLoading = getPatientsStore().isAutoCompleteLoading.get();
    const queryString = getPatientsStore().patientNameQuery.get();

    return <CustomAutoComplete
        isEnabled={isEnabled}
        label="PATIENT_AUTOCOMPLETE"
        isLoading={isLoading}
        options={data}
        queryString={queryString}
        setQueryString={setQueryString}
        setOptions={setOptions}
        shouldShowAddNewOption={true}
        onAddNewValuePressed={onAddNewValuePressed}
    />
})
export default PatientsAutocompleteSelector