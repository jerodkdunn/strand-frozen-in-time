// Marylebone station with its glazed porch, and the old Great Central Hotel facing it.
import{claim}from'./lm_marylebone_kit.js?v=1696f85c';
import{hotel}from'./lm_marylebone_hotel.js?v=1696f85c';
import{porch}from'./lm_marylebone_porch.js?v=1696f85c';
import{station,walk}from'./lm_marylebone_station.js?v=1696f85c';
export const NUM=[20767,20768,20769,19803,19804,19805,19806,19807,19811,19802];
export function plan(c){claim(c,NUM,'marylebone')}
export function deck(x,y){return walk(x,y)}
export function build(c){hotel(c);porch(c);station(c)}
