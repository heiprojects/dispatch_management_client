import {TListEntry} from "../types/ui.ts";
import {TGender} from "../types/data.ts";
import {TI18nKeys} from "../shared/i18n/i18n.ts";

export const GENDER_IDS: {[key in TGender]: number} = {
    "": -1,
    m: 1,
    f: 2,
}

export const GENDER_LABELS :{[key in TGender]: TI18nKeys}= {
    "": "GENDER_NONE",
    m: "GENDER_MALE",
    f: "GENDER_FEMALE"
}

export const GENDER_LIST: TListEntry<TGender>[] = [
    {id: GENDER_IDS.m, label: GENDER_LABELS.m, value: 'm'}, {
    id: GENDER_IDS.f,
    label: GENDER_LABELS.f,
    value: 'f'
}]