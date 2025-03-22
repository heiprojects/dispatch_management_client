import memoize from "lodash/memoize";
import {computed, observable, runInAction} from "mobx";
import {TAgent, TGenderObject} from "../../types/data.ts";
import apiAdapter from "../../api";
import dateHelper from "../../utils/dateHelper.ts";
import {TCreateAgentRequest, TUpdateAgentRequest} from "../../types/server.ts";
import getAuthStore from "../auth";
import getListsStore from "../lists";
import {DEFAULT_DATE_TIME} from "../../constants/defaults.ts";
import {isValidLebanesePhoneNumber, isValidPhoneNumber} from "../../utils/phone.ts";
import {LEBANON_COUNTRY_CODE_ID, TCountryCode} from "../../constants/country-phone-codes.ts";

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
    gender = observable.box<TGenderObject>({id: -1, gender: ""});
    dateOfBirth = observable.box<string>("2024-06-01");
    name = observable.box("");
    countryCode = observable.box<TCountryCode>("+961");
    countryCodeID = observable.box<number>(LEBANON_COUNTRY_CODE_ID);
    phone = observable.box("");

    isAutoCompleteLoading = observable.box<boolean>(false)
    agentsNameQuery = observable.box<string>("")
    agentsQueryResult = observable.box<TAgent[]>([])

    isPhoneNumberValid = computed(() => {
        const phoneNumber = this.phone.get()
        return phoneNumber.length > 0
            && isValidPhoneNumber(phoneNumber)
            && !(this.countryCode.get() === "+961" && !isValidLebanesePhoneNumber(phoneNumber))
    })

    isCreateAgentSubmitButtonEnabled = computed(() => {
        return this.name.get().length > 0
            && this.countryCodeID.get() > -1
            && this.isPhoneNumberValid.get()
            && this.gender.get().id > -1
            && this.dateOfBirth.get().length > 0
    })

    agentsOptions = computed((): { id: number; name: string }[] => {
        const data = this.agentsQueryResult.get()
        return data.map((p) => ({
            id: p.id,
            name: p.name,
        }))
    })

    setAgentsNameQuery = (query: string) => {
        runInAction(() => {
            this.agentsNameQuery.set(query)
        })
    }

    setAgentsQueryResult = (result: TAgent[]) => {
        runInAction(() => {
            this.agentsQueryResult.set(result)
        })
    }

    setIsAutoCompleteLoading = (isLoading: boolean) => {
        runInAction(() => {
            this.isAutoCompleteLoading.set(isLoading)
        })
    }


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
        runInAction(() => {
            this.agents.get().push(agent)
        })
    }

    removeAgent = (agentID: number) => {
        const agentIndex = this.agents.get().findIndex(a => a.id === agentID)
        if (agentIndex > -1) {
            runInAction(() => {
                this.agents.set(this.agents.get().filter((_, index) => index !== agentIndex));
            })
        }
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

    setCountryCode = (value: TCountryCode) => {
        runInAction(() => {
            this.countryCode.set(value);
        });
    }

    setCountryCodeID = (value: number) => {
        runInAction(() => {
            this.countryCodeID.set(value);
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
            date_of_birth: this.dateOfBirth.get(),
            gender: this.gender.get().id,
            is_active: true
        }
        const result = await apiAdapter.createAgent(newAgent)
        const code = result.status ?? "ERROR"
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
        console.log("result - getAgents", result)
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
                    name: agent.name ?? "",
                    gender: agent.gender ?? "",
                    phone: agent.phone ?? "",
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
        runInAction(() => {
            this.setID(row.id)
            this.setName(row.name)
            this.setGender(genderObject)
            this.setPhone(row.phone)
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

    deactivateAgent = async () => {
        const targetAgentID = this.id.get();
        const agentIndexToDeactivate = this.agents.get().findIndex(agent => agent.id === targetAgentID)
        if (agentIndexToDeactivate === -1) {
            return
        }

        const result = await apiAdapter.deactivateAgent({id: targetAgentID})
        const status = result.status ?? 'ERROR'
        if (status === "SUCCESS") {
            if (agentIndexToDeactivate > -1) {
                runInAction(() => {
                    this.removeAgent(targetAgentID)
                })
            }
        }
    }

    getAgentsByAgentName = async () => {
        const agentsNameQuery = this.agentsNameQuery.get();
        if (agentsNameQuery === "") {
            this.setAgentsQueryResult([])
            return;
        }

        if (this.isAutoCompleteLoading.get()) {
            return;
        }
        this.setIsAutoCompleteLoading(true);

        const result = await apiAdapter.getAgentsByNames(agentsNameQuery)
        if (result.status === "SUCCESS") {
            const agents = result.data ?? []
            const parsedAgents = agents.map((agent) => {
                return {
                    id: agent.id ?? -1,
                    name: agent.name ?? "",
                    gender: agent.gender ?? "",
                    phone: agent.phone ?? "",
                    date_of_birth: agent.date_of_birth ?? "",
                    is_active: agent.is_active ?? true,
                    created_at: dateHelper.getFormattedDate(new Date(agent.created_at ?? DEFAULT_DATE_TIME)),
                    updated_at: dateHelper.getFormattedDate(new Date(agent.updated_at ?? DEFAULT_DATE_TIME)),
                }
            })
            runInAction(() => {
                this.setAgentsQueryResult(parsedAgents)
            })
        }
        this.setIsAutoCompleteLoading(false)
    }

}

const getAgentsStore = memoize(() => new AgentsStore(), () =>
    1
)
export default getAgentsStore