import sys,importlib,subprocess,os
from concurrent.futures import ThreadPoolExecutor as T,ProcessPoolExecutor as P
def go(n):
    m,fn=n.split('.') if '.' in n else (n,n);s=getattr(importlib.import_module(m),fn)();open(f'{fn}.svg','w').write(s)
    subprocess.run(['google-chrome','--headless','--no-sandbox','--disable-gpu','--disable-component-update','--disable-background-networking',f'--user-data-dir=/tmp/ch-{fn}','--hide-scrollbars','--window-size=768,1152',f'--screenshot={fn}.png',f'file://{os.getcwd()}/{fn}.svg'],capture_output=True,timeout=100);return fn,len(s)//1024
if __name__=='__main__':
    with P(3) as e:
        for n,x in [(n,e.submit(go,n)) for n in sys.argv[1:]]:
            try:print(x.result())
            except Exception as q:print(n,'ERR',repr(q))
