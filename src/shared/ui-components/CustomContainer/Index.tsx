
import React, { CSSProperties } from "react";
import {ComponentThemeWrapper} from "../../theme";
import {ColorsEnum} from "../../theme/colors.ts";

export const CustomContainer = ComponentThemeWrapper<{
    width: string;
    height: string;
    flexDirection: "row" | "row-reverse" | "column";
    alignItems: "flex-start" | "center" | "flex-end" | "space-between" | "space-around";
    justifyContent: "flex-start" | "center" | "flex-end" | "space-between" | "space-around";

    id?: string;
    key?: string
    children?: React.ReactNode;
    onClick?: () => void;
    backgroundColor?: ColorsEnum
    style?: CSSProperties;
}>((props) => {
    const {
        style,
        children,
        key,
        id,
        width,
        height,
        flexDirection,
        alignItems,
        justifyContent,
        backgroundColor,
        onClick = () => {},
    } = props;

    let basicStyles: CSSProperties = {
        position: "relative",
        display: "flex",
        flexDirection,
        alignItems,
        justifyContent,
        backgroundColor: backgroundColor,
        width,
        height
    }

    if (!width) { basicStyles = Object.assign(basicStyles, { width: "auto" }) }

    basicStyles = { ...basicStyles, ...style }

    return (
        <div
            key={key}
            onClick={onClick}
            id={id}
            style={{
                ...basicStyles
            }}
        >
            {children}
        </div>)
});

export default CustomContainer;