import { allTypeExamples } from 'src/app/testing/pokemon-examples';
import { MAX_SHORT_LENGTH, MIN_HIDDEN_LENGTH, shortenEffect } from './shorten-effect.helper';

describe('shortenEffect', () => {
    const shorten = (effect: string) => shortenEffect(effect, allTypeExamples);
    const sentence = 'This is a sentence of exactly fifty characters ok. ';
    const long = sentence.repeat(10).trim();

    it('keeps a text of the maximum length whole', () => {
        const effect = 'x '.repeat(MAX_SHORT_LENGTH / 2);
        expect(shorten(effect)).toBe(effect);
    });

    it('shows only the first whole sentences of a long text', () => {
        expect(shorten(long)).toBe(sentence.repeat(4).trim());
    });

    it('shows everything up to the end of the sentence with the last type', () => {
        const start = sentence.repeat(6) + 'It is immune to Ground moves.';
        expect(shorten(`${start} ${long}`)).toBe(start);
    });

    it('is not misled by the letters of a type inside another word', () => {
        expect(shorten(`${sentence.repeat(6)}Notice the background. ${long}`)).toBe(sentence.repeat(4).trim());
    });

    it('shows the whole text when a type is mentioned at its end', () => {
        const effect = `${long} It is immune to Ground`;
        expect(shorten(effect)).toBe(effect);
    });

    it('hides nothing when it would save only a line', () => {
        const shown = sentence.repeat(6) + 'It is immune to Ground moves.';
        const tooLittle = `${shown} ${'x'.repeat(MIN_HIDDEN_LENGTH - 2)}`;
        expect(shorten(tooLittle)).toBe(tooLittle);
        expect(shorten(`${tooLittle}x`)).toBe(shown);
    });

    it('cuts between words when the first sentence is too long', () => {
        const effect = 'word '.repeat(100) + 'end.';
        expect(shorten(effect)).toBe('word '.repeat(MAX_SHORT_LENGTH / 5).trim());
    });

    it('does not take "e.g." for the end of a sentence', () => {
        const effect = `${sentence.repeat(3)}It fails in some cases, e.g. Dry Skin and so on, as well as many others that follow. ${long}`;
        expect(shorten(effect)).toBe(
            `${sentence.repeat(3)}It fails in some cases, e.g. Dry Skin and so on, as well as many others that follow.`
        );
    });
});
