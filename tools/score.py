"""Original instrumental soundtrack for the 60-second Orbit film. Requires NumPy."""
from pathlib import Path
import wave
import numpy as np

RATE = 48000
LENGTH = 60
BEAT = .6
mix = np.zeros((LENGTH * RATE, 2))
rng = np.random.default_rng(62)
tau = 2 * np.pi


def clock(seconds):
    return np.arange(round(seconds * RATE)) / RATE


def add(at, samples, level, pan=0):
    start = round(at * RATE)
    if start >= len(mix):
        return
    part = mix[start:start + len(samples)]
    part += level * samples[:len(part), None] * np.sqrt([1 - pan, 1 + pan])


def note(at, key, level, length, pan=0, voice="keys"):
    t = clock(length)
    w = tau * 440 * 2 ** ((key - 69) / 12) * t
    if voice == "pad":
        env = np.minimum(1, t / .38) * np.minimum(1, (length - t) / .86)
        signal = .45*np.sin(w) + .32*np.sin(w*1.003) + .23*np.sin(w*.997) + .1*np.sin(2*w)
    elif voice == "bass":
        env = (1-np.exp(-t*45))*np.exp(-t*1.2)*np.minimum(1, (length-t)/.15)
        signal = np.tanh(1.4*np.sin(w)+.26*np.sin(w*2)+.08*np.sin(w*3))
    else:
        env = (1-np.exp(-t*185))*np.exp(-t*4.2/length)*np.minimum(1,(length-t)/.07)
        signal = np.sin(w+.65*np.exp(-t*8)*np.sin(2*w))+.22*np.sin(2.002*w)+.09*np.sin(3*w)
        for i in (1,2,3):
            add(at+i*.45, env*signal, level*(.26**i), (-1)**i*.56)
    add(at, signal*env, level, pan)


def drums(start, amount):
    t = clock(.38)
    thump = np.sin(tau*(53*t+1.25*(1-np.exp(-60*t))))*np.exp(-12*t)*(1-np.exp(-t*400))
    for beat, vel in [(0,1), (1.5,.44), (2,.77), (3.75,.25)]:
        add(start+beat*BEAT, thump, .13*amount*vel)
    for i in range(8):
        t = clock(.16)
        noise = np.diff(rng.normal(size=len(t)+1))
        if i in (2,6):
            rim = .55*np.sin(tau*t*370) + .16*np.sin(tau*t*680) + noise*.24
            add(start+i*BEAT/2, rim*np.exp(-32*t), .051*amount,.12)
        add(start+i*BEAT/2+.014, noise*np.exp(-48*t), (.008 if i%2 else .002)*amount, .32*(-1)**i)


# Four-bar phrases. Thin the arrangement for permissions and the benchmark.
chords = [
    (38,[54,57,61,64]), (33,[52,57,59,61]),
    (35,[54,57,61,62]), (31,[50,54,57,59]),
    (40,[55,59,62,66]), (33,[52,57,59,64])
]
sequence = [0,1,2,3, 0,1,2,3, 4,3,5,1, 2,3,0,1, 4,3,0,1, 2,3,4,5,0]
for bar,index in enumerate(sequence):
    at = bar*BEAT*4
    root, chord = chords[index]
    for j,key in enumerate(chord):
        note(at+.022*j,key,.033,3.06,(j-1.5)*.45,"pad")
        note(at+.039*j,key,.032,1.92,(j-1.5)*.24)
    note(at,root,.105,2.16,0,"bass")
    if bar in range(2,23):
        drums(at, .38 if bar in (10,11,18,19,20) else .78)
    if bar in range(3,18):
        note(at+1.48,root+12,.039,.54,0,"bass")
    if bar%4 in (0,2) and bar not in (10,18,24):
        for j,(offset,tone) in enumerate([(0,1),(.75,3),(1.5,2),(2.75,0),(3.5,1)]):
            note(at+offset*BEAT,chord[tone]+12,.032*(1-j*.065),1.4,.25*(-1)**j)
    elif bar in (5,9,13,17,21):
        note(at+.9,chord[2]+12,.029,1.6,-.24)
        note(at+1.5,chord[1]+12,.031,1.6,.24)

# Delicate stereo transitions, interface taps, and a resolved logo chord.
for at in [3.38,6,15.4,25.4,32.2,38,44,51.7,56.5]:
    t = clock(.72)
    swell = np.convolve(rng.normal(size=len(t)),np.ones(42)/42,mode="same")
    add(at-.51,swell*np.sin(np.pi*t/.72)**3,.105,-.24)
for at in [10.67,15.42,17.67,18.75,21.46,28.17,32.17]:
    t = clock(.07)
    add(at,np.sin(tau*t*1050)*np.exp(-t*105),.033,.1)
for at,key in [(1.6,69),(3.48,76),(44.96,69),(45.9,74),(56.65,69),(57.08,73),(57.6,74),(57.66,81)]:
    note(at,key,.046,2,.14)
for delay,amount in [(.069,.12),(.104,.08),(.161,.065),(.286,.04)]:
    n = round(delay*RATE)
    mix[n:] += amount*mix[:-n,::-1]
mix *= np.clip(clock(LENGTH)*8,0,1)[:,None]
mix *= np.clip((LENGTH-clock(LENGTH))/1.8,0,1)[:,None]
mix *= .66/np.max(np.abs(mix))
with wave.open(str(Path("shots/orbit/score.wav")),"wb") as out:
    out.setparams((2,2,RATE,0,"NONE","NONE"))
    out.writeframes(np.round(32767*mix).astype("<i2").tobytes())
