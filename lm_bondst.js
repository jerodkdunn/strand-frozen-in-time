// Bond Street station and the corner it makes on Oxford Street: West One with its two ways in (lm_bondst_w.js), the old station entrance, the record shop and the
// brick terrace on the south side (lm_bondst_c.js), the north side with the entrance in Marylebone Lane (lm_bondst_n.js), and the street itself (lm_bondst_s.js).
// Set out from street photographs of June 2025 whose cameras were solved together with the survey outline.
import{claim,openRing}from'./lm_picc_kit.js?v=89e9b3a4';
import{kitOf}from'./lm_bondst_kit.js?v=89e9b3a4';
import*as W from'./lm_bondst_w.js?v=89e9b3a4';
import*as C from'./lm_bondst_c.js?v=89e9b3a4';
import*as N from'./lm_bondst_n.js?v=89e9b3a4';
import*as S from'./lm_bondst_s.js?v=89e9b3a4';
const KEY='bondst',NUM=10665,IDS=[10665,31786,10095,10096,10100,10099,10090,10091,10093,31779,31778,10092,10103,10094,10645];
export function plan(ctx){const{D}=ctx;if(!D.b.some(b=>b.i===NUM))return;claim(ctx,IDS,KEY,[W.RING,...C.RINGS,C.REDB,...N.RINGS,[...S.KIOSK].reverse(),S.STALL]);S.plan(ctx);for(const r of[...W.HALLS,...C.HALLS,...N.HALLS])openRing(D,r)}
export function build(ctx){if(!ctx.D.b.some(b=>b.i===NUM))return;const K=kitOf(ctx),{B}=K,K0=B.bake;B.bake=false;
  const fw=W.frames(K),fc=C.frames(K),fn=N.frames(K),fm=C.redFrames(K);// the lit walls first, always in this order
  W.west(K,fw);C.south(K,fc);C.red(K,fm);N.north(K,fn);S.street(K);B.bake=K0;B.flag=0;B.emis=0;B.ao=1}
