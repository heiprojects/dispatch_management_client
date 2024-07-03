import memoize from "lodash/memoize";
import {computed, observable, runInAction} from "mobx";
import {TAgent, TGenderObject, TStationObject} from "../../types/data.ts";
import apiAdapter from "../../api";
import dateHelper from "../../utils/dateHelper.ts";
import {TCreateAgentRequest, TUpdateAgentRequest} from "../../types/server.ts";
import getAuthStore from "../auth";
import getListsStore from "../lists";
import {DEFAULT_DATE_TIME} from "../../constants/defaults.ts";

class AgentsStore {
    agents = observable.box<TAgent[]>([])
    totalRows = observable.box<number>(0)
    previous = observable.box<number>(0)
    next = observable.box<number>(0)

    isLoading = observable.box<boolean>(false)
    errorMessage = observable.box<string>("")
    isCreateModalOpen = observable.box<boolean>(false)
    isEditModalOpen = observable.box<boolean>(false)

    id = observable.box<number>(-1);
    station = observable.box<TStationObject>({id: -1, name: "", location: "", is_active: true});
    gender = observable.box<TGenderObject>({id: -1, gender: ""});
    dateOfBirth = observable.box<string>("2024-06-01");
    name = observable.box("");
    phone = observable.box("");

    isPhoneNumberValid = computed(() => {
        return this.phone.get().length > 0
            && this.phone.get().length === 8
            && !isNaN(parseInt(this.phone.get()))
            && `${parseInt(this.phone.get())}` === this.phone.get()
    })

    isCreateAgentSubmitButtonEnabled = computed(() => {
        return this.name.get().length > 0
            && this.phone.get().length > 0
            && this.isPhoneNumberValid.get()
            && this.station.get().id > -1
            && this.gender.get().id > -1
            && this.dateOfBirth.get().length > 0
    })

    setIsLoading = (isLoading: boolean) => {
        runInAction(() => {
            this.isLoading.set(isLoading)
        })
    }

    setTotalRows = (totalRows: number) => {
        runInAction(() => {
            this.totalRows.set(totalRows)
        })
    }

    setPrevious = (previous: number) => {
        runInAction(() => {
            this.previous.set(previous)
        })
    }

    setNext = (next: number) => {
        runInAction(() => {
            this.next.set(next)
        })
    }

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

    updateAgent = (agent: TAgent) => {
        const agentIndex = this.agents.get().findIndex(a => a.id === agent.id)
        if (agentIndex > -1) {
            runInAction(() => {
                this.agents.get()[agentIndex] = agent
            })
        }
    }

    setIsCreateModalOpen = (isOpen: boolean) => {
        runInAction(() => {
            this.isCreateModalOpen.set(isOpen)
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

    setStation = (value: TStationObject) => {
        runInAction(() => {
            this.station.set(value);
        });
    }

    setDateOfBirth = (dateOfBirth: string) => {
        runInAction(() => {
            this.dateOfBirth.set(dateOfBirth);
        });
    }

    setGender = (gender: TGenderObject) => {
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


    checkUnique = (agent: TAgent) => {
        const agentIndex = this.agents.get().findIndex(a => a.id === agent.id)
        return agentIndex === -1
    }

    createAgent = async () => {
        const newAgent: TCreateAgentRequest = {
            admin: getAuthStore().admin_id.get(),
            name: this.name.get(),
            phone: this.phone.get(),
            station: this.station.get().id,
            date_of_birth: this.dateOfBirth.get(),
            gender: this.gender.get().id,
            is_active: true
        }
        const result = await apiAdapter.createAgent(newAgent)
        const code = result.status ?? "ERROR"
        console.log("result", result)
        if (code === "SUCCESS") {
            if (result?.data) {
                this.addAgent(result?.data)
            }
        }
    }

    getAgents = async (pageNumber: number) => {
        if (this.isLoading.get()) {
            return;
        }
        this.setIsLoading(true)

        const result = await apiAdapter.getAgents(pageNumber)
        const code = result.status ?? "ERROR"
        if (code === "SUCCESS") {
            const agents = result.data?.results ?? []
            const count = result.data?.count ?? 0
            const next = result.data?.next ?? "=0"
            const nextNumber = parseInt(next.split("=")[1])
            const previous = result.data?.previous ?? "=0"
            const previousNumber = parseInt(previous.split("=")[1])

            agents.forEach((agent: TAgent) => {
                const parsedAgent = {
                    id: agent.id ?? -1,
                    admin: agent.admin ?? -1,
                    name: agent.name ?? "",
                    gender: agent.gender ?? "",
                    phone: agent.phone ?? "",
                    station: agent.station ?? "",
                    role: agent.role ?? -1,
                    date_of_birth: agent.date_of_birth ?? "",
                    is_active: agent.is_active ?? true,
                    created_at: dateHelper.getFormattedDate(new Date(agent.created_at ?? DEFAULT_DATE_TIME)),
                    updated_at: dateHelper.getFormattedDate(new Date(agent.updated_at ?? DEFAULT_DATE_TIME)),
                }
                if (this.checkUnique(agent)) {
                    this.addAgent(parsedAgent)
                } else {
                    this.updateAgent(parsedAgent)
                }
            })

            runInAction(() => {
                this.setNext(nextNumber)
                this.setPrevious(previousNumber)
                this.setTotalRows(count)
            })
        } else {
            const errorMessage = result.error.errorMessage ?? ""
            this.setErrorMessage(errorMessage)
        }

        this.setIsLoading(false)
    }

    loadMore = async () => {
        const next = this.next.get()
        if (next !== 0) {
            await this.getAgents(next)
        }
    }

    showEditAgentModal = (row: TAgent) => {
        const genderObject = getListsStore().getGenderObject(row.gender)
        const stationObject = getListsStore().getStationObject(row.station)
        console.log()
        runInAction(() => {
            this.setID(row.id)
            this.setName(row.name)
            this.setGender(genderObject)
            this.setPhone(row.phone)
            this.setStation(stationObject)
            this.setDateOfBirth(row.date_of_birth)
            this.setIsEditModalOpen(true)
        })
    }

    closeCreateAgentModal = () => {
        runInAction(() => {
            this.setIsCreateModalOpen(false)
        })
    }

    closeEditAgentModal = () => {
        runInAction(() => {
            this.setIsEditModalOpen(false)
        })
    }

    updateAgentData = async () => {
        const editedAgentID = this.id.get()
        const agentUpdateData: TUpdateAgentRequest = {
            id: editedAgentID,
            name: this.name.get(),
            phone: this.phone.get(),
            station: this.station.get().id,
            date_of_birth: this.dateOfBirth.get(),
            gender: this.gender.get().id,
        }
        const result = await apiAdapter.updateAgent(agentUpdateData)
        const status = result.status ?? 'ERROR'
        if (status === "SUCCESS") {
            const updatedAgentIndex = this.agents.get().findIndex(agent => agent.id === editedAgentID)
            if (updatedAgentIndex > -1) {
                runInAction(() => {
                    this.agents.get()[updatedAgentIndex] = Object.assign(this.agents.get()[updatedAgentIndex], agentUpdateData)
                })
            }
        }
    }

    changeAgentStatus = async (row: TAgent) => {
        const targetAgentID = row.id
        const deactivatedAgentIndex = this.agents.get().findIndex(agent => agent.id === targetAgentID)
        console.log("deactivatedAgentIndex", deactivatedAgentIndex)
        if (deactivatedAgentIndex === -1) {
            return
        }

        const currentStatus = this.agents.get()[deactivatedAgentIndex].is_active
        let result;
        if (currentStatus) {
            result = await apiAdapter.deactivateAgent({id: targetAgentID})
        } else {
            result = await apiAdapter.activateAgent({id: targetAgentID})
        }

        const status = result.status ?? 'ERROR'
        if (status === "SUCCESS") {
            if (deactivatedAgentIndex > -1) {
                console.log("UPDATE TO OTHER STATUS")
                runInAction(() => {
                    this.agents.get()[deactivatedAgentIndex].is_active = !currentStatus
                })
            }
        }

    }

}

const getAgentsStore = memoize(() => new AgentsStore(), () =>
    1
)
export default getAgentsStore