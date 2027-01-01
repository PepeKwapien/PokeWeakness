const DARK = '#14213D';
const LIGHT = '#FFFFFF';
const HEX_COLOR = /^#[0-9a-f]{6}$/i;

export interface ReadableColors {
    background: string;
    /** Dark or light, whichever is easier to read on the background. */
    text: string;
    /** For decoration behind the text: tinting the background with it only adds contrast. */
    decoration: string;
}

/** The colors for a text on the color of a type. Without a usable color it is dark on white. */
export function readableColors(typeColor: string): ReadableColors {
    const background = HEX_COLOR.test(typeColor) ? typeColor : LIGHT;
    const isDarkText = contrast(background, DARK) >= contrast(background, LIGHT);
    return { background, text: isDarkText ? DARK : LIGHT, decoration: isDarkText ? LIGHT : DARK };
}

/** Contrast ratio of WCAG 2, from 1 to 21. */
export function contrast(color: string, otherColor: string): number {
    const [darker, lighter] = [luminance(color), luminance(otherColor)].sort((a, b) => a - b);
    return (lighter + 0.05) / (darker + 0.05);
}

function luminance(color: string): number {
    const [red, green, blue] = [1, 3, 5]
        .map((start) => parseInt(color.slice(start, start + 2), 16) / 255)
        .map((channel) => (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4));
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}
