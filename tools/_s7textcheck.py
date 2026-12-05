import re
h=open(r'G:\dsh文本工作区\TerraLifeSimulation\docs\dossier-previews\style-7.html',encoding='utf-8').read()
h=re.sub(r'data:image/[^"\']+','',h)
h=re.sub(r'<style.*?</style>','',h,flags=re.S)
h=re.sub(r'<script.*?</script>','',h,flags=re.S)
t=re.sub(r'<[^>]+>',' ',h)
for term in ['[object Object]','undefined','NaN']:
 print(term,t.count(term))
i=t.find('PATIENT')
print(t[i:i+500])
