// Landmarks modelled one file each (lm_<key>.js), drawn by whichever piece of the city holds them. at: map position. Only the pieces that need a file fetch it.
export const MARKS={
  soho:{at:[-665.6,610.5],load:()=>import('./lm_soho.js?v=26b62776')},
};
const within=([x0,y0,x1,y1],[x,y])=>x>=x0&&x<x1&&y>=y0&&y<y1;
export async function marksIn(box){const K=Object.keys(MARKS).filter(k=>within(box,MARKS[k].at));return Promise.all(K.map(k=>MARKS[k].load()))}
