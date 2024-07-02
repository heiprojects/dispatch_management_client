import memoize from "lodash/memoize";
import {computed, observable, runInAction} from "mobx";
import {TAdmin} from "../../types/data.ts";
import {DEFAULT_ADMIN} from "../../constants/defaults.ts";
import getNavigationStore from "../navigation";
import getListsStore from "../lists";

class AuthStore {
    admin = observable.box<TAdmin>(DEFAULT_ADMIN)

    email = observable.box<string>("");
    password = observable.box<string>("");

    admin_id = computed(() => {
        return this.admin.get().id ?? -1
    })

    setEmail = (email: string) => {
        runInAction(() => {
            this.email.set(email);
        })
    }

    setPassword = (password: string) => {
        runInAction(() => {
            this.password.set(password);
        })
    }

    signIn = async () => {
        await getListsStore().initLists()
        getNavigationStore().replacePage("dashboard")
    }
}

const getAuthStore = memoize(() => new AuthStore(), () => 1);
export default getAuthStore