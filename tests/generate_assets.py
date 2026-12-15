from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import json
root=Path(__file__).resolve().parents[1]
fonts=['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf','/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf','/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf','/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf','/usr/share/fonts/truetype/lato/Lato-Regular.ttf','/usr/share/fonts/truetype/lato/Lato-Bold.ttf','/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf','/usr/share/fonts/truetype/noto/NotoSans-CondensedBold.ttf']
model=[]
def add(im,d):
    im=im.crop(im.getbbox()); ratio=im.width/im.height
    im=im.resize((16,24),Image.Resampling.LANCZOS)
    model.append([str(d),round(ratio,3),''.join('1' if x>=128 else '0' for x in im.getdata())])
for f in fonts:
    if not Path(f).exists(): continue
    for d in range(10):
        im=Image.new('L',(160,160)); ImageDraw.Draw(im).text((20,5),str(d),font=ImageFont.truetype(f,100),fill=255);add(im,d)
segments=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg']
for thick in [7,10,14]:
 for d,s in enumerate(segments):
    im=Image.new('L',(80,120)); dr=ImageDraw.Draw(im)
    for seg,xy in {'a':(13,4,67,4+thick),'b':(68,8+thick,68+thick,56),'c':(68,64,68+thick,112-thick),'d':(13,116-thick,67,116),'e':(1,64,1+thick,112-thick),'f':(1,8+thick,1+thick,56),'g':(13,60-thick//2,67,60+thick//2)}.items():
        if seg in s: dr.rectangle(xy,fill=255)
    add(im,d)
(root/'assets/digit-model.js').write_text('/* Original numeric templates; generated from local font rasterizations and geometric seven-segment glyphs. */\nwindow.DIGIT_MODEL='+json.dumps(model,separators=(',',':'))+';\n')
for n in [192,512]:
 im=Image.new('RGB',(n,n),'#173c50'); d=ImageDraw.Draw(im); k=n/192
 def box(x):return tuple(round(v*k) for v in x)
 d.rounded_rectangle(box((36,42,156,150)),radius=int(18*k),fill='#f1f5f7');d.rounded_rectangle(box((48,59,144,105)),radius=int(8*k),fill='#173c50'); f=ImageFont.truetype(fonts[2],int(27*k));d.text((96*k,82*k),'123',font=f,anchor='mm',fill='white'); d.line([box((58,122)),box((134,122))],fill='#27664f',width=int(7*k));im.save(root/f'assets/icon-{n}.png')
