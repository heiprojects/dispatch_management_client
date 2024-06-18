import memoize from "lodash/memoize";
import {observable, runInAction} from "mobx";
import {TAdmin} from "../../types/data.ts";
import {DEFAULT_ADMIN} from "../../constants/defaults.ts";

class AuthStore {
    admin = observable.box<TAdmin>(DEFAULT_ADMIN)

    email = observable.box<string>("");
    password = observable.box<string>("");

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

    signIn = () => {

    }
}

const getAuthStore = memoize(() => new AuthStore(), () => 1);
export default getAuthStore