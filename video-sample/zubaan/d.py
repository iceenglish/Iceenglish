import json,numpy as np,soundfile as sf,subprocess
subprocess.run(['ffmpeg','-v','error','-y','-i','/root/.claude/uploads/a0e0d087-2d88-55ff-b982-4308d6efee0b/b50afd82-zaid_bin_sabit_english_story.wav','-ac','1','-ar','24000','g/v24b.wav'])
v,SR=sf.read('g/v24b.wav');
E='''0-.49
1.6-2.49 3.3-4.24
5.19-6.39 6.84-8.41
10.69-12.1
13.39-14.61 14.96-15.8
16.39-17.63
18.29-19.27 19.65-21.33
21.76-22.63
23.67-24.55
25.39-26.69
27.38-28.15 28.54-29.38
30.14-31.69 32.14-33.04
35.14-36.21 36.63-37.99
39.91-40.64
41.41-43.1
43.53-45.37
46.09-47.2
49.28-51.06
51.95-52.53 53.25-54.04
54.81-57.09
57.32-58.64
59.35-61.92
62.46-63.6 64.61-64.73 64.99-65.94
66.42-68.47
70.11-70.29 70.5-71.91
72.78-72.98 73.6-74.66 75.31-75.89
77.42-78.61
79.05-79.81
80.56-80.97 81.33-82.15 82.75-83.41
84.58-85.4'''
GAP={3:.7,4:.75,8:.8,12:.8,13:.9,17:.85,22:.6,24:.75,26:.7}
raw=v;P=.08;out=np.zeros(int(100*SR));t=0;NS=[];prev=None
for i,l in enumerate(E.split('\n')):
    ps=[tuple(map(float,x.split('-'))) for x in l.split()]
    if i:t+=GAP.get(i,min(.55,ps[0][0]-prev))
    s0=t
    for j,(a,b) in enumerate(ps):
        if j:t+=min(.4,a-ps[j-1][1])
        x=raw[int(max(0,a-P)*SR):int((b+P)*SR)].copy();f=int(.02*SR);x[-f:]*=np.linspace(1,0,f)
        if a>0:x[:f]*=np.linspace(0,1,f)
        k=int((t-min(P,a))*SR);out[k:k+len(x)]+=x;t+=b-a
    NS.append((s0,t));prev=ps[-1][1]
DUR=t+1.8;N=int(DUR*SR);v=out[:N]
C='''0 .55|मदीना।
1.25 3.48|आज से लगभग चौदह सौ साल पहले।
4.38 6.49|एक नौजवान को एक अनोखा हुक्म मिलता है।
7.36 8.53|“एक नई ज़ुबान सीखो।”
9.49 11.55|ये हुक्म देने वाले थे अल्लाह के रसूल,
12.05 13.45|सल्लल्लाहु अलैहि वसल्लम।
14.29 16.78|और वो नौजवान थे हज़रत ज़ैद बिन साबित,
17 17.84|रज़ियल्लाहु अन्हु।
18.7 19.46|ज़रूरत क्या थी?
20.22 21.63|दूसरी क़ौम से ख़त आते थे।
22.26 24.07|उन्हें पढ़ना था, और जवाब लिखना था।
24.94 27.17|और हज़रत ज़ैद ने वो ज़ुबान कितने दिन में सीखी?
27.87 30.35|रिवायत में आता है: आधे महीने से भी कम में!
31.28 32.02|अब ज़रा सोचिए।
32.87 34.4|आज हम में से कई लोग कहते हैं:
34.4 36.08|“English तो अंग्रेज़ों की ज़ुबान है।
36.52 37.6|इसे सीखना ग़ुलामी है।”
38.39 39.97|लेकिन ज़ुबान ग़ुलामी नहीं होती।
40.57 41.46|ज़ुबान एक ज़रिया है।
42.2 44.06|इसी ज़ुबान से आप interview दे सकते हैं,
44.34 45.61|doctor से बात कर सकते हैं,
45.89 48.41|और अपने दीन की बात दुनिया तक पहुँचा सकते हैं।
49.11 51.1|ग़ुलामी तब है, जब English बोल कर
51.1 53.28|हम अपनी ही ज़ुबान पर शर्माने लगें।
53.8 54.99|तो English ज़रूर सीखिए।
55.49 56.81|पर अपनी पहचान मत भूलिए।
57.62 58.46|मैं हूँ आशिक़ अली।
59.38 60.02|आप क्या सोचते हैं?
60.79 62.37|English ज़रूरत है, या ग़ुलामी?
63.1 63.82|Comment में बताइए।'''
segs=[]
for l in C.split('\n'):
    a,c=l.split('|');s,e=map(float,a.split());segs.append(dict(cap=c,start=s,end=e))
sc=[('desert1',0),('desert2',4.0),('paper',6.95),('nabi',9.2),('zaid',13.9),('letters',18.35),('moon',24.6),('h1',30.85),('interview',42.0),('doctor',44.2),('globe',45.75),('h2',48.8),('dawn',53.5),('h3',57.2),('poll',59.1)]
old=[q for g in segs for q in(g['start'],g['end'])]+[65.6];new=[q for a in NS for q in a]+[DUR]
for i in range(1,len(old)):old[i]=max(old[i],old[i-1]+1e-4)
M=lambda x:float(np.interp(x,old,new))
caps=[dict(cap=g['cap'],start=a,end=b) for g,(a,b) in zip(segs,NS)]
env=[];W=np.hanning(1200);pk=np.percentile(abs(v),99.5)
for f in range(int(DUR*30)+2):
    c=int((f+.5)*SR/30);x=np.pad(v[max(0,c-600):c+600],(0,1200))[:1200]/pk*.4
    r=np.sqrt((x**2).mean());s=abs(np.fft.rfft(x*W));q=np.fft.rfftfreq(1200,1/SR);cen=(s*q).sum()/(s.sum()+1e-9) if r>.01 else 1100
    env.append([min(1,max(0,(r-.012)/.17))**.75,float(np.clip((cen-1200)/900,-1,1))])
e=np.array(env);e[1:-1]=(e[:-2]*.2+e[1:-1]*.6+e[2:]*.2)
json.dump(dict(segs=segs,scenes=[dict(name=n,start=s) for n,s in sc],env=np.round(e,3).tolist(),dur=DUR,caps=caps,old=old,new=new),open('g/w2/d.json','w'),ensure_ascii=False)
# soft bed: drone + pad, wind, impacts
rng=np.random.default_rng(3);T=np.arange(N)/SR;hz=lambda n:440*2**((n-69)/12)
m=np.zeros(N+4*SR)
ch=[[45,57,60,64],[41,53,57,60],[43,55,59,62],[45,57,60,64]];L=6.4;i=0
while i*L<DUR:
    x=np.arange(int((L+2)*SR))/SR;g=np.minimum(1,x/2)*np.minimum(1,(L+2-x)/2);k=int(i*L*SR)
    p=sum(np.sin(2*np.pi*hz(n)*x+.6*np.sin(2*np.pi*.17*x+n))*(.5 if n<50 else .25) for n in ch[i%4])*g*.09
    m[k:k+len(p)]+=p[:len(m)-k];i+=1
def noise(n,w):
    y=np.convolve(rng.normal(size=n+w),np.ones(w)/w,'same')[:n];return y/y.std()
wind=noise(N,60)*.016*(.6+.4*np.sin(T*.8))*np.clip((M(9.2)-T)/1.5,0,1)+noise(N,60)*.012*np.clip((T-M(53.3))/.5,0,1)*np.clip((M(57.4)-T)/.6,0,1)
fx=np.zeros(N+4*SR)
def put(at,y,g):i=int(max(0,M(at))*SR);fx[i:i+len(y)]+=y*g
tt=lambda d:np.arange(int(d*SR))/SR
def boom():x=tt(1.6);return np.sin(2*np.pi*(38*x+9*(1-np.exp(-x*9))))*np.exp(-2.6*x)
def whoosh(d=.5):x=tt(d);return noise(len(x),7)*np.sin(np.pi*x/d)**2*.3
def ding(n=81):x=tt(1.4);return sum(np.sin(2*np.pi*hz(n+k)*x)*a for k,a in((0,1),(7,.4),(12,.25)))*np.exp(-3.5*x)
def paper():x=tt(.28);return np.diff(noise(len(x)+1,2))*np.exp(-13*x)*.4
def tick():x=tt(.04);return np.sin(2*np.pi*1500*x)*np.exp(-110*x)
def pop():x=tt(.09);return np.sin(2*np.pi*(380*x+2300*x*x))*np.exp(-28*x)
for a in(.02,9.35,14.2,36.55,53.6):put(a,boom(),.42)
for n,s in sc[1:]:put(s-.2,whoosh(),.10)
for a in(18.5,20.2,20.6,21.0,7.0):put(a,paper(),.16)
for k in range(14):put(25.0+k*.17,tick(),.06)
for a in(27.9+.9,41.0,55.5):put(a,ding(),.06)
for a in(22.3,23.2,32.9,33.7,34.5,60.8,61.7,63.1):put(a,pop(),.12)
rg=np.sqrt((v[abs(v)>.01]**2).mean());V=v*(.11/rg);sm=np.convolve(abs(V),np.ones(6000)/6000,'same');duck=1-.45*np.clip(sm/.05,0,1)
mix=V+(m[:N]*.75+wind)*duck*np.minimum(1,(DUR-T)/1.3)+fx[:N]*.9;sf.write('g/mix2.wav',np.tanh(mix*1.2)/1.2,SR)

sf.write('g/v2.wav',V,SR);print(DUR);print([(n,round(M(x),2)) for n,x in sc])
