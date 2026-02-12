
const frameCount = 240;

export const preloadFrames = () => {
    const frames = [];
    const promises = [];

    for (let i = 1; i <= frameCount; i++) {
        const promise = new Promise((resolve, reject) => {
            const img = new Image();
            // Adjust file name format to match public/video_seq/ezgif-frame-001.jpg
            const src = `/video_seq/ezgif-frame-${String(i).padStart(3, '0')}.jpg`;

            img.onload = () => {
                frames[i - 1] = img;
                resolve(img);
            };
            img.onerror = (e) => {
                console.error(`Failed to load frame ${i}`, e);
                // Resolve anyway to prevent blocking, maybe push a placeholder or null
                frames[i - 1] = null;
                resolve(null);
            };
            img.src = src;
        });
        promises.push(promise);
    }

    return Promise.all(promises).then(() => frames);
};
