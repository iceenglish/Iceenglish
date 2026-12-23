import sys,json,numpy as np,soundfile as sf
sys.path.insert(0,'s')
from segs import S
from kokoro_onnx import Kokoro
SR=24000;k=Kokoro('m/kokoro-v1.0.onnx','m/voices-v1.0.bin')
def trim(a):
    i=np.where(abs(a)>.012)[0];return a[max(0,i[0]-700):i[-1]+1600]
t=.35;segs=[];scenes=[];cl=[]
for i,(sc,cap,parts,role,pa) in enumerate(S):
    o=[]
    for x,l in parts:
        a,_=k.create(x,voice='bm_george' if role=='boss' else 'hm_omega',lang='en-gb' if role=='boss' else l,speed=1.0 if l!='hi' else 1.08);o+=[trim(a),np.zeros(3000)]
    a=np.concatenate(o[:-1]);a=a*(.11/np.sqrt((a[abs(a)>.01]**2).mean()));f=300;a[:f]*=np.linspace(0,1,f);a[-f:]*=np.linspace(1,0,f)
    if not scenes or scenes[-1]['name']!=sc:scenes.append(dict(name=sc,start=max(0,t-.12) if scenes else 0))
    segs.append(dict(cap=cap,start=round(t,3),end=round(t+len(a)/SR,3)));cl.append((t,a));t+=len(a)/SR+pa
dur=t;N=int(dur*SR);v=np.zeros(N+SR)
for s,a in cl:v[int(s*SR):int(s*SR)+len(a)]+=a
v=v[:N];env=[];h=SR//30;W=np.hanning(1200)
for f in range(int(dur*30)+1):
    c=int((f+.5)*h);x=v[max(0,c-600):c+600]
    if len(x)<1200:x=np.pad(x,(0,1200-len(x)))
    r=np.sqrt((x**2).mean());sp=abs(np.fft.rfft(x*W));fr=np.fft.rfftfreq(1200,1/SR);cen=(sp*fr).sum()/(sp.sum()+1e-9) if r>.01 else 1100
    env.append([min(1,max(0,(r-.012)/.17))**.75,float(np.clip((cen-1200)/900,-1,1))])
e=np.array(env);e[1:-1,0]=e[:-2,0]*.15+e[1:-1,0]*.7+e[2:,0]*.15;e[1:-1,1]=(e[:-2,1]+e[1:-1,1]+e[2:,1])/3
json.dump(dict(segs=segs,scenes=scenes,env=np.round(e,3).tolist(),dur=dur),open('r/d.json','w'),ensure_ascii=False)
# original synth bed + effects
rng=np.random.default_rng(1);m=np.zeros(N+3*SR);tt=lambda d:np.arange(int(d*SR))/SR
def put(b,at,x,g=1):
    i=int(at*SR)
    if 0<=i<N:b[i:i+len(x)]+=x[:len(b)-i]*g
hz=lambda n:440*2**((n-69)/12)
def pl(n,d=.5):x=tt(d);return (np.sin(2*np.pi*hz(n)*x)+.35*np.sin(4*np.pi*hz(n)*x))*np.exp(-6*x)*np.minimum(1,x*300)
def kick():x=tt(.22);return np.sin(2*np.pi*(48*x+22*(1-np.exp(-x*28))/7))*np.exp(-13*x)
def hat():x=tt(.05);return np.diff(rng.normal(size=len(x)+1))*np.exp(-90*x)
bt=60/104;t0=next(s['start'] for s in scenes if s['name']=='intro');ch=[[57,60,64],[53,57,60],[60,64,67],[55,59,62]]
b=0
while b*bt<dur:
    at=b*bt;bar=ch[int(b//4)%4]
    if b%4==0:
        x=tt(bt*4);put(m,at,sum(np.sin(2*np.pi*hz(n)*x) for n in bar)*np.minimum(1,x*3)*np.minimum(1,(bt*4-x)*3),.05);put(m,at,pl(bar[0]-24,1.4),.22)
    if at>=t0:
        if b%1==0 and int(b)%2==0:put(m,at,kick(),.45)
        put(m,at,hat(),.05);put(m,at,pl(bar[int(b*2)%3]+12),.12)
    b+=.5
m=m[:N];fx=np.zeros(N+3*SR)
def whoosh():x=tt(.35);n=np.convolve(rng.normal(size=len(x)),np.ones(9)/9,'same');return n*np.sin(np.pi*x/.35)**2
def popx():x=tt(.09);return np.sin(2*np.pi*(420*x+2600*x*x))*np.exp(-28*x)
def ding(n=88):x=tt(.9);return (np.sin(2*np.pi*hz(n)*x)+.5*np.sin(2*np.pi*hz(n+7)*x))*np.exp(-5*x)
def buzz():x=tt(.3);return np.sign(np.sin(2*np.pi*130*x))*np.exp(-5*x)*.5
q=lambda i:segs[i]['start']
for s in scenes[1:]:put(fx,s['start']-.12,whoosh(),.16)
for i in range(3):put(fx,q(1)+.3+i*.2,popx(),.12);put(fx,q(5)+.15+i*.22,popx(),.12)
for i in range(4):put(fx,q(9)+.32+i*.36,popx(),.14);put(fx,q(10+i),popx(),.16)
for i in range(7):put(fx,q(18)+.9+i*.09,popx(),.08)
for a in(q(6)+.75,q(7),q(24)):put(fx,a,popx(),.15)
put(fx,q(16)+1.25,buzz(),.09)
for a in(q(17)+1,q(19)+.05,q(21)+.3,q(22)+.25,q(14)+.9):put(fx,a,ding(),.07)
sm=np.convolve(abs(v),np.ones(4800)/4800,'same');duck=1-.55*np.clip(sm/.05,0,1)
fade=np.minimum(1,(dur-np.arange(N)/SR)/1.2)
mix=v*1.0+m*.30*duck*fade+fx[:N]*.8;mix=np.tanh(mix*1.3)/1.3
sf.write('r/mix.wav',mix,SR);print(dur);[print(i,s) for i,s in enumerate(segs)]
