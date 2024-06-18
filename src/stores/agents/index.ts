import memoize from "lodash/memoize";
import {observable, runInAction} from "mobx";
import {TAgent, TGender} from "../../types/data.ts";
import apiAdapter from "../../api";
import {TListEntry} from "../../types/ui.ts";
import dateHelper from "../../utils/dateHelper.ts";
import {GENDER_IDS, GENDER_LABELS} from "../../constants/lists.ts";

class AgentsStore {
    agents = observable.box<TAgent[]>([])
    errorMessage = observable.box<string>("")
    isEditModalOpen = observable.box<boolean>(false)

    id = observable.box<number>(-1);
    station = observable.box("");
    dateOfBirth = observable.box<string>("2024-06-01");
    gender = observable.box<TListEntry<TGender>>({id: -1, label: "", value: ""});
    name = observable.box("");
    phone = observable.box("");


    setErrorMessage = (errorMessage: string) => {
        runInAction(
            () => {
                this.errorMessage.set(errorMessage)
            }
        )
    }

    setAgents = (agents: TAgent[]) => {
        runInAction(() => {
            this.agents.set(agents)
        })
    }

    addAgent = (agent: TAgent) => {
        console.log("ADD AGENT", agent)
        runInAction(() => {
            this.agents.get().push(agent)
        })
    }

    setIsEditModalOpen = (isOpen: boolean) => {
        runInAction(() => {
            this.isEditModalOpen.set(isOpen)
        })
    }

    setID = (id: number) => {
        runInAction(() => {
            this.id.set(id);
        });
    }

    setStation = (value: string) => {
        runInAction(() => {
            this.station.set(value);
        });
    }

    setDateOfBirth = (dateOfBirth: string) => {
        runInAction(() => {
            this.dateOfBirth.set(dateOfBirth);
        });
    }

    setGender = (gender: TListEntry<TGender>) => {
        runInAction(() => {
            this.gender.set(gender);
        });
    }

    setName = (value: string) => {
        runInAction(() => {
            this.name.set(value);
        });
    }

    setPhone = (value: string) => {
        runInAction(() => {
            this.phone.set(value);
        });
    }

    createAgent = async () => {
        const newAgent: TAgent = {
            id: -1,
            admin_id: -1,
            name: this.name.get(),
            phone: this.phone.get(),
            station: this.station.get(),
            date_of_birth: this.dateOfBirth.get(),
            gender: this.gender.get().value,
            is_active: true,
            created_on: dateHelper.getCurrentDate()
        }
        console.log("newAgent", newAgent)
        const result = await apiAdapter.createAgent(newAgent)
        const code = result.code ?? "ERROR"
        console.log("result", result, "code", code)
        if (code === "SUCCESS") {
            this.addAgent(newAgent)
        }
    }

    getAgents = async () => {
        const result = await apiAdapter.getAgents()
        const code = result.status ?? "ERROR"
        if (code === "SUCCESS") {
            const agents = result.data ?? []
            this.setAgents(agents)
        } else {
            const errorMessage = result.error.errorMessage ?? ""
            this.setErrorMessage(errorMessage)
        }
    }

    showEditAgentModal = (row: TAgent) => {
        runInAction(() => {
            this.setName(row.name)
            const gender = row.gender
            this.setGender({id: GENDER_IDS[gender], label: GENDER_LABELS[gender], value: row.gender})
            this.setPhone(row.phone)
            this.setStation(row.station)
            this.setDateOfBirth(row.date_of_birth)
            this.setIsEditModalOpen(true)
        })
    }

    closeEditAgentModal = () => {
        runInAction(() => {
            this.setIsEditModalOpen(false)
        })
    }

    updateAgent =async () => {
    }

    deactivateAgent = (row: TAgent) => {
        console.log(row.id)
    }

}

const getAgentsStore = memoize(() => new AgentsStore(), () =>
    1
)
export default getAgentsStore