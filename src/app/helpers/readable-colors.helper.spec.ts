import { allTypeExamples } from 'src/app/testing/pokemon-examples';
import { contrast, readableColors } from './readable-colors.helper';

describe('readableColors', () => {
    it.each(allTypeExamples)('gives $name a text that is readable on its color', ({ color }) => {
        const { background, text } = readableColors(color);
        expect(background).toBe(color);
        expect(contrast(background, text)).toBeGreaterThanOrEqual(4.5);
    });

    it.each(allTypeExamples)('decorates $name without making its text harder to read', ({ color }) => {
        const { background, text, decoration } = readableColors(color);
        // The icon behind the text of a tile covers 22% of the background
        const channel = (hex: string, start: number) => parseInt(hex.slice(start, start + 2), 16);
        const mixed = [1, 3, 5].map((start) => Math.round(channel(background, start) * 0.78 + channel(decoration, start) * 0.22));
        const behindText = '#' + mixed.map((value) => value.toString(16).padStart(2, '0')).join('');
        expect(contrast(behindText, text)).toBeGreaterThanOrEqual(contrast(background, text));
    });

    it('uses dark text on a light color and light text on a dark one', () => {
        expect(readableColors('#F7D02C').text).toBe('#14213D');
        expect(readableColors('#705746').text).toBe('#FFFFFF');
    });

    it.each(['', 'red', '#FFF'])('shows dark on white for the unusable color "%s"', (color) => {
        expect(readableColors(color)).toMatchObject({ background: '#FFFFFF', text: '#14213D' });
    });

    it('knows the contrast of black and white', () => {
        expect(contrast('#000000', '#FFFFFF')).toBeCloseTo(21);
        expect(contrast('#FFFFFF', '#FFFFFF')).toBeCloseTo(1);
    });
});
