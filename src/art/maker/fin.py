from PIL import Image;import os
from concurrent.futures import ThreadPoolExecutor as X
D='/home/user/eclipse-village/docs/assets/';os.makedirs(D+'roles',exist_ok=True);os.makedirs(D+'bg',exist_ok=True)
I='werewolf hushwolf minion seer thief trickster drunk insomniac twins hunter villager scapegoat bellringer alchemist rooster mayor'.split()
def f(i):
  im=Image.open(f'fin/{i}P.png').convert('RGBA');q=88
  while True:
    im.save(D+f'roles/{i}.webp',quality=q,method=6,alpha_quality=80);s=os.path.getsize(D+f'roles/{i}.webp')
    if s<145000:break
    q-=6
  Image.open(f'fin/{i}G.png').convert('RGBA').resize((256,256),Image.LANCZOS).save(D+f'roles/{i}-face.webp',quality=86,method=6)
  return i,s//1024,im.size
print(list(X(3).map(f,I)));Image.open('fin/AX.jpg').save(D+'bg/home.webp',quality=84,method=6);print(os.path.getsize(D+'bg/home.webp')//1024)
W=Image.new('RGB',(8*260,2*390+60),'#142a72')
for k,i in enumerate(I):
  a=Image.open(D+f'roles/{i}.webp').resize((260,390),Image.LANCZOS);W.paste(a,(k%8*260,k//8*420+10),a)
os.makedirs('/mnt/project-files/art-final',exist_ok=True);W.save('/mnt/project-files/art-final/roles-16.jpg',quality=92)
