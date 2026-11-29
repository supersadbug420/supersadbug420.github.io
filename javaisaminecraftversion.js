        
// favicon gif lol?pls work
    // time taken: 4 hours. ps,it didnt work.
        import { parseGIF, decompressFrames } from 'https://cdn.jsdelivr.net/npm/gifuct-js/+esm';

        const link = document.createElement('link');
        link.rel = 'icon';
        link.type = 'image/png';
        document.head.appendChild(link);

        try {
        const buff = await fetch('Assets/favicon_default.gif').then(r => {
            if (!r.ok) throw new Error(`HTTP ${r.status}`);
            return r.arrayBuffer();
        });

        const gif = parseGIF(buff);
        const frames = decompressFrames(gif, true);

        const W = gif.lsd.width, H = gif.lsd.height;
        const canvas = document.createElement('canvas');
        canvas.width = W; canvas.height = H;
        const ctx = canvas.getContext('2d');

        const temp = document.createElement('canvas');
        temp.width = W; temp.height = H;
        const tCtx = temp.getContext('2d');

        const frameImages = [];

        for (const frame of frames) {
            const patch = new ImageData(
            new Uint8ClampedArray(frame.patch),
            frame.dims.width, frame.dims.height
            );
            if (frame.disposalType === 2) tCtx.clearRect(0, 0, W, H);
            const p = document.createElement('canvas');
            p.width = frame.dims.width; p.height = frame.dims.height;
            p.getContext('2d').putImageData(patch, 0, 0);
            tCtx.drawImage(p, frame.dims.left, frame.dims.top);
            frameImages.push(tCtx.getImageData(0, 0, W, H));
        }

        let i = 0;
        function drawFrame() {
            ctx.putImageData(frameImages[i], 0, 0);
            link.href = canvas.toDataURL('image/png');
            const delay = frames[i].delay || 80;
            i = (i + 1) % frameImages.length;
            setTimeout(drawFrame, delay);
        }
        drawFrame();

        } catch (e) {
        console.error('Favicon failed:', e);
        }