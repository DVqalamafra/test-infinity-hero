/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import coverArt from './src/assets/images/comic_cover_art_1798662752848.jpg';
import page1Art from './src/assets/images/comic_page_1_1798662754974.jpg';
import page2Art from './src/assets/images/comic_page_2_1798662754749.jpg';
import page3Art from './src/assets/images/comic_page_3_1798662754790.jpg';
import page4Art from './src/assets/images/comic_page_4_1798662755813.jpg';
import backCoverArt from './src/assets/images/comic_back_cover_1798662755970.jpg';
import { ComicFace, Persona } from './types';

export const PRELOADED_GENRE = 'Wasteland Apocalypse';

export const PRELOADED_HERO: Persona = {
  base64: '',
  previewUrl: '/assets/aistudio/__694bd1ac.jpg',
  desc: 'The Main Hero',
};

export const PRELOADED_FRIEND: Persona = {
  base64: '',
  previewUrl: '/assets/aistudio/download_9f5f9ada.jpg',
  desc: 'The Co-Star',
};

export const PRELOADED_COVER_IMAGE_URL = coverArt;

export function createPreloadedComicFaces(): ComicFace[] {
  return [
    {
      id: 'cover',
      type: 'cover',
      imageUrl: coverArt,
      choices: [],
      isLoading: false,
      pageIndex: 0,
    },
    {
      id: 'page-1',
      type: 'story',
      imageUrl: page1Art,
      narrative: {
        caption: 'THE SIGNAL WOKE THE ENTIRE WASTELAND.',
        dialogue: 'THAT BEACON IS CALLING US.',
        scene: 'A dusty canyon town under a glowing golden radio beacon.',
        focus_char: 'hero',
        choices: [],
      },
      choices: [],
      isLoading: false,
      pageIndex: 1,
    },
    {
      id: 'page-2',
      type: 'story',
      imageUrl: page2Art,
      narrative: {
        caption: 'NO TURNING BACK NOW.',
        dialogue: 'THERE IT IS. THE GATE TO TOMORROW.',
        scene: 'Both heroes leaping across canyon rocks toward a steel archway.',
        focus_char: 'friend',
        choices: [],
      },
      choices: [],
      isLoading: false,
      pageIndex: 2,
    },
    {
      id: 'page-3',
      type: 'story',
      imageUrl: page3Art,
      narrative: {
        caption: 'ONE CHOICE WILL SHAPE WHAT COMES NEXT.',
        dialogue: 'WHICH TRUTH DO WE TRUST?',
        scene: 'At the glowing ancient portal arch choosing between golden and cobalt light.',
        focus_char: 'friend',
        choices: ['TRUST THE GOLDEN LIGHT', 'FOLLOW THE COBALT PATH'],
      },
      choices: ['TRUST THE GOLDEN LIGHT', 'FOLLOW THE COBALT PATH'],
      isDecisionPage: true,
      isLoading: false,
      pageIndex: 3,
    },
    {
      id: 'page-4',
      type: 'story',
      imageUrl: page4Art,
      narrative: {
        caption: 'OUT OF THE ASHES, A NEW HORIZON.',
        dialogue: 'TO BE CONTINUED...',
        scene: 'The gateway opens to reveal a lush reborn valley.',
        focus_char: 'hero',
        choices: [],
      },
      choices: [],
      isLoading: false,
      pageIndex: 4,
    },
    {
      id: 'page-5',
      type: 'back_cover',
      imageUrl: backCoverArt,
      choices: [],
      isLoading: false,
      pageIndex: 5,
    },
  ];
}
