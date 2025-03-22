import CustomAutocompleteMultiple from "../../../../shared/ui-components/CustomAutocompleteMultiple";
import getEventsStore from "../../../../stores/events";
import getNavigationStore from "../../../../stores/navigation";
import {ComponentThemeWrapper} from "../../../../shared/theme";
import getAgentsStore from "../../../../stores/agents";

const setQueryString = (query: string) => {
    getAgentsStore().setAgentsNameQuery(query);
    getAgentsStore().getAgentsByAgentName();
}

const setOptions = (options: { id: number; name: string }[]) => {
    if (options.length > 0) {
        const optionsIDs = options.map(({id}) => id);
        getEventsStore().setSelectedAgentsID(optionsIDs);
    }
}

const onAddNewValuePressed = () => {
    getNavigationStore().navigateTo('patients');
}

const AgentsAutocompleteSelector = ComponentThemeWrapper<{ isEnabled: boolean }>(({isEnabled}) => {
    const data = getAgentsStore().agentsOptions.get();
    const isLoading = getAgentsStore().isAutoCompleteLoading.get();
    const queryString = getAgentsStore().agentsNameQuery.get();

    return <CustomAutocompleteMultiple
        isEnabled={isEnabled}
        label={"AGENT_AUTOCOMPLETE"}
        isLoading={isLoading}
        options={data}
        queryString={queryString}
        setQueryString={setQueryString}
        setOptions={setOptions}
        onAddNewValuePressed={onAddNewValuePressed}
    />
})
export default AgentsAutocompleteSelector