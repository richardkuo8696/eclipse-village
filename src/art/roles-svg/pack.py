# 轉成遊戲用的身分卡（768×1152）與頭像（256×256）
from PIL import Image;import os
D='/home/user/eclipse-village/docs/assets/roles/'
F=dict(werewolf=(384,470,640),hushwolf=(384,490,680),minion=(384,500,400),seer=(384,390,430),thief=(384,380,430),trickster=(384,370,520),drunk=(384,400,430),insomniac=(355,380,440),twins=(384,480,740),hunter=(384,340,500),villager=(384,370,480),scapegoat=(384,390,430),bellringer=(400,490,480),alchemist=(384,370,470),rooster=(420,320,600),mayor=(384,350,520),witch=(384,330,560),guard=(384,340,560))
for k,(x,y,w) in F.items():
    a=Image.open(('wolf' if k=='werewolf' else k)+'.png').convert('RGB');a.save(D+k+'.webp',quality=84,method=6);x=min(max(x,w/2),768-w/2);y=max(y,w/2);a.crop((int(x-w/2),int(y-w/2),int(x+w/2),int(y+w/2))).resize((256,256),Image.LANCZOS).save(D+k+'-face.webp',quality=86,method=6);print(k,os.path.getsize(D+k+'.webp')//1024,end=' ')
W=Image.new('RGB',(9*256,2*384+256))
for i,k in enumerate(F):W.paste(Image.open(D+k+'.webp').resize((256,384),Image.LANCZOS),(i%9*256,i//9*384));W.paste(Image.open(D+k+'-face.webp').resize((128,128)),(i*128,800))
W.save('t.jpg',quality=92)
