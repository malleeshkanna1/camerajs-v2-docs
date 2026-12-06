export const photos = [
  {
    src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2000&q=88',
    thumb: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=75',
    alt: 'Golden evening light over a mountain valley',
    link: 'https://malleeshkanna.in/',
    eyebrow: 'FIELD NOTE 01 · DOLOMITES',
    title: 'Find your own horizon.',
    copy: 'A little room to breathe, a long road ahead, and the light changing by the minute.'
  },
  {
    src: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2000&q=88',
    thumb: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=400&q=75',
    alt: 'Alpine lake and forest reflected in still water',
    eyebrow: 'FIELD NOTE 02 · ALPINE LAKE',
    title: 'Take the slower way.',
    copy: 'Quiet water, a still morning, and a path that rewards the extra few steps.'
  },
  {
    src: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=2000&q=88',
    thumb: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=400&q=75',
    alt: 'Blue ocean waves rolling toward a sandy shoreline',
    eyebrow: 'FIELD NOTE 03 · PACIFIC COAST',
    title: 'Follow the open water.',
    copy: 'Let the horizon set the pace. The tide has nowhere else it needs to be.'
  },
  {
    src: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=2000&q=88',
    thumb: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=400&q=75',
    alt: 'Snow covered mountain under a starry night sky',
    eyebrow: 'FIELD NOTE 04 · HIGH COUNTRY',
    title: 'Stay for the blue hour.',
    copy: 'The last light slips away, the stars arrive, and the mountain keeps its shape.'
  },
  {
    src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2000&q=88',
    thumb: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=400&q=75',
    alt: 'Mountain lake surrounded by green peaks',
    eyebrow: 'FIELD NOTE 05 · THE LONG WEEKEND',
    title: 'Make a day of it.',
    copy: 'Bring a map, leave a little margin, and see where the trail takes you.'
  },
  {
    src: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=2000&q=88',
    thumb: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=400&q=75',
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
