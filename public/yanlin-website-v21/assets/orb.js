/* 岩霖首屏丝绸球：WebGL 片段着色器，4 层绸缎褶皱，颜色围绕品牌金 #E6A23C */
function silkOrb(cv, opt){
  var gl = cv.getContext('webgl', {alpha:true, premultipliedAlpha:true, antialias:false, preserveDrawingBuffer:!!opt.keep});
  if (!gl) return null;
  var FS = [
  'precision highp float;uniform vec2 R;uniform float T;uniform float V;',
  'vec3 ink(float t){',
  ' vec3 a=vec3(1.,.976,.925),b=vec3(1.,.925,.77),c=vec3(.984,.827,.555),d=vec3(.950,.725,.405),e=vec3(.895,.600,.290);',
  ' t=clamp(t,0.,1.)*4.;',
  ' vec3 k=mix(a,b,smoothstep(0.,1.,t));k=mix(k,c,smoothstep(1.,2.,t));k=mix(k,d,smoothstep(2.,3.,t));return mix(k,e,smoothstep(3.,4.,t));}',
  'float wave(float x,float i){',
  ' return .30*sin(x*1.55+i*1.35+V+T*.22)+.13*sin(x*2.7-i*.9+V*2.-T*.17)+.05*sin(x*4.1+i*2.1+T*.13);}',
  'void main(){',
  ' vec2 p=(gl_FragCoord.xy*2.-R)/R.y;float r=length(p);',
  ' float z=sqrt(max(0.,1.-r*r));vec2 q=p*(1.+.22*(1.-z));',
  ' float an=-.62;q=mat2(cos(an),-sin(an),sin(an),cos(an))*q;',
  ' vec3 col=ink(.18+.25*(q.y*.5+.5));',
  ' for(int n=0;n<4;n++){',
  '  float i=float(n);',
  '  float c=0.86-i*.56+wave(q.x,i)*(.75+.12*i);',
  '  float d=c-q.y;',
  '  float k=smoothstep(-.7,.9,sin(q.x*1.5+i*2.3+V+T*.12));','  float w=mix(.16,.008,k);',
  '  float m=smoothstep(0.,w,d);',
  '  float sh=exp(-max(-d,0.)*7.)*(1.-m);',
  '  col=mix(col,col*vec3(.93,.80,.62),sh*.50*k);',
  '  float g=1.-exp(-max(d,0.)*2.6);',
  '  float tone=.02+.74*g+.20*sin(q.x*1.2+i*1.7+V+T*.1)*g+.03*i;',
  '  vec3 s=ink(tone);',
  '  s+=vec3(1.,.93,.78)*exp(-pow((d-.02)/.028,2.))*.045*k;',
  '  col=mix(col,s,m);',
  ' }',
  ' float l=smoothstep(1.15,0.,length(p-vec2(-.5,.55)));col=mix(col,vec3(1.,.985,.95),l*.62);',
  ' float rg=smoothstep(1.1,.0,length(p-vec2(.95,-.05)));col=mix(col,vec3(1.,.84,.50),rg*.40);',
  ' float rim=smoothstep(.72,1.,r);col=mix(col,vec3(1.,.97,.90),rim*rim*.60);',
  ' float a=1.-smoothstep(1.-3./R.y,1.,r);','a*=mix(1.,smoothstep(-1.02,-.42,p.y),.92);',
  ' gl_FragColor=vec4(clamp(col,0.,1.)*a,a);}'].join('\n');
  function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(o));return null;}return o;}
  var v=sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'),f=sh(gl.FRAGMENT_SHADER,FS);if(!v||!f)return null;
  var P=gl.createProgram();gl.attachShader(P,v);gl.attachShader(P,f);gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))return null;gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'a');var loc=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  var uR=gl.getUniformLocation(P,'R'),uT=gl.getUniformLocation(P,'T'),uV=gl.getUniformLocation(P,'V');
  return function(t){gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(uR,cv.width,cv.height);gl.uniform1f(uT,t*(opt.speed||1));gl.uniform1f(uV,opt.v||0);gl.drawArrays(gl.TRIANGLES,0,3);};
}
