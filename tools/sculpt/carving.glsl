// surface detail from a height map, without tangents: h is +-rng metres about the light mesh; cv is how deep in a groove the point lies
vec3 carved(sampler2D t,float rng,vec2 u,vec3 N,vec3 P,out float cv){
  vec2 z=vec2(textureSize(t,0)),dx=dFdx(u),dy=dFdy(u);float h0=texture(t,u).r;
  vec2 e=1./z;float hu=texture(t,u+vec2(e.x,0.)).r-texture(t,u-vec2(e.x,0.)).r,hv=texture(t,u+vec2(0.,e.y)).r-texture(t,u-vec2(0.,e.y)).r;vec2 g=vec2(hu,hv)*z*rng;
  vec3 Px=dFdx(P),Py=dFdy(P),r1=cross(Py,N),r2=cross(N,Px);float D=dot(Px,r1);vec3 G=sign(D)*(dot(g,dx)*r1+dot(g,dy)*r2);
  float w=texture(t,u,3.2).r;cv=clamp(1.+(h0-w)*rng*220.,.18,1.25);
  return normalize(abs(D)*N-G);}
