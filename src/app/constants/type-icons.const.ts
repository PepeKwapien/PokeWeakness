import { TypeIcon } from 'src/app/interfaces/type-icon.interface';

/** Icons drawn for this app, by the lowercase name of the type. A type that is missing here is shown without an icon. */
export const typeIcons: ReadonlyMap<string, TypeIcon> = new Map<string, TypeIcon>([
    ['normal', { outlined: 'M5 12a7 7 0 1 0 14 0a7 7 0 1 0-14 0z' }],
    ['fire', { filled: 'M13 2c1 4 6 6 6 12a7 7 0 0 1-14 0c0-3 2-5 3-7 1 1 1.5 2 1.5 3C12 8 13 5 13 2z' }],
    ['water', { filled: 'M12 2c4 5 7 8.5 7 12.5a7 7 0 0 1-14 0C5 10.5 8 7 12 2z' }],
    ['electric', { filled: 'M14 2 5 13.5h6L9.5 22 19 10h-6z' }],
    ['grass', { filled: 'M20 3C9 3 4 8 4 14c0 1.5.4 3 1 4l7-8-5.5 10c1 .7 2.5 1 4 1C17 21 20 14 20 3z' }],
    ['ice', { outlined: 'M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9' }],
    ['fighting', { filled: 'M6 6h3v5h1V4h3v7h1V5h3v7h1V8h2v7c0 4-3 6-7 6s-7-2-7-6z' }],
    ['poison', { filled: 'M3 14a7 7 0 1 0 14 0a7 7 0 1 0-14 0zM15 6.5a3 3 0 1 0 6 0a3 3 0 1 0-6 0z' }],
    ['ground', { filled: 'M8 5h8l1.5 4h-11zM5.5 11h13l1.2 3.5H4.3zM3.5 16.5h17L22 20H2z' }],
    ['flying', { filled: 'M3 5c6 2 12 0 18-1-1 4-3 6-6 7 1 0 2 .2 3 0-1 3-4 4-6 4l2 1c-3 3-8 2-9-3C4 10 4 8 3 5z' }],
    ['psychic', { outlined: 'M12 12c0-2 3-2 3 .5S12 17 9.5 15.5 7 9 11 7.5s8 1 8 5.5-4 7.5-8 7' }],
    ['bug', { filled: 'M5.5 14a6.5 7.5 0 1 0 13 0a6.5 7.5 0 1 0-13 0z', outlined: 'M8.5 3 11 7M15.5 3 13 7' }],
    ['rock', { filled: 'M8 4h8l5 7-4 9H7l-4-9z' }],
    ['ghost', { filled: 'M12 3a7 7 0 0 1 7 7v11l-3.5-2.5L12 21l-3.5-2.5L5 21V10a7 7 0 0 1 7-7z' }],
    ['dragon', { filled: 'M12 21 4 12l1-9 5 5h4l5-5 1 9z' }],
    ['dark', { filled: 'M15 3a9.5 9.5 0 1 0 6 13A8.5 8.5 0 0 1 15 3z' }],
    ['steel', { outlined: 'M8 5h8l4 7-4 7H8l-4-7z' }],
    ['fairy', { filled: 'M12 2c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z' }]
]);
