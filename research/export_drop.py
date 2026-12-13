"""Replay the upstream Mossland drop MJCF and export a browser trace."""
import argparse
import hashlib
import json
from pathlib import Path

import mujoco

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("scene", type=Path)
parser.add_argument("output", type=Path)
args = parser.parse_args()
model = mujoco.MjModel.from_xml_path(str(args.scene))
state = mujoco.MjData(model)
cube = model.body("test-block").id
ground = model.geom("ground").id
block = model.geom("test-block").id
trace = []
first_contact = None
for step in range(round(2 / model.opt.timestep) + 1):
    mujoco.mj_forward(model, state)
    touching = any({c.geom1, c.geom2} == {ground, block} for c in state.contact)
    if touching and first_contact is None:
        first_contact = round(state.time, 6)
    if step % 10 == 0 or (touching and first_contact == round(state.time, 6)):
        trace.append([round(state.time, 6), round(float(state.xpos[cube, 2]), 6)])
    mujoco.mj_step(model, state)
assert first_contact is not None and abs(trace[-1][1] - .1) < .002
with args.output.open("x") as output:
    json.dump(dict(runtime=mujoco.__version__, contact=first_contact, samples=trace,
                   source_sha256=hashlib.sha256(args.scene.read_bytes()).hexdigest()), output)
