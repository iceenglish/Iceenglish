import json,numpy as np,soundfile as sf,subprocess
SR=48000
subprocess.run('ffmpeg -v error -y -i e/in.mp4 -ac 1 -ar 48000 -af highpass=f=85,afftdn=nr=14:nf=-42,equalizer=f=250:t=q:w=1:g=-2,equalizer=f=3500:t=q:w=1.2:g=3,acompressor=threshold=-26dB:ratio=3:attack=8:release=120:makeup=2 e/v.wav',shell=True,check=True)
V,_=sf.read('e/v.wav')
# scene, caption, [(src in, src out)], pause after
E=[('q1','ये सुनते ही आप भी चुप हो जाते हैं?',[(.70,2.47)],.18),
('stuck','जवाब मन में होता है,',[(2.86,4.18)],0),('stuck','पर English नहीं निकलती।',[(4.18,4.86),(5.20,6.05)],.22),
('fault','इसमें आपकी गलती नहीं है।',[(6.24,7.56)],.18),('fault','शायद किसी ने आपको शुरू से सिखाया ही नहीं।',[(7.86,10.2)],.28),
('intro','Hello दोस्तों! मेरा नाम है आशिक़ अली,',[(10.67,12.5)],.15),('intro','और मैं लाया हूँ Hindi to English Speaking Course।',[(13.14,15.93)],.25),
('abc','English बिल्कुल नहीं आती? कोई बात नहीं!',[(16.42,18.9)],.15),('abc','हम A, B, C, D से शुरू करेंगे।',[(19.2,21.52)],.2),
('levels','पहले sounds और छोटे sentences,',[(21.9,23.85)],.12),('levels','फिर दुकान, doctor और phone calls की बातचीत,',[(24.12,26.84),(28.11,28.6)],.18),('levels','फिर fluency…',[(29.09,29.99)],1.2)]
b,sr=sf.read('a/00_bm_george.wav');b=np.interp(np.arange(int(len(b)*SR/sr))*sr/SR,np.arange(len(b)),b)
rms=lambda a:np.sqrt((a[abs(a)>.01]**2).mean())
gv=.13/rms(np.concatenate([V[int(x*SR):int(y*SR)] for _,_,c,_ in E for x,y in c]))
t=.3;cl=[(t,b*.12/rms(b))];segs=[dict(cap='“Tell me about yourself.”',start=t,end=t+len(b)/SR)];scenes=[dict(name='hook',start=0)];src=[]
t+=len(b)/SR+.2
for sc,cap,cuts,pa in E:
    if scenes[-1]['name']!=sc:scenes.append(dict(name=sc,start=round((t-.05)*30)/30))
    s0=t
    for x,y in cuts:
        a=V[int(x*SR):int(y*SR)].copy()*gv;f=480;a[:f]*=np.linspace(0,1,f);a[-f:]*=np.linspace(1,0,f)
        cl.append((t,a));src.append([t,x,y]);t+=y-x
    segs.append(dict(cap=cap,start=round(s0,3),end=round(t,3)));t+=pa
scenes.append(dict(name='end',start=round(t*30)/30));dur=t+4.6
N=int(dur*SR);v=np.zeros(N+SR)
for s,a in cl:v[int(s*SR):int(s*SR)+len(a)]+=a
v=v[:N];env=[]
for f in range(int(dur*30)+1):
    c=int((f+.5)*SR/30);x=v[max(0,c-1200):c+1200];env.append([float(min(1,max(0,(np.sqrt((x**2).mean() if len(x) else 0)-.012)/.17))**.75),0.2])
json.dump(dict(segs=segs,scenes=scenes,env=env,dur=dur,src=src),open('e/d.json','w'),ensure_ascii=False)
code=open('s/audio.py').read();syn=code[code.index('rng=np'):code.index("q=lambda i")];exec(syn)
q=lambda i:segs[i]['start'];S={s['name']:s['start'] for s in scenes}
for s in scenes[1:]:put(fx,s['start']-.12,whoosh(),.14)
for i in range(3):put(fx,q(1)+.2+i*.2,popx(),.12);put(fx,q(5)+.1+i*.2,popx(),.12)
for i in range(4):put(fx,q(9)+.38+i*.24,popx(),.14)
for a in(q(10),q(11),q(12),q(12)+1.1,q(6)+.8,q(7),q(4)+.1,S['end']+.1,S['end']+.6,S['end']+1.3):put(fx,a,popx(),.15)
for a in(S['end']+1.9,q(8)+1.6):put(fx,a,ding(),.07)
sm=np.convolve(abs(v),np.ones(9600)/9600,'same');duck=1-.6*np.clip(sm/.05,0,1);fade=np.minimum(1,(dur-np.arange(N)/SR)/1.2)
mix=np.tanh((v+m*.28*duck*fade+fx[:N]*.8)*1.3)/1.3;sf.write('e/mix.wav',mix,SR);sf.write('e/vo.wav',v,SR)
print(dur,scenes)
