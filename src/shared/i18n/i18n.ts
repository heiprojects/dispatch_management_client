import {IObservableValue, observable, runInAction} from "mobx";

export type TLanguage = "ENG"

export type TI18nKeys =
    "PROJECT_TITLE"
    | "DASHBOARD_NAVBAR"
    | "AGENTS_NAVBAR"
    | "PATIENTS_NAVBAR"
    | "EVENTS_NAVBAR"
    | "ITEMS_NAVBAR"
    | "CANCEL"
    | "CREATE_AGENT_MODAL_TITLE"
    | "UPDATE_AGENT_MODAL_TITLE"
    | "SHOW_AGENTS"
    | "SIGN_IN_BUTTON"
    | "GENDER_LIST_LABEL"
    | "DATE_PICKER_LABEL"
    | "LOCATION_INPUT_LABEL"
    | "CREATE_AGENT_BUTTON"
    | "PHONE_INPUT_LABEL"
    | "NAME_INPUT_LABEL"
    | "SHOW_PATIENTS"
    | "CREATE_PATIENT_BUTTON"
    | "CREATE_PATIENT_MODAL_TITLE"
    | "CREATE_INSTRUMENT_BUTTON"
    | "CREATE_INSTRUMENT_MODAL_TITLE"
    | "UPDATE_INSTRUMENT_BUTTON"
    | "UPDATE_INSTRUMENT_MODAL_TITLE"
    | "QUANTITY_INPUT_LABEL"
    | "SHOW_INSTRUMENTS"
    | "ROWS_PER_PAGE"
    | "NO_DATA_AVAILABLE"
    | "EDIT_COLUMN"
    | "DEACTIVATE_COLUMN"
    | "DELETE_COLUMN"
    | "DELETE_AGENT_BUTTON"
    | "NONE_VALUE"
    | "GENDER_MALE"
    | "GENDER_FEMALE"
    | "HAPPENING_NOW"
    | "COMPLETED_EVENTS"
    | "EVENT_MANAGEMENT"
    | "CREATE_EVENT_MODAL_TITLE"
    | "UPDATE_EVENT_MODAL_TITLE"
    | "SHOW_EVENTS"
    | "UPDATE_EVENT_BUTTON"
    | "CREATE_EVENT_BUTTON"
    | "UPDATE_PATIENT_MODAL_TITLE"
    | "UPDATE_PATIENT_BUTTON"
    | "DELETE_PATIENT_BUTTON"
    | "DELETE_EVENT_BUTTON"
    | "SIGN_OUT_BUTTON"
    | "PATIENT_AUTOCOMPLETE"
    | "CHIEF_COMPLAINTS_AUTOCOMPLETE"
    | "COUNTRY_CODE_LABEL"
    | "AGENT_AUTOCOMPLETE"

export type TI18nData = {
    ENG: string;
};
export type TI18n = {
    language: IObservableValue<TLanguage>;
    LANGUAGES: { [key in TI18nKeys]: TI18nData };
    setLanguage: (language: TLanguage) => void;
    get: (message: TI18nKeys) => string;
    getWithExtraData: (key: TI18nKeys, extraData: string) => string;
};

const i18n: TI18n = {
    language: observable.box<TLanguage>("ENG"),
    LANGUAGES: {
        PROJECT_TITLE: {
            ENG: "Dispatch System",
        },
        DASHBOARD_NAVBAR: {
            ENG: "Dashboard",
        },
        AGENTS_NAVBAR: {
            ENG: "Agents",
        },
        PATIENTS_NAVBAR: {
            ENG: "Patients",
        },
        EVENTS_NAVBAR: {
            ENG: "Events",
        },
        ITEMS_NAVBAR: {
            ENG: "Instruments",
        },
        CANCEL: {
            ENG: "Cancel"
        },
        CREATE_AGENT_MODAL_TITLE: {
            ENG: "Create agents"
        },
        SHOW_AGENTS: {
            ENG: "Refresh agents"
        },
        SIGN_IN_BUTTON: {
            ENG: "Sign in"
        },
        GENDER_LIST_LABEL: {
            ENG: "Gender"
        },
        DATE_PICKER_LABEL: {
            ENG: "Date of Birth"
        },

        LOCATION_INPUT_LABEL: {
            ENG: "Location"
        },
        QUANTITY_INPUT_LABEL: {
            ENG: "Quantity"
        },
        CREATE_AGENT_BUTTON: {
            ENG: "Create agent"
        },
        PHONE_INPUT_LABEL: {
            ENG: "Phone"
        },
        NAME_INPUT_LABEL: {
            ENG: "Name"
        },
        SHOW_PATIENTS: {
            ENG: "Refresh patients"
        },
        CREATE_PATIENT_BUTTON: {
            ENG: "Create patient"
        },
        CREATE_PATIENT_MODAL_TITLE: {
            ENG: "Create patients"
        },
        UPDATE_PATIENT_MODAL_TITLE: {
            ENG: "Update patients"
        },
        UPDATE_PATIENT_BUTTON: {
            ENG: "Update Patient"
        },
        DELETE_PATIENT_BUTTON: {
            ENG: "Deactivate Patient"
        },
        CREATE_INSTRUMENT_BUTTON: {
            ENG: "Create instrument"
        },
        CREATE_INSTRUMENT_MODAL_TITLE: {
            ENG: "Create instruments"
        },
        UPDATE_INSTRUMENT_BUTTON: {
            ENG: "Update instrument"
        },
        UPDATE_INSTRUMENT_MODAL_TITLE: {
            ENG: "Update instruments"
        },
        SHOW_INSTRUMENTS: {
            ENG: "Refresh Instruments"
        },
        ROWS_PER_PAGE: {
            ENG: "Rows per page"
        },
        NO_DATA_AVAILABLE: {
            ENG: "No data available"
        },
        EDIT_COLUMN: {
            ENG: "Edit"
        },
        DEACTIVATE_COLUMN: {
            ENG: "Deactivate"
        },
        DELETE_COLUMN: {
            ENG: "Delete"
        },
        DELETE_AGENT_BUTTON: {
            ENG: "Deactivate agent"
        },
        UPDATE_AGENT_MODAL_TITLE: {
            ENG: "Update Agents"
        },
        NONE_VALUE: {
            ENG: "None"
        },
        GENDER_MALE: {
            ENG: "Male"
        },
        GENDER_FEMALE: {
            ENG: "Female"
        },
        HAPPENING_NOW: {
            ENG: "Happening now"
        },
        COMPLETED_EVENTS: {
            ENG: "Completed events"
        },
        EVENT_MANAGEMENT: {
            ENG: "Event Management"
        },
        CREATE_EVENT_MODAL_TITLE: {
            ENG: "Create Events"
        },
        UPDATE_EVENT_MODAL_TITLE: {
            ENG: "Update Events"
        },
        SHOW_EVENTS: {
            ENG: "Refresh Events"
        },
        UPDATE_EVENT_BUTTON: {
            ENG: "Update Event"
        },
        DELETE_EVENT_BUTTON: {
            ENG: "Delete Event"
        },
        CREATE_EVENT_BUTTON: {
            ENG: "Create Event"
        },
        SIGN_OUT_BUTTON: {
            ENG: "Sign Out"
        },
        PATIENT_AUTOCOMPLETE: {
            ENG: "Select Patient"
        },
        AGENT_AUTOCOMPLETE: {
            ENG: "Select Agent"
        },
        CHIEF_COMPLAINTS_AUTOCOMPLETE: {
            ENG: "Select Chief Complaint"
        },
        COUNTRY_CODE_LABEL: {
            ENG: "Country Code"
        }
    },
    setLanguage(language: TLanguage) {
        runInAction(() => {
            this.language.set(language)
        })
    },
    get(key: TI18nKeys) {
        const language = this.language.get();
        return this.LANGUAGES[key] === undefined ||
        this.LANGUAGES[key][language] === undefined
            ? key
            : this.LANGUAGES[key][language];
    },
    getWithExtraData(key: TI18nKeys, extraData: string) {
        const language = this.language.get();
        const newMessage =
            !this.LANGUAGES[key] || this.LANGUAGES[key][language] === undefined
                ? key
                : this.LANGUAGES[key][language];
        if (newMessage.indexOf("%EXTRA_DATA%") >= 0) {
            return newMessage.replace(`%EXTRA_DATA%`, extraData);
        }
        return newMessage;
    },
}
export default i18n