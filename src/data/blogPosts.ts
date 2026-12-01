import type { MediaItem } from './mediaCollection';
import { MEDIA_COLLECTION } from './mediaCollection';

export interface BlogBlock {
  type: 'paragraph' | 'heading' | 'quote' | 'media';
  text?: string;
  attribution?: string;
  mediaId?: MediaItem['id'];
  caption?: string;
}

export interface BlogPost {
  id: string;
  entryNumber: string;
  title: string;
  subtitle: string;
  author: string;
  publishedLabel: string;
  readTime: string;
  location: string;
  coverMediaId: MediaItem['id'];
  blocks: BlogBlock[];
}

export function getMediaById(id: MediaItem['id']): MediaItem {
  return MEDIA_COLLECTION.find((item) => item.id === id) ?? MEDIA_COLLECTION[0];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'by-the-water-under-the-pines',
    entryNumber: 'Entry 01',
    title: 'By the Water, Under the Pines',
    subtitle:
      'Riding past open grazing flats into a quiet stretch of lakeside grass, tall coastal pines, and wide midday clouds.',
    author: 'Lakbay Field Journal',
    publishedLabel: 'Daylight Dispatch',
    readTime: '4 min read',
    location: 'North Shore & Valley Road',
    coverMediaId: 'lakeside-standing',
    blocks: [
      {
        type: 'paragraph',
        text: 'The best stretches of any weekend ride happen right before you reach the water—when the paved road gives way to packed dirt and the horizon suddenly opens up. Out past the last line of houses, dry golden pastureland sweeps straight toward the mountain ridge, dotted with grazing cattle that barely lift their heads as a motorcycle passes by.',
      },
      {
        type: 'media',
        mediaId: 'pasture-ride-motion',
        caption:
          'Along the valley approach road—golden pasture, scattered cattle, and the mountain wall ahead.',
      },
      {
        type: 'heading',
        text: 'First shade at the shoreline',
      },
      {
        type: 'paragraph',
        text: 'Once you clear the valley flats, the ground turns green and soft underfoot. A tall stand of slender pine trees borders the bank, cutting the midday glare into long, parallel bands of shade across the sand and grass. Stepping beneath the canopy feels immediate: cooler air, dry needles crunching softly, and the steady shimmer of the reservoir flickering between dark trunks.',
      },
      {
        type: 'media',
        mediaId: 'pine-grove-shadows',
        caption:
          'Long afternoon shadows cast through the pine stand looking out toward the lakeside meadow.',
      },
      {
        type: 'quote',
        text: 'Halfway between the shaded trunks and the open lawn, the noise of the road drops away completely—replaced by wind in the needles and water lapping at the edge.',
        attribution: 'Field Note, Shoreline Grove',
      },
      {
        type: 'heading',
        text: 'Standing where the light opens',
      },
      {
        type: 'paragraph',
        text: 'Step out past the last pair of trees and the scale shifts all at once. Nothing blocks the sky except low wooden fence posts and a distant ring of green hills across the water. White cumulus clouds stack high above the ridge while wind pushes bright ripples across the bay—the kind of clear, unhurried afternoon that turns a quick stop into hours on the grass.',
      },
      {
        type: 'media',
        mediaId: 'lakeside-standing',
        caption:
          'At the water’s edge under open blue sky, with the mountain ridge rising behind the bay.',
      },
      {
        type: 'paragraph',
        text: 'Before packing up for the ride back, we lingered on the south lawn where the tree line throws wide mottled shade over the turf. From ground level, the grass stretches uninterrupted toward the hills, reminding you why trips like this rarely need an itinerary—only a clear morning, an open road, and a quiet place to sit.',
      },
      {
        type: 'media',
        mediaId: 'meadow-seated',
        caption:
          'A quiet pause on the south lawn before heading back along the valley track.',
      },
    ],
  },
  {
    id: 'pasture-roads-and-wide-horizons',
    entryNumber: 'Entry 02',
    title: 'Pasture Roads & Wide Horizons',
    subtitle:
      'Notes from the open valley approach—dry grass, wooden fence lines, and towering midday cloud banks.',
    author: 'Lakbay Field Journal',
    publishedLabel: 'Route Notes',
    readTime: '3 min read',
    location: 'Open Flats & Valley Approach',
    coverMediaId: 'cloud-horizon-meadow',
    blocks: [
      {
        type: 'paragraph',
        text: 'Most people rush straight to the water’s edge, but the approach across the open flats sets the tone for everything that follows. On either side of the dirt track, sun-bleached grass and grazing herds stretch undisturbed beneath a broad band of blue sky.',
      },
      {
        type: 'media',
        mediaId: 'cloud-horizon-meadow',
        caption:
          'Wooden fence posts marking the edge of the open green meadow beneath building cumulus clouds.',
      },
      {
        type: 'heading',
        text: 'Scale under open sky',
      },
      {
        type: 'paragraph',
        text: 'Near the shoreline clearing, a single row of weathered posts draws a thin horizontal line between the bright turf and the distant hills. Looking upward, the clouds occupy nearly two-thirds of the frame—giving even a simple grassy clearing a sense of vast elevation and quiet stillness.',
      },
      {
        type: 'media',
        mediaId: 'twin-pines-frame',
        caption:
          'Looking through two coastal pine trunks toward the calm inlet and distant hills.',
      },
      {
        type: 'paragraph',
        text: 'Between the valley road and the twin pines on the bank, every transition happens without hurry: golden grass to green lawn, open glare to dappled shade, moving wheels to still water.',
      },
    ],
  },
  {
    id: 'light-and-framing-in-midday-sun',
    entryNumber: 'Entry 03',
    title: 'Framing Midday Light Along the Bank',
    subtitle:
      'How pine silhouettes, natural ground shade, and vertical compositions balance harsh afternoon sun.',
    author: 'Lakbay Field Journal',
    publishedLabel: 'Camera Notes',
    readTime: '3 min read',
    location: 'Shoreline Pine Stand',
    coverMediaId: 'twin-pines-frame',
    blocks: [
      {
        type: 'paragraph',
        text: 'Shooting outdoors around noon usually flattens a landscape, washing out color and casting short shadows. Along this shoreline, however, the mix of dark evergreen bark, bright green turf, and deep blue water gave the midday sun real structure.',
      },
      {
        type: 'media',
        mediaId: 'twin-pines-frame',
        caption:
          'Using twin trunks as a natural frame holds the bright sky and water in check.',
      },
      {
        type: 'quote',
        text: 'Let the trees act as dark margins and step slightly into the shadow edge—the lake stays luminous while the foreground keeps its texture.',
        attribution: 'Composition Note, Pine Stand',
      },
      {
        type: 'paragraph',
        text: 'For portraits, stepping just outside the canopy or sitting inside the tree shadow kept harsh overhead contrast off the face while letting the clouds and distant mountains fill the background cleanly.',
      },
      {
        type: 'media',
        mediaId: 'meadow-seated',
        caption:
          'Low camera angle in soft tree shadow balances the subject against a wide vertical sky.',
      },
    ],
  },
];
