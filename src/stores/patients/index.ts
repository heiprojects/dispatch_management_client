import memoize from "lodash/memoize";
import {computed, observable, runInAction} from "mobx";
import {TPatient} from "../../types/data.ts";
import apiAdapter from "../../api";
import getAuthStore from "../auth";
import {TCreatePatientRequest, TUpdatePatientRequest} from "../../types/server.ts";
import dateHelper from "../../utils/dateHelper.ts";
import {DEFAULT_DATE_TIME} from "../../constants/defaults.ts";

class PatientsStore {
    patients = observable.box<TPatient[]>([])
    totalRows = observable.box<number>(0)
    previous = observable.box<number>(0)
    next = observable.box<number>(0)

    isLoading = observable.box<boolean>(false)
    errorMessage = observable.box<string>("")
    isCreateModalOpen = observable.box<boolean>(false)
    isEditModalOpen = observable.box<boolean>(false)

    id = observable.box<number>(-1);
    location = observable.box("");
    dateOfBirth = observable.box<string>("2024-06-01");
    name = observable.box("");

    isAutoCompleteLoading = observable.box<boolean>(false)
    patientNameQuery = observable.box<string>("")
    patientsQueryResult = observable.box<TPatient[]>([])

    patientsOptions = computed((): { id: number; name: string }[] => {
        const data = this.patientsQueryResult.get()
        return data.map((p) => ({
            id: p.id,
            name: p.name,
        }))
    })

    isCreatePatientSubmitButtonEnabled = computed(() => {
        return this.name.get().length > 0
            && this.location.get().length > 0
            && this.dateOfBirth.get().length > 0
    })


    setIsLoading = (isLoading: boolean) => {
        runInAction(() => {
            this.isLoading.set(isLoading)
        })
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

    setPatients = (patients: TPatient[]) => {
        runInAction(() => {
            this.patients.set(patients)
        })
    }

    addPatient = (patient: TPatient) => {
        runInAction(() => {
            this.patients.get().push(patient)
        })
    }

    updatePatient = (patient: TPatient) => {
        const index = this.patients.get().findIndex((p) => p.id === patient.id)
        if (index > -1) {
            runInAction(() => {
                this.patients.get()[index] = patient
            })
        }
    }

    setID = (id: number) => {
        runInAction(() => {
            this.id.set(id);
        });
    }

    setLocation = (location: string) => {
        runInAction(() => {
            this.location.set(location);
        });
    }

    setDateOfBirth = (dateOfBirth: string) => {
        runInAction(() => {
            this.dateOfBirth.set(dateOfBirth);
        });
    }

    setName = (value: string) => {
        runInAction(() => {
            this.name.set(value);
        });
    }

    setPatientNameQuery = (value: string) => {
        runInAction(() => {
            this.patientNameQuery.set(value);
        })
    }

    setPatientsQueryResult = (patients: TPatient[]) => {
        runInAction(() => {
            this.patientsQueryResult.set(patients)
        })
    }

    setAutoCompleteLoading = (isLoading: boolean) => {
        runInAction(() => {
            this.isAutoCompleteLoading.set(isLoading)
        })
    }

    checkUnique = (patient: TPatient) => {
        return this.patients.get().findIndex((p) => p.id === patient.id) === -1
    }

    createPatient = async () => {
        const newPatient: TCreatePatientRequest = {
            admin: getAuthStore().admin_id.get(),
            name: this.name.get(),
            location: this.location.get(),
            date_of_birth: this.dateOfBirth.get(),
            is_active: true
        }
        const result = await apiAdapter.createPatient(newPatient)
        const code = result.status ?? "ERROR"
        if (code === "SUCCESS") {
            const newPatient = {
                id: result.data?.id ?? -1,
                admin: result.data?.admin ?? -1,
                name: result.data?.name ?? "",
                location: result.data?.location ?? "",
                date_of_birth: result.data?.date_of_birth ?? "",
                is_active: result.data?.is_active ?? false,
                created_at: dateHelper.getFormattedDate(new Date(result.data?.created_at ?? DEFAULT_DATE_TIME)),
                updated_at: dateHelper.getFormattedDate(new Date(result.data?.updated_at ?? DEFAULT_DATE_TIME)),
            }
            this.addPatient(newPatient)
        }
    }

    getPatients = async (pageNumber: number) => {
        if(this.isLoading.get()){
            return
        }
        this.setIsLoading(true)

        const result = await apiAdapter.getPatients(pageNumber)
        const code = result.status ?? "ERROR"
        if (code === "SUCCESS") {
            const patients = result.data?.results ?? []
            const count = result.data?.count ?? 0
            const next = result.data?.next ?? "=0"
            const nextNumber = parseInt(next.split("=")[1])
            const previous = result.data?.previous ?? "=0"
            const previousNumber = parseInt(previous.split("=")[1])

            patients.forEach((patient) => {
                const parsedPatient = {
                    id: patient.id ?? -1,
                    admin: patient.admin ?? -1,
                    name: patient.name ?? "",
                    location: patient.location ?? "",
                    date_of_birth: patient.date_of_birth ?? "",
                    is_active: patient.is_active ?? false,
                    created_at: dateHelper.getFormattedDate(new Date(patient.created_at ?? DEFAULT_DATE_TIME)),
                    updated_at: dateHelper.getFormattedDate(new Date(patient.updated_at ?? DEFAULT_DATE_TIME)),
                }
                if (this.checkUnique(parsedPatient)) {
                    this.addPatient(parsedPatient)
                } else {
                    this.updatePatient(parsedPatient)
                }
            })

            runInAction(() => {
                this.setTotalRows(count)
                this.setNext(nextNumber)
                this.setPrevious(previousNumber)
            })
        }
        this.setIsLoading(false)
    }

    loadMore = async () => {
        const next = this.next.get()
        if (next !== 0) {
            await this.getPatients(next)
        }
    }

    showEditPatientModal = (row: TPatient) => {
        runInAction(() => {
            this.setID(row.id)
            this.setName(row.name)
            this.setLocation(row.location)
            this.setDateOfBirth(row.date_of_birth)
            this.setIsEditModalOpen(true)
        })
    }

    closeCreatePatientModal = () => {
        runInAction(() => {
            this.setIsCreateModalOpen(false)
        })
    }

    closeEditPatientModal = () => {
        runInAction(() => {
            this.setIsEditModalOpen(false)
        })
    }

    updatePatientData = async () => {
        const editedPatientID = this.id.get()
        const patientUpdateData: TUpdatePatientRequest = {
            id: editedPatientID,
            name: this.name.get(),
            location: this.location.get(),
            date_of_birth: this.dateOfBirth.get(),
        }
        const result = await apiAdapter.updatePatient(patientUpdateData)
        const status = result.status ?? 'ERROR'
        if (status === "SUCCESS") {
            const updatedPatientIndex = this.patients.get().findIndex(patient => patient.id === editedPatientID)
            if (updatedPatientIndex > -1) {
                runInAction(() => {
                    this.patients.get()[updatedPatientIndex] = Object.assign(this.patients.get()[updatedPatientIndex], patientUpdateData)
                })
            }
        }
    }


    changePatientStatus = async (row: TPatient) => {
        const targetPatientID = row.id
        const deactivatedPatientIndex = this.patients.get().findIndex(patient => patient.id === targetPatientID)
        if (deactivatedPatientIndex === -1) {
            return
        }

        const currentStatus = this.patients.get()[deactivatedPatientIndex].is_active
        let result;
        if (currentStatus) {
            result = await apiAdapter.deactivatePatient({id: targetPatientID})
        } else {
            result = await apiAdapter.activatePatient({id: targetPatientID})
        }

        const status = result.status ?? 'ERROR'
        if (status === "SUCCESS") {
            if (deactivatedPatientIndex > -1) {
                runInAction(() => {
                    this.patients.get()[deactivatedPatientIndex].is_active = !currentStatus
                })
            }
        }
    }

    getPatientsByPatientName = async () => {
        const patientNameQuery = this.patientNameQuery.get();
        if(patientNameQuery === ""){
            this.setPatientsQueryResult([])
            return;
        }

        if(this.isAutoCompleteLoading.get()){
            return;
        }
        this.setAutoCompleteLoading(true);

        const result = await apiAdapter.getPatientsByNames(patientNameQuery)
        if (result.status === "SUCCESS") {
            const patients = result.data ?? []
            const parsedPatients = patients.map((patient) => {
                return {
                    id: patient.id,
                    admin: patient.admin,
                    name: patient.name,
                    location: patient.location,
                    date_of_birth: patient.date_of_birth,
                    is_active: patient.is_active,
                    created_at: dateHelper.getFormattedDate(new Date(patient.created_at)),
                    updated_at: dateHelper.getFormattedDate(new Date(patient.updated_at)),
                }
            })
            runInAction(() => {
                this.setPatientsQueryResult(parsedPatients)
            })
        }

        this.setAutoCompleteLoading(false)
    }
}

const getPatientsStore = memoize(() => new PatientsStore(), () =>
    1
)
export default getPatientsStore