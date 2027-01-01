import { allTypeExamples, spiritomb, typeExamples } from 'src/app/testing/pokemon-examples';
import { allTypes, mentionsType, splitByTypeNames } from './type-mentions.helper';

describe('type mentions', () => {
    const namesIn = (text: string) =>
        splitByTypeNames(text, allTypeExamples)
            .filter((part) => part.type)
            .map((part) => `${part.text}=${part.type?.name}`);

    it('finds whole names in any case, and keeps how they are written', () => {
        expect(namesIn('Ground-type, FIRE and water. Rock-, dark')).toEqual([
            'Ground=Ground',
            'FIRE=Fire',
            'water=Water',
            'Rock=Rock',
            'dark=Dark'
        ]);
    });

    it.each(['Notice the price in the background', 'Fires, icé and 2fire', '', 'No types here'])(
        'finds nothing in "%s"',
        (text) => {
            expect(namesIn(text)).toEqual([]);
        }
    );

    it.each(['Ground-type moves.\n\nOther  text', 'Fire', 'Notice', '', 'Fire Water'])(
        'leaves the text "%s" as it is',
        (text) => {
            const parts = splitByTypeNames(text, allTypeExamples);
            expect(parts.map((part) => part.text).join('')).toBe(text);
        }
    );

    it('leaves a text whole without types', () => {
        expect(splitByTypeNames('Fire', [])).toEqual([{ text: 'Fire' }]);
    });

    it('tells whether a text mentions one type', () => {
        expect(mentionsType('Immune to ground moves', typeExamples['Ground'])).toBe(true);
        expect(mentionsType('Immune to ground moves', typeExamples['Fire'])).toBe(false);
        expect(mentionsType('In the background', typeExamples['Ground'])).toBe(false);
    });

    it('collects every type once from the groups', () => {
        const names = allTypes(spiritomb.defensiveRelations).map((type) => type.name);
        expect(names.sort()).toEqual(allTypeExamples.map((type) => type.name).sort());
    });
});
