import {memoize} from "lodash";
import {TEvent} from "../../types/data.ts";
import {observable} from "mobx";


class DashboardStore {
    data = observable.box<TEvent[]>([])


    handleCardClick = (event: TEvent) => {
        alert(`Event clicked: ${event.patient.name}`);
    };

}

const getDashboardStore = memoize(() => new DashboardStore(), () => 1)
export default getDashboardStore