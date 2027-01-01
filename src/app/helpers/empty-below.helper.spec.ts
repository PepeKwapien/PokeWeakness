import { findEmptyBelow, measureEmptyBelow } from './empty-below.helper';

/** One number per pixel: its alpha. */
const picture = (rows: number[][]) => ({
    data: new Uint8ClampedArray(rows.flat().flatMap((alpha) => [0, 0, 0, alpha])),
    width: rows[0].length,
    height: rows.length
});

describe('findEmptyBelow', () => {
    it.each([
        [
            'a picture that reaches the edge',
            [
                [0, 255, 0],
                [0, 0, 0],
                [0, 0, 0],
                [255, 0, 0]
            ],
            0
        ],
        [
            'one empty row',
            [
                [0, 0, 0],
                [0, 255, 0],
                [0, 0, 255],
                [0, 0, 0]
            ],
            0.25
        ],
        [
            'only the top row filled',
            [
                [0, 0, 255],
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0]
            ],
            0.75
        ],
        [
            'a faint pixel below, which counts as empty',
            [
                [255, 255, 255],
                [0, 0, 0],
                [0, 127, 0],
                [0, 0, 0]
            ],
            0.75
        ],
        [
            'a pixel that is just visible',
            [
                [255, 255, 255],
                [0, 0, 0],
                [0, 128, 0],
                [0, 0, 0]
            ],
            0.25
        ],
        [
            'nothing visible',
            [
                [0, 0, 0],
                [0, 0, 0]
            ],
            0
        ]
    ])('finds the empty part for %s', (_, rows, expected) => {
        expect(findEmptyBelow(picture(rows))).toBe(expected);
    });
});

describe('measureEmptyBelow', () => {
    const image = document.createElement('img');
    const returnContext = (context: unknown) =>
        vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(context as CanvasRenderingContext2D);

    afterEach(() => vi.restoreAllMocks());

    it('reads the pixels of the image', () => {
        const drawImage = vi.fn();
        returnContext({ drawImage, getImageData: () => picture([[255], [0]]) });
        expect(measureEmptyBelow(image)).toBe(0.5);
        expect(drawImage).toHaveBeenCalledWith(image, 0, 0);
    });

    it('returns 0 when the pixels may not be read', () => {
        returnContext({
            drawImage: vi.fn(),
            getImageData: () => {
                throw new DOMException('tainted', 'SecurityError');
            }
        });
        expect(measureEmptyBelow(image)).toBe(0);
    });

    it('returns 0 without a canvas', () => {
        returnContext(null);
        expect(measureEmptyBelow(image)).toBe(0);
    });
});
