export enum ColorsEnum {
    BLUE = '#2096c4',
    WHITE = '#ffffff',
    BLACK = '#000000',
    TRANSPARENT = 'transparent'
}


export const colors = {
    LIGHT: {
        BLUE: ColorsEnum.BLUE,
        WHITE: ColorsEnum.WHITE,
        BLACK: ColorsEnum.BLACK,
        TRANSPARENT: ColorsEnum.TRANSPARENT
    }
};

export type TColors = typeof colors["LIGHT"]
