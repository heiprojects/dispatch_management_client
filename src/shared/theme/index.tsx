import * as React from "react";

import {observer} from "mobx-react-lite";

import { getTheme } from "./getTheme";
import {ComponentType} from "react";
import compose from "../../utils/recompose.ts";

const theme = getTheme().getThemeData.get();

export type TTheme = typeof theme;
const MyContext = React.createContext(theme);

export const ThemeProvider = (props: {
    children: React.ReactNode;
    themeValue: TTheme;
}) => {
    const { children, themeValue } = props;
    return <MyContext.Provider value={themeValue}>{children}</MyContext.Provider>;
};


type WithThemeObserver = <T extends {}>(
    component: ComponentType<T & { theme: TTheme }>
) => ComponentType<T & { theme?: TTheme }>;

export const withTheme  = <P extends object>(
    Component: React.ComponentType<P>
) => {
    const ComponentWithTheme: React.ComponentType<P> = (props) => {
        return (
            <MyContext.Consumer>
                {(theme: TTheme) => {
                    const propsWithTheme = {
                        ...props,
                        theme
                    };
                    return React.createElement(Component, propsWithTheme);
                }}
            </MyContext.Consumer>
        );
    };
    return ComponentWithTheme;
}  ;

export const ComponentThemeWrapper = ((component) => {
    return compose(withTheme, observer)(component);
}) as WithThemeObserver;

