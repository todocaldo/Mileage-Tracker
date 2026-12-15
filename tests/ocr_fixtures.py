from PIL import Image, ImageFont, ImageDraw
import json, base64, sys
items=[]
def fixture(name, im, expected):
 items.append(dict(name=name,width=im.width,height=im.height,expected=expected,data=base64.b64encode(im.convert('RGBA').tobytes()).decode()))
for font,text,invert in [('DejaVuSansMono','32506.4',False),('DejaVuSans-Bold','123456',True),('DejaVuSans','98765.2',False)]:
 im=Image.new('RGB',(560,120),'white' if invert else '#101010');ImageDraw.Draw(im).text((25,10),text,font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/'+font+'.ttf',85),fill='black' if invert else 'white');fixture(font,im,text)
segments=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'];im=Image.new('RGB',(530,140),'black');dr=ImageDraw.Draw(im)
for i,d in enumerate('208419'):
 for k,b in {'a':(13,4,67,14),'b':(68,18,78,56),'c':(68,64,78,102),'d':(13,106,67,116),'e':(1,64,11,102),'f':(1,18,11,56),'g':(13,55,67,65)}.items():
  if k in segments[int(d)]:dr.rectangle((b[0]+i*86+5,b[1]+10,b[2]+i*86+5,b[3]+10),fill='#dfefcc')
fixture('seven-segment',im,'208419');fixture('blank',Image.new('RGB',(250,80),'#333'),None)
open(sys.argv[1],'w').write(json.dumps(items))
