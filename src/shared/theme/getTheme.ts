import memoize from "lodash/memoize";
import {computed, observable} from "mobx";

import { colors } from "./colors";

import getCoreUIStore from "../../stores/core-ui";

class Theme {
    uiTheme = observable.box<"LIGHT">("LIGHT")
    getThemeData = computed(() => {
        const uiTheme = this.uiTheme.get();
        const themeColors = colors[uiTheme];

        const height = getCoreUIStore().windowHeight.get();
        const width = getCoreUIStore().windowWidth.get();
        const resolutionHeight = 1080;
        const resolutionWidth = 1920;
        const vUnit = height / resolutionHeight;
        const hUnit = width / resolutionWidth;

        return {
            hUnit,
            vUnit,

            colors: {
                ...themeColors
            },
            getFontSize: (size: number) => {
                const valueNeeded = Math.sqrt(size - 5) / 2;
                return `${valueNeeded}vmin`;
            }
        };
    });
}

export const getTheme = memoize(() => {
    return new Theme();
});

export default getTheme;
