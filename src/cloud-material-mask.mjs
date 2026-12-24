// Authored source-pixel hard-material footprints; independent of viewport crop.
const SHAPES={
'expedition-foundry-portrait':{w:608,h:1080,polys:[
[[0,0],[280,0],[241,54],[208,66],[179,125],[137,152],[95,254],[53,328],[20,403],[0,430]],
[[608,0],[608,220],[515,237],[474,237],[508,177],[541,126],[472,159],[501,111],[523,66],[520,0]],
[[608,449],[608,607],[569,568],[580,530],[554,537],[576,482]],
[[608,698],[608,1080],[0,1080],[0,1029],[76,999],[177,997],[251,960],[339,905],[395,848],[444,816],[476,759],[515,729],[552,663],[585,708]],
[[0,844],[60,833],[34,887],[0,931]],[[0,941],[89,934],[64,977],[0,1010]],[[286,45],[302,27],[311,39],[292,55]],[[478,33],[493,22],[507,31],[490,41]],[[525,154],[541,130],[550,150],[536,167]],[[529,532],[548,514],[557,528],[543,544]],[[336,895],[351,877],[359,888],[345,900]],[[396,857],[411,838],[420,851],[404,867]],[[0,802],[14,797],[18,811],[0,819]]]},
'expedition-foundry-landscape':{w:1080,h:608,polys:[
[[0,0],[530,0],[478,40],[415,64],[359,89],[353,58],[289,73],[220,56],[166,121],[95,139],[57,186],[47,230],[23,210],[0,302]],
[[1080,0],[1080,168],[1010,159],[935,133],[967,88],[983,55],[950,40],[920,0]],
[[1080,196],[1080,608],[590,608],[657,582],[725,551],[808,510],[852,466],[907,393],[959,373],[984,322],[1027,244],[1054,200]],
[[0,312],[75,349],[111,410],[183,471],[239,496],[312,529],[405,556],[498,567],[569,608],[0,608]]]},
'expedition-convergence-portrait':{w:608,h:1080,polys:[
[[608,0],[608,169],[560,168],[540,175],[509,196],[476,235],[489,165],[471,136],[453,115],[431,156],[416,179],[411,151],[376,199],[345,245],[350,180],[366,100],[392,59],[404,68],[436,0],[465,0],[471,75],[504,42],[522,0]],
[[0,270],[44,259],[66,247],[118,234],[102,275],[83,338],[112,373],[204,346],[171,395],[110,426],[80,456],[58,495],[0,569]],
[[608,651],[608,1080],[77,1080],[172,1034],[231,986],[293,931],[321,916],[358,821],[395,744],[405,833],[432,870],[449,867],[490,788],[506,736],[487,672],[467,594],[520,622],[569,682]]]},
'expedition-convergence-landscape':{w:1080,h:608,polys:[
[[0,0],[476,0],[483,145],[446,118],[398,93],[335,95],[310,120],[268,114],[238,136],[184,170],[178,143],[151,133],[101,200],[54,220],[0,304]],
[[1080,0],[1080,115],[1031,104],[981,142],[920,195],[870,233],[831,287],[839,236],[868,172],[886,129],[894,105],[874,132],[838,175],[844,135],[869,92],[895,55],[906,35],[927,0]],
[[1080,426],[1080,608],[224,608],[291,577],[326,550],[389,515],[450,489],[482,477],[485,518],[511,564],[552,554],[617,534],[675,494],[720,474],[735,499],[757,442],[824,361],[868,341],[918,318],[902,360],[906,390],[930,414],[948,398],[958,431],[992,467],[1022,460],[1043,468],[1062,439]]]}
};
const cache=new Map();
export function materialMaskFor(key){const shape=SHAPES[key];if(!shape)return null;if(cache.has(key))return cache.get(key);
 const c=document.createElement('canvas');c.width=c.height=512;const q=c.getContext('2d');q.fillStyle='#000';q.fillRect(0,0,512,512);
 const path=()=>{q.beginPath();for(const poly of shape.polys){q.moveTo(poly[0][0]*512/shape.w,poly[0][1]*512/shape.h);for(const [x,y]of poly.slice(1))q.lineTo(x*512/shape.w,y*512/shape.h);q.closePath();}};
 // Round graded dilation; the white core covers hard edges. Both original and displaced
 // source coordinates are screened so even the maximum warp cannot import hard geometry.
 q.lineJoin=q.lineCap='round';for(const [width,alpha]of [[64,.12],[48,.20],[34,.30],[22,.50],[12,1]]){path();q.globalAlpha=alpha;q.strokeStyle='#fff';q.lineWidth=width;q.stroke();}
 q.globalAlpha=1;path();q.fillStyle='#fff';q.fill();cache.set(key,c);return c;
}
export function materialMaskKey(bg){return /(?:^|\/)(expedition-(?:foundry|convergence)-(?:portrait|landscape))\.webp(?:[?#].*)?$/.exec(bg?.src??'')?.[1]??'';}
const alphaCache=new Map();
export function materialAlphaFor(key){const m=materialMaskFor(key);if(!m)return null;if(alphaCache.has(key))return alphaCache.get(key);const c=document.createElement('canvas');c.width=m.width;c.height=m.height;const q=c.getContext('2d');q.drawImage(m,0,0);const id=q.getImageData(0,0,c.width,c.height);for(let i=0;i<id.data.length;i+=4){id.data[i+3]=id.data[i];id.data[i]=id.data[i+1]=id.data[i+2]=255;}q.putImageData(id,0,0);alphaCache.set(key,c);return c;}
