import {memoize} from "lodash";
import {TEvent} from "../../types/data.ts";
import {observable} from "mobx";
import {MOCK_DASHBOARD_DATA} from "../../constants/mock.ts";


class DashboardStore {
    data = observable.box<TEvent[]>(MOCK_DASHBOARD_DATA)

    handleCardClick = (event: TEvent) => {
        alert(`Event clicked: ${event.patient.name}`);
    };

}

const getDashboardStore = memoize(() => new DashboardStore(), () => 1)
export default getDashboardStore