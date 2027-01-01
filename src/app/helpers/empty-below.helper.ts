const CHANNELS = 4; // Red, green, blue and alpha of each pixel
const VISIBLE_ALPHA = 128;

/** The part of a picture (0 to 1) below its lowest visible pixel; 0 when nothing is visible. */
export function findEmptyBelow({ data, width, height }: Pick<ImageData, 'data' | 'width' | 'height'>): number {
    for (let i = data.length - 1; i >= 0; i -= CHANNELS) {
        if (data[i] >= VISIBLE_ALPHA) {
            const row = Math.floor(i / CHANNELS / width);
            return (height - 1 - row) / height;
        }
    }
    return 0;
}

/** Same for a loaded image. 0 when its pixels can't be read: then it is shown as it is. */
export function measureEmptyBelow(image: HTMLImageElement): number {
    const canvas = document.createElement('canvas');
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    try {
        const context = canvas.getContext('2d');
        if (!context) {
            return 0;
        }
        context.drawImage(image, 0, 0);
        return findEmptyBelow(context.getImageData(0, 0, canvas.width, canvas.height));
    } catch {
        return 0;
    }
}
