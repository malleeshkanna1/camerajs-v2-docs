export const photos = [
  {
    src: '/images/gallery/field-note-01-dolomites.webp',
    thumb: '/images/gallery/field-note-01-dolomites-thumb.webp',
    alt: 'Golden evening light over a mountain valley',
    link: 'https://malleeshkanna.in/',
    eyebrow: 'FIELD NOTE 01 · DOLOMITES',
    title: 'Find your own horizon.',
    copy: 'A little room to breathe, a long road ahead, and the light changing by the minute.'
  },
  {
    src: '/images/gallery/field-note-02-alpine-lake.webp',
    thumb: '/images/gallery/field-note-02-alpine-lake-thumb.webp',
    alt: 'Alpine lake and forest reflected in still water',
    eyebrow: 'FIELD NOTE 02 · ALPINE LAKE',
    title: 'Take the slower way.',
    copy: 'Quiet water, a still morning, and a path that rewards the extra few steps.'
  },
  {
    src: '/images/gallery/field-note-03-pacific-coast.webp',
    thumb: '/images/gallery/field-note-03-pacific-coast-thumb.webp',
    alt: 'Blue ocean waves rolling toward a sandy shoreline',
    eyebrow: 'FIELD NOTE 03 · PACIFIC COAST',
    title: 'Follow the open water.',
    copy: 'Let the horizon set the pace. The tide has nowhere else it needs to be.'
  },
  {
    src: '/images/gallery/field-note-04-high-country.webp',
    thumb: '/images/gallery/field-note-04-high-country-thumb.webp',
    alt: 'Snow covered mountain under a starry night sky',
    eyebrow: 'FIELD NOTE 04 · HIGH COUNTRY',
    title: 'Stay for the blue hour.',
    copy: 'The last light slips away, the stars arrive, and the mountain keeps its shape.'
  },
  {
    src: '/images/gallery/field-note-05-long-weekend.webp',
    thumb: '/images/gallery/field-note-05-long-weekend-thumb.webp',
    alt: 'Mountain lake surrounded by green peaks',
    eyebrow: 'FIELD NOTE 05 · THE LONG WEEKEND',
    title: 'Make a day of it.',
    copy: 'Bring a map, leave a little margin, and see where the trail takes you.'
  },
  {
    src: '/images/gallery/field-note-06-first-light.webp',
    thumb: '/images/gallery/field-note-06-first-light-thumb.webp',
    alt: 'Sunrise over a misty green field',
    eyebrow: 'FIELD NOTE 06 · FIRST LIGHT',
    title: 'Begin before the noise.',
    copy: 'The day starts softly out here. Give it a moment before you move on.'
  }
];

export function prepareSlides(host) {
  photos.forEach((photo, index) => {
    const slide = document.createElement('div');
    slide.dataset.src = photo.src;
    slide.dataset.thumb = photo.thumb;
    slide.dataset.alt = photo.alt;
    if (photo.link) {
      slide.dataset.link = photo.link;
      slide.dataset.target = '_blank';
    }
    if (index === 5) slide.dataset.video = 'hide';

    const caption = document.createElement('div');
    caption.className = `camera_caption ${['fadeFromBottom', 'fadeFromLeft', 'fadeFromRight', 'moveFromTop', 'fadeIn', 'fadeFromBottom'][index]}`;
    const captionBody = document.createElement('div');
    const eyebrow = document.createElement('h3');
    eyebrow.textContent = photo.eyebrow;
    const heading = document.createElement('h2');
    heading.textContent = photo.title;
    const copy = document.createElement('p');
    copy.textContent = photo.copy;
    captionBody.append(eyebrow, heading, copy);
    caption.append(captionBody);
    slide.append(caption);

    if (index === 5) {
      const frame = document.createElement('iframe');
      frame.dataset.src = 'https://www.youtube.com/embed/nNjYd1Qh1Ws?si=rgFt7T8SuhtGw8Mp';
      frame.title = 'YouTube video player';
      slide.append(frame);
    }
    host.append(slide);
  });
}
