/* Shared helpers for the classroom games: dice faces, rolling, small utilities. */
(function(){
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8],7:[0,2,3,4,5,6,8],8:[0,1,2,3,5,6,7,8],9:[0,1,2,3,4,5,6,7,8]};
const WORDS={
  en:['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'],
  fr:['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze'],
  es:['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce']
};
const K={
  reduce,
  $:id=>document.getElementById(id),
  esc:s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
  ri:(a,b)=>a+Math.floor(Math.random()*(b-a+1)),
  pick:a=>a[Math.floor(Math.random()*a.length)],
  shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},
  store:{get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}},
  /* face(v, style): style is 'num' | 'dots' | 'en' | 'fr' | 'es' */
  face(v,style){
    if(v==null)return '?';
    if(style==='dots'&&v>=1&&v<=9)return `<span class="pips${v>6?' p9':''}">${Array.from({length:9},(_,k)=>`<i class="${PIPS[v].includes(k)?'on':''}"></i>`).join('')}</span>`;
    if(WORDS[style]&&WORDS[style][v]!=null)return WORDS[style][v];
    return v<0?'−'+(-v):String(v);
  },
  isWord:s=>!!WORDS[s],
  /* animate dice elements, then call done(values) */
  roll(els,faces,styles,done){
    const vals=faces.map(f=>K.pick(f));
    const fin=()=>{els.forEach((el,i)=>{el.classList.remove('rolling');el.classList.toggle('word',K.isWord(styles[i]));el.innerHTML=K.face(vals[i],styles[i])});done(vals)};
    if(reduce)return fin();
    els.forEach(el=>el.classList.add('rolling'));
    let n=0;const t=setInterval(()=>{els.forEach((el,i)=>{el.classList.toggle('word',K.isWord(styles[i]));el.innerHTML=K.face(K.pick(faces[i]),styles[i])});if(++n>9){clearInterval(t);fin()}},80);
  },
  range:(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),
  words(n){ /* number in words, up to 999 999 */
    const o=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],t=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
    const h=x=>{let s=[];if(x>=100){s.push(o[Math.floor(x/100)]+' hundred');x%=100;if(x)s.push('and')}if(x>=20){s.push(t[Math.floor(x/10)]+(x%10?'-'+o[x%10]:''))}else if(x||!s.length)s.push(o[x]);return s.join(' ')};
    if(n===0)return 'zero';
    const th=Math.floor(n/1000),r=n%1000;let s=[];
    if(th)s.push(h(th)+' thousand');
    if(r){if(th&&r<100)s.push('and');s.push(h(r))}
    return s.join(' ');
  }
};
window.K=K;
})();
