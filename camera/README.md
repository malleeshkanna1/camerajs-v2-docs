![CameraJS V2 JavaScript image slider banner](https://raw.githubusercontent.com/malleeshkanna1/camerajs-v2-docs/refs/heads/main/public/images/camera-js-javascript-image-slider-banner.webp)

# CameraJS V2

**CameraJS V2** is now available on npm. It is a responsive slideshow rebuilt with Vanilla JavaScript and has no jQuery dependency.

Documentation: [camerajs.malleeshkanna.in](https://camerajs.malleeshkanna.in)

## Original Camera

Camera was originally developed by **Manuel Masia** and released as **Camera V1 by Pixedelic.com**. The first release was **v1.0.0 (2012-02-17)**, and the last original release was **v1.3.4 (2012-06-23)**. The original project is no longer actively maintained.

- Original plugin: [Camera by Pixedelic.com](https://www.pixedelic.com/plugins/camera/)
- Original GitHub project: [pixedelic/Camera](https://github.com/pixedelic/Camera)
- Camera V2 reworked by [Malleeshkanna](https://www.linkedin.com/in/malleeshkanna/)

Thank you to Manuel Masia for creating and sharing the original CameraJS. Please consider starring the [original Camera project on GitHub](https://github.com/pixedelic/Camera) to show your support.

## Install with npm

Install CameraJS V2 and its stylesheet with npm:

```sh
npm i @malleeshkanna1/camera-js
```

Add slide markup to your page. Use regular image `src` and descriptive `alt` text; `data-src` is also supported. Add `data-thumb` when you want a separate thumbnail image.

```html
<div class="camera_wrap" id="travel-gallery" aria-label="Travel photographs">
  <div data-thumb="/images/coast-thumb.jpg">
    <img src="/images/coast.jpg" alt="Rocky coastline in evening light">
    <div class="camera_caption">
      <div><h2>Open water</h2></div>
    </div>
  </div>

  <div data-thumb="/images/mountain-thumb.jpg">
    <img src="/images/mountains.jpg" alt="Mountain lake beneath a clear sky">
  </div>
</div>
```

Initialize it from a Vanilla JavaScript ES module after the markup:

```js
import Camera from '@malleeshkanna1/camera-js';
import '@malleeshkanna1/camera-js/camera.css';

const gallery = Camera('#travel-gallery', {
  fx: 'random',
  autoAdvance: true,
  thumbnails: true
});

gallery.next();
```

## Use from a CDN

Load the stylesheet and JavaScript module from jsDelivr. The versioned URLs below use the currently published **2.0.3** release; update the version when using a newer published release.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@malleeshkanna1/camera-js@2.0.3/camera.min.css">

<div class="camera_wrap" id="travel-gallery" aria-label="Travel photographs">
  <div>
    <img src="/images/coast.jpg" alt="Rocky coastline in evening light">
    <div class="camera_caption">
      <div><h2>Open water</h2></div>
    </div>
  </div>
  <div>
    <img src="/images/mountains.jpg" alt="Mountain lake beneath a clear sky">
  </div>
</div>

<script type="module">
  import Camera from 'https://cdn.jsdelivr.net/npm/@malleeshkanna1/camera-js@2.0.3/camera.min.js';

  const gallery = Camera('#travel-gallery', {
    fx: 'random',
    autoAdvance: true
  });
</script>
```

## License

CameraJS V2 is distributed under the [MIT License](https://github.com/malleeshkanna1/camerajs-v2-docs/blob/main/camera/LICENSE). Copyright © 2026 Malleeshkanna. The original CameraJS copyright © 2012 Manuel Masia is retained. See [LICENSE](./LICENSE) for the full terms.
