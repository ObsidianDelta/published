# The render farm calls this on each machine: render.py seg <film>.<wide|tall> <from frame> <to frame> <out.mp4>
import subprocess, sys
_, mode, scene, a, b, out = sys.argv
film, shape = scene.rsplit('.', 1)
p = subprocess.run(['node', 'shoot.cjs', 'seg', film, shape, a, b, out, '30'], capture_output=True, text=True)
sys.stderr.write(p.stdout[-800:] + p.stderr[-800:])
sys.exit(p.returncode)
