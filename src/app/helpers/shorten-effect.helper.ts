import { PokemonType } from 'src/app/interfaces/pokemonType.interface';
import { splitByTypeNames } from './type-mentions.helper';

/** About six lines on a phone. */
export const MAX_SHORT_LENGTH = 240;
/** Hiding less than this saves about a line: not worth a button. */
export const MIN_HIDDEN_LENGTH = 60;

/**
 * The part of an effect to show before "Show more": its first sentences, and always everything up to the last
 * name of a type, because that is what the player has to know. Returns the whole text when there is little to hide.
 */
export function shortenEffect(effect: string, types: PokemonType[]): string {
    if (effect.length <= MAX_SHORT_LENGTH) {
        return effect;
    }
    // "e.g." and "i.e." don't end a sentence
    const sentenceEnds = [...effect.matchAll(/(?<!e\.g|i\.e)[.!?](?=\s|$)/g)].map((match) => match.index + 1);
    const firstSentences = sentenceEnds.filter((end) => end <= MAX_SHORT_LENGTH).at(-1);
    const firstWords = effect.lastIndexOf(' ', MAX_SHORT_LENGTH);
    const end = Math.max(
        firstSentences ?? (firstWords > 0 ? firstWords : MAX_SHORT_LENGTH),
        endOfLastMention(effect, types, sentenceEnds)
    );
    return effect.length - end < MIN_HIDDEN_LENGTH ? effect : effect.slice(0, end);
}

function endOfLastMention(effect: string, types: PokemonType[], sentenceEnds: number[]): number {
    const parts = splitByTypeNames(effect, types);
    const lastMention = parts.map((part) => part.type !== undefined).lastIndexOf(true);
    if (lastMention === -1) {
        return 0;
    }
    const nameEnd = parts.slice(0, lastMention + 1).reduce((length, part) => length + part.text.length, 0);
    return sentenceEnds.find((end) => end >= nameEnd) ?? effect.length;
}
