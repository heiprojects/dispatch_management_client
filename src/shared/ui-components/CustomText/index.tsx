import {ComponentThemeWrapper} from "../../theme";
import i18n, {TI18nKeys} from "../../i18n/i18n.ts";
import {ColorsEnum} from "../../theme/colors.ts";

type TCustomTextProps = {
    id?: string
    text: TI18nKeys
    fontWeight?: number
    fontSize: number
    color: ColorsEnum
    textStyle?: React.CSSProperties
}

const CustomText = ComponentThemeWrapper<TCustomTextProps>((props) => {
    const {id, theme, text, textStyle, fontSize, fontWeight = 400, color} = props
    const {getFontSize} = theme

    return <p id={id} style={{
        padding: 0,
        margin: 0,
        ...textStyle,
        color,
        fontSize: getFontSize(fontSize),
        fontWeight: fontWeight
    }}>{i18n.get(text)}</p>
})
export default CustomText