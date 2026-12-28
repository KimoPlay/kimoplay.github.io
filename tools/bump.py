"""Run before every release: gives every /assets css and js link in the HTML pages a new ?v=, so browsers fetch the new files at once.
   python3 tools/bump.py            (version = today's date and time, UTC)"""
import re,glob,time,os
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/..')
V=time.strftime('%Y%m%d%H%M',time.gmtime())
for f in glob.glob('**/*.html',recursive=True):
  s=open(f).read();t=re.sub(r'((?:href|src)="/assets/[^"?]+\.(?:css|js))(\?v=[^"]*)?"',lambda m:m.group(1)+'?v='+V+'"',s)
  if t!=s:open(f,'w').write(t);print(f)
print('v='+V)
