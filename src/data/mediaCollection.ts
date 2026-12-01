export type MediaCategory = 'portraits' | 'landscapes' | 'motion';

export interface MediaItem {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  category: MediaCategory;
  categoryLabel: string;
  kind: 'image' | 'video';
  src: string;
  posterSrc?: string;
  aspect: '3:4' | '4:3' | '16:9';
  framingClass: string;
  location: string;
  lighting: string;
  notes: string;
}

export const MEDIA_COLLECTION: MediaItem[] = [
  {
    id: 'lakeside-standing',
    indexLabel: '01',
    title: 'Lakeside Windbreaker',
    subtitle: 'Standing portrait along the sunlit grassy edge with glittering water behind.',
    category: 'portraits',
    categoryLabel: 'Portrait',
    kind: 'image',
    src: '/assets/aistudio/IMG_9118_5d364119.jpeg',
    aspect: '3:4',
    framingClass: 'object-cover object-center',
    location: 'North Shore Clearing',
    lighting: 'Midday Clear Sky',
    notes:
      'Crisp contrast between the white striped windbreaker and the deep cobalt reservoir ripples under open cumulus cover.',
  },
  {
    id: 'twin-pines-frame',
    indexLabel: '02',
    title: 'Twin Pines Overlook',
    subtitle: 'Two dark pine trunks framing the distant ridge and calm bay water.',
    category: 'landscapes',
    categoryLabel: 'Landscape',
    kind: 'image',
    src: '/assets/aistudio/IMG_9141_6f9e3e7e.jpeg',
    aspect: '4:3',
    framingClass: 'object-cover object-center',
    location: 'Shoreline Grove',
    lighting: 'Dappled Canopy Shade',
    notes:
      'Natural architectural framing along the sandy bank where coastal pine roots anchor the edge of the open meadow.',
  },
  {
    id: 'meadow-seated',
    indexLabel: '03',
    title: 'Open Meadow Pause',
    subtitle: 'Seated in the shaded grass looking out toward the eastern hills.',
    category: 'portraits',
    categoryLabel: 'Portrait',
    kind: 'image',
    src: '/assets/aistudio/IMG_9288_5117d7b4.jpeg',
    aspect: '3:4',
    framingClass: 'object-cover object-[50%_72%]',
    location: 'South Lawn',
    lighting: 'Soft Tree Shadow',
    notes:
      'Composed low in the frame so the towering afternoon cloud bank and green shoreline span two-thirds of the composition.',
  },
  {
    id: 'pasture-ride-motion',
    indexLabel: '04',
    title: 'Valley Road & Grazing Herd',
    subtitle: 'Moving road clip past golden highland pastures and cattle beneath the ridge.',
    category: 'motion',
    categoryLabel: 'Motion Reel',
    kind: 'video',
    src: '/assets/aistudio/IMG_8999_9554bd3e.mov',
    posterSrc: '/assets/aistudio/IMG_9322_08594bcb.jpeg',
    aspect: '16:9',
    framingClass: 'object-cover object-center',
    location: 'Valley Approach Road',
    lighting: 'Full Sun',
    notes:
      'Captured in transit along the dirt track where dry golden grass meets a sweeping mountain wall under bright blue skies.',
  },
  {
    id: 'cloud-horizon-meadow',
    indexLabel: '05',
    title: 'Cumulus Over the Fence Line',
    subtitle: 'Wide grassy flats leading toward distant peaks and towering white clouds.',
    category: 'landscapes',
    categoryLabel: 'Landscape',
    kind: 'image',
    src: '/assets/aistudio/IMG_9322_08594bcb.jpeg',
    aspect: '3:4',
    framingClass: 'object-cover object-center',
    location: 'Open Flats',
    lighting: 'High Noon Sun',
    notes:
      'A quiet study of scale—tiny wooden boundary posts anchor the green field below a vast vertical expanse of sky.',
  },
  {
    id: 'pine-grove-shadows',
    indexLabel: '06',
    title: 'Afternoon Through the Pines',
    subtitle: 'Long parallel tree shadows stretching across the lakeside camp clearing.',
    category: 'landscapes',
    categoryLabel: 'Landscape',
    kind: 'image',
    src: '/assets/aistudio/IMG_9321_08013c8a.jpeg',
    aspect: '3:4',
    framingClass: 'object-cover object-center',
    location: 'Pine Stand',
    lighting: 'Slanted Afternoon Light',
    notes:
      'Vertical trunks act as dark rhythmic columns separating the shaded camp ground from the sunlit meadow and lake beyond.',
  },
];
