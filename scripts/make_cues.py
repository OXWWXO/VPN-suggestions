"""Bake small speech curves from the *published* audio, including its pauses."""
from pathlib import Path
import json
import subprocess
import numpy as np
path = Path(__file__).resolve().parents[1] / 'tools' / 'voices'
alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'

def curve(file):
    audio=subprocess.check_output(['ffmpeg','-v','error','-i',str(file),'-ar','24000','-f','f32le','-'])
    y=np.frombuffer(audio,dtype='<f4')
    # 50 ms Hann windows, 25 samples per second. Start at the media origin.
    frames=np.lib.stride_tricks.sliding_window_view(np.pad(y,(600,1560)),1200)[::960]
    power=abs(np.fft.rfft(frames*np.hanning(1200)))**2
    low=power[:,5:25].sum(axis=1)
    mid=power[:,25:60].sum(axis=1)
    high=power[:,60:142].sum(axis=1)
    energy=low+.94*mid+.42*high
    db=10*np.log10((energy+1e-9)/np.percentile(energy,91))
    aperture=np.clip((db+28)/30,0,1)**1.28
    aperture*=.75+.34*np.sqrt(mid/(low+mid+1e-9))
    rounded=np.clip((.39-high/(energy+1e-9))*2.6,0,1)
    def smooth(v):return np.convolve(v,[.18,.64,.18],mode='same')
    amp=np.rint(smooth(aperture)*15).astype(int).clip(0,15)
    shape=np.rint(smooth(rounded)*3).astype(int).clip(0,3)
    track=''.join(alphabet[a+16*r] if a else 'A' for a,r in zip(amp,shape))
    assert 25<len(track)<175 and max(amp)>8
    return track
data={p.stem:curve(p) for p in sorted(path.glob('*.mp3'))}
if not data:
    raise ValueError('No voice clips found')
(path/'cues.js').write_text('// Speech energy (low 4 bits) and rounding (high 2 bits), 25 Hz.\nconst speechCues = '+json.dumps(data,indent=2)+';\n',encoding='utf8')
