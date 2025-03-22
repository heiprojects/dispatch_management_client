import {computed, observable, runInAction} from "mobx";
import {TChiefComplaint} from "../../types/data.ts";
import memoize from "lodash/memoize"
import apiAdapter from "../../api";

class ChiefComplaintsStore {
    isAutoCompleteLoading = observable.box<boolean>(false)
    chiefComplaintsNameQuery = observable.box<string>("")
    chiefComplaintsQueryResult = observable.box<TChiefComplaint[]>([])

    chiefComplaintsOptions = computed((): { id: number; name: string }[] => {
        const data = this.chiefComplaintsQueryResult.get()
        return data.map((p) => ({
            id: p.id,
            name: p.type,
        }))
    })

    setChiefComplaintsNameQuery = (query: string) => {
        runInAction(() => {
            this.chiefComplaintsNameQuery.set(query)
        })
    }

    setChiefComplaintsQueryResult = (result: TChiefComplaint[]) => {
        runInAction(() => {
            this.chiefComplaintsQueryResult.set(result)
        })
    }

    setIsAutoCompleteLoading = (isLoading: boolean) => {
        runInAction(() => {
            this.isAutoCompleteLoading.set(isLoading)
        })
    }

    getChiefComplaintByComplaintName = async () => {
        const chiefComplaintsNameQuery = this.chiefComplaintsNameQuery.get();
        if (chiefComplaintsNameQuery === "") {
            this.setChiefComplaintsQueryResult([])
            return;
        }

        if (this.isAutoCompleteLoading.get()) {
            return;
        }
        this.setIsAutoCompleteLoading(true);

        const result = await apiAdapter.getChiefComplaintsByNames(chiefComplaintsNameQuery)
        if (result.status === "SUCCESS") {
            const chiefComplaints = result.data ?? []
            const parsedAgents = chiefComplaints.map((chiefComplaint) => {
                return {
                    id: chiefComplaint.id ?? -1,
                    type: chiefComplaint.type ?? ""
                }
            })
            runInAction(() => {
                this.setChiefComplaintsQueryResult(parsedAgents)
            })
        }
        this.setIsAutoCompleteLoading(false)
    }
}

const getChiefComplaintsStore = memoize(() => new ChiefComplaintsStore(), () => 1
);
export default getChiefComplaintsStore;