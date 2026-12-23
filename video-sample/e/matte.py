import numpy as np,onnxruntime as ort,subprocess
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
W,H=720,1280
p=subprocess.Popen(['ffmpeg','-v','error','-i','e/in.mp4','-vf','fps=30,hflip,eq=contrast=1.05:brightness=0.03:saturation=1.08:gamma=1.06','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
s=ort.InferenceSession('m/rvm.onnx');r=[np.zeros((1,1,1,1),'f4')]*4;i=0;ex=ThreadPoolExecutor(2)
def save(i,x):Image.fromarray(x,'RGBA').save(f'e/m/{i:04d}.webp',quality=90,method=0)
while len(b:=p.stdout.read(W*H*3))==W*H*3:
    x=(np.frombuffer(b,np.uint8).reshape(H,W,3)/255.).astype('f4').transpose(2,0,1)[None]
    if i==0:
        for _ in range(4):_a,_b,*r=s.run(None,dict(src=x,r1i=r[0],r2i=r[1],r3i=r[2],r4i=r[3],downsample_ratio=np.array([.4],'f4')))
    f,a,*r=s.run(None,dict(src=x,r1i=r[0],r2i=r[1],r3i=r[2],r4i=r[3],downsample_ratio=np.array([.4],'f4')))
    a=np.clip((a[0]-.06)/.9,0,1);ex.submit(save,i,np.uint8(np.concatenate([f[0],a]).transpose(1,2,0)*255));i+=1
ex.shutdown();print('done',i)
