import { memoize } from "lodash";
import {computed, observable} from "mobx";

class CoreUIStore {
    windowWidth = observable.box<number>(window.innerWidth);
    windowHeight = observable.box<number>(window.innerHeight);

    constructor() {
        window.addEventListener("resize", () => this.onWindowResize());
        window.addEventListener("load", () => this.onWindowResize());
    }

    isAppRotated = computed(() => {
        const windowWidth = this.windowWidth.get();
        const windowHeight = this.windowHeight.get();
        return windowWidth < windowHeight
    })

    onWindowResize = () => {
        const innerWidth = window.innerWidth;
        const innerHeight = window.innerHeight;
        this.windowWidth.set(innerWidth);
        this.windowHeight.set(innerHeight);
    };

    destroy = () => {
        window.removeEventListener("resize", this.onWindowResize);
        window.removeEventListener("load", this.onWindowResize);
    };
}

const getCoreUIStore = memoize(
    () => new CoreUIStore(),
    () => 1
);
export default getCoreUIStore;
