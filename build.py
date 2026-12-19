"""Package the V6 game. Add --model to regenerate geometry on Windows."""
from pathlib import Path
import argparse
import subprocess
import sys

root = Path(__file__).resolve().parent
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--model', action='store_true', help='Regenerate GLB and collision data first')
args = parser.parse_args()
def run(folder, script):
    subprocess.run([sys.executable, '-X', 'utf8', script], cwd=root/'work'/folder, check=True)
if args.model:
    run('v6', 'mesh.py')
run('v6', 'pack.py')
run('puzzle', 'pack.py')
print(root/'outputs/V6-Puzzles/Midnight.html')
