import getEventsStore from "../../../../stores/events";
import getNavigationStore from "../../../../stores/navigation";
import {ComponentThemeWrapper} from "../../../../shared/theme";
import getChiefComplaintsStore from "../../../../stores/chiefComplaints";
import CustomAutoComplete from "../../../../shared/ui-components/CustomAutoComplete";

const setQueryString = (query: string) => {
    getChiefComplaintsStore().setChiefComplaintsNameQuery(query);
    getChiefComplaintsStore().getChiefComplaintByComplaintName();
}

const setOptions = (options: { id: number; name: string }[]) => {
    if (options.length > 0) {
        getEventsStore().setSelectedChiefComplaintID(options[0].id ?? -1);
    }
}

const onAddNewValuePressed = () => {
    getNavigationStore().navigateTo('patients');
}

const ChiefComplaintsAutocompleteSelector = ComponentThemeWrapper<{isEnabled: boolean}>(({isEnabled}) => {
    const data = getChiefComplaintsStore().chiefComplaintsOptions.get();
    const isLoading = getChiefComplaintsStore().isAutoCompleteLoading.get();
    const queryString = getChiefComplaintsStore().chiefComplaintsNameQuery.get();

    return <CustomAutoComplete
        isEnabled={isEnabled}
        label={"CHIEF_COMPLAINTS_AUTOCOMPLETE"}
        isLoading={isLoading}
        options={data}
        queryString={queryString}
        setQueryString={setQueryString}
        setOptions={setOptions}
        onAddNewValuePressed={onAddNewValuePressed}
    />
})
export default ChiefComplaintsAutocompleteSelector