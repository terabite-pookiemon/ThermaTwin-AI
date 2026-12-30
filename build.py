js=open('twin.js').read().split("if(typeof module")[0]
open('index.html','w').write(open('template.html').read().replace('/*TWIN*/',js))
