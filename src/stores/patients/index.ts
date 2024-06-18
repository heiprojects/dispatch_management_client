import memoize from "lodash/memoize";
import {observable, runInAction} from "mobx";
import {TPatient} from "../../types/data.ts";
import apiAdapter from "../../api";
import dateHelper from "../../utils/dateHelper.ts";

class PatientsStore {
    patients = observable.box<TPatient[]>([])

    location = observable.box("");
    dateOfBirth = observable.box<string>("2024-06-01");
    name = observable.box("");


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


    createPatient = async () => {
        const newPatient: TPatient = {
            id: -1,
            admin_id: -1,
            name: this.name.get(),
            location: this.location.get(),
            date_of_birth: this.dateOfBirth.get(),
            created_at: dateHelper.getCurrentDate(),
            updated_at: dateHelper.getCurrentDate(),
        }
        const result = await apiAdapter.createPatient(newPatient)
        const code = result.code ?? "ERROR"
        if (code === "SUCCESS") {
            this.addPatient(newPatient)
        }
    }

    getPatients = async () => {
        const result = await apiAdapter.getPatients({})
        const code = result.code ?? "ERROR"
        if (code === "SUCCESS") {
            const patients = result.data ?? []
            this.setPatients(patients)
        }
    }

    showEditPatientModal = (row: TPatient) => {
        console.log("SHOW EDIT PATIENT MODAL", row)
    }

    deletePatient = async (id: number) => {
        const result = await apiAdapter.deletePatient({id})
        const code = result.code ?? "ERROR"
        if (code === "SUCCESS") {
            runInAction(() => {
                this.patients.get().filter(patient => patient.id !== id)
            })
        }
    }

}

const getPatientsStore = memoize(() => new PatientsStore(), () =>
    1
)
export default getPatientsStore