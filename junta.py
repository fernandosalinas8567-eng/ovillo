# junta src/ en index.html, un solo archivo que se abre con doble clic: python3 junta.py
import os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
lee=lambda f:open('src/'+f,encoding='utf-8').read()
js=''.join(lee(f+'.js') for f in ('universo','gesto','mano','medido','vivo','forma','familias','nietas','trazo','cuerpo','forma_vivo','forma_mide','mesa'))
open('index.html','w',encoding='utf-8').write(lee('plantilla.html').replace('/*CUERPOS*/',lee('cuerpos.js')).replace('/*UNIVERSO*/',js))
print('index.html',os.path.getsize('index.html')//1024,'KB')
