import {memoize} from "lodash";
import {observable} from "mobx";

class CoreUIStore {
    windowWidth = observable.box<number>(window.innerWidth);
    windowHeight = observable.box<number>(window.innerHeight);

    constructor() {
        window.addEventListener("resize", () => this.onWindowResize());
        window.addEventListener("load", () => this.onWindowResize());
    }


    onWindowResize = () => {
        const innerWidth = window.innerWidth;
        const innerHeight = window.innerHeight;
        this.windowWidth.set(innerWidth);
        this.windowHeight.set(innerHeight);
    };
}

const getCoreUIStore = memoize(
    () => new CoreUIStore(),
    () => 1
);
export default getCoreUIStore;
