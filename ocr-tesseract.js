/* Local Tesseract.js 7.0.0; no CDN or remote processing.
   Odometer-specific prioritization, not a vehicle identity or mileage predictor. */
window.DashboardOCR=(()=>{
  let workerPromise=null, queue=Promise.resolve();
  const vendor='vendor/tesseract/';
  function getWorker(){
    if(!workerPromise){
      workerPromise=Tesseract.createWorker('eng',1,{
        workerPath:vendor+'worker.min.js',corePath:vendor+'tesseract-core-lstm.js',
        langPath:vendor,gzip:false,workerBlobURL:false,cacheMethod:'none'
      }).catch(e=>{workerPromise=null;throw e});
    }
    return workerPromise;
  }
  function cropCanvas(source,region,enhance=false){
    const c=document.createElement('canvas'), {x,y,w,h}=region;
    const scale=Math.min(3,Math.max(1,1000/w),1800/Math.max(w,h));
    const pad=14;
    c.width=Math.ceil(w*scale)+pad*2;c.height=Math.ceil(h*scale)+pad*2;
    const ctx=c.getContext('2d',{willReadFrequently:true});
    ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);
    ctx.imageSmoothingEnabled=true;
    ctx.drawImage(source,x,y,w,h,pad,pad,c.width-2*pad,c.height-2*pad);
    if(enhance){
      const im=ctx.getImageData(pad,pad,c.width-2*pad,c.height-2*pad),d=im.data;
      const histogram=new Array(256).fill(0);for(let i=0;i<d.length;i+=4)histogram[Math.round(.299*d[i]+.587*d[i+1]+.114*d[i+2])]++;
      let lo=0,hi=255,n=d.length/4,k=0;while(lo<254&&(k+=histogram[lo])<n*.05)lo++;k=0;while(hi>lo+1&&(k+=histogram[hi])<n*.02)hi--;
      if(hi-lo>25){for(let i=0;i<d.length;i+=4){let v=Math.round(.299*d[i]+.587*d[i+1]+.114*d[i+2]);v=255-Math.min(255,Math.max(0,Math.round((v-lo)*255/(hi-lo))));d[i]=d[i+1]=d[i+2]=v;}ctx.putImageData(im,pad,pad);}
    }
    return c;
  }
  const numeric=/^\d{1,9}(?:\.\d{1,3})?$/;
  function contextual(text){
    let matches=new Set();
    for(const raw of text.split(/\n/)){
      const line=raw.replace(/(\d),(?=\d{3}(?:\D|$))/g,'$1').replace(/(\d)(?=(?:miles|mile|mites|miies)\b)/gi,'$1 ');
      // Full photo: explicit instrument label required, never choose an arbitrary gauge number.
      const label=/\b(?:odo|od0|0do|odometer|miles|mile|mites|miies)\b/i.test(line);
      if(!label||/\btrip\s*[ab]?\b/i.test(line))continue;
      const nums=line.match(/\b\d{4,9}(?:\.\d{1,3})?\b/g)||[];
      if(nums.length===1)matches.add(nums[0]);
    }
    return matches.size===1?[...matches][0]:null;
  }
  function standalone(text){
    const s=text.trim().replace(/(\d),(?=\d{3}(?:\D|$))/g,'$1').replace(/\s+$/,'');
    return numeric.test(s)?s:null;
  }
  async function run(source,opt){
    const worker=await getWorker();
    const full={x:0,y:0,w:source.width,h:source.height};
    const read=async(region,psm,enhance)=>{
      await worker.setParameters({tessedit_pageseg_mode:String(psm),preserve_interword_spaces:'1',tessedit_char_whitelist:''});
      const cv=cropCanvas(source,region,enhance);
      const {data}=await worker.recognize(cv);
      return data;
    };
    const result=(text,region,method,confidence)=>({text,region,method,confidence,quality:'OCR suggestion'});
    if(opt.manual){
      const data=await read(full,7,false);
      const text=contextual(data.text)||standalone(data.text);
      if(text)return result(text,full,'Selected crop',data.confidence);
      const next=await read(full,7,true);
      const retry=contextual(next.text)||standalone(next.text);
      if(retry)return result(retry,full,'Enhanced crop',next.confidence);
      const fallback=window.OdometerOCR?.recognize(source);
      return fallback?{...fallback,region:full,method:'Digit matcher (crop)'}:null;
    }
    // Typical centered portrait photo: isolate the lower portion of the instrument display.
    // These are broad relative bounds, never a stored mileage or a hard-coded numeric answer.
    if(source.height>source.width*1.08){
      const region={x:Math.round(source.width*.36),y:Math.round(source.height*.695),w:Math.round(source.width*.26),h:Math.round(source.height*.054)};
      const wider={x:Math.round(source.width*.30),y:Math.round(source.height*.66),w:Math.round(source.width*.38),h:Math.round(source.height*.12)};
      const lower={x:Math.round(source.width*.35),y:Math.round(source.height*.718),w:Math.round(source.width*.27),h:Math.round(source.height*.028)};
      const upper={x:Math.round(source.width*.35),y:Math.round(source.height*.701),w:Math.round(source.width*.27),h:Math.round(source.height*.028)};
      for(const [area,enhance] of [[region,false],[lower,false],[upper,false],[region,true],[lower,true],[wider,false],[wider,true]]){
        const data=await read(area,6,enhance);
        const value=contextual(data.text);
        if(value&&data.confidence>=35)return result(value,area,'Dashboard odometer region',data.confidence);
      }
    }
    // Alternate framing and closeups. Avoid extracting random dashboard numbers.
    const data=await read(full,11,false);
    const value=contextual(data.text)||standalone(data.text);
    if(value&&data.confidence>=35)return result(value,full,'Photo scan',data.confidence);
    if(source.width>=source.height*1.8){
      const line=await read(full,7,false);
      const v=contextual(line.text)||standalone(line.text);
      if(v&&line.confidence>=35)return result(v,full,'Close-up scan',line.confidence);
    }
    return null;
  }
  function recognize(source,opt={}){
    // Serial access to keep one worker safe across quick retakes.
    const job=queue.catch(()=>{}).then(()=>run(source,opt));
    queue=job.catch(()=>{});
    return job;
  }
  return {recognize};
})();
