"""
Merge Mixamo FBX files into one animated GLB for the portfolio.

Folder layout (file names matter, they become the clip names in characterConfig.js):

    mixamo/
      Idle.fbx       <- downloaded "With Skin": this one provides the character mesh
      Walking.fbx    <- the rest "Without Skin", and "In Place" ticked for Walking / Running
      Running.fbx
      Jump.fbx
      Wave.fbx
      Yes.fbx
      Dance.fbx
      ThumbsUp.fbx

Run (macOS):
    /Applications/Blender.app/Contents/MacOS/Blender -b -P scripts/merge-mixamo.py -- mixamo public/models/character.glb
"""
import sys
from pathlib import Path

import bpy

BASE = "Idle"


def args():
    argv = sys.argv
    argv = argv[argv.index("--") + 1:] if "--" in argv else []
    if len(argv) != 2:
        sys.exit("usage: blender -b -P merge-mixamo.py -- <folder with .fbx> <output.glb>")
    return Path(argv[0]).expanduser(), Path(argv[1]).expanduser()


def import_fbx(path):
    before = set(bpy.data.objects)
    bpy.ops.import_scene.fbx(filepath=str(path))
    return [o for o in bpy.data.objects if o not in before]


def armature_of(objs):
    return next((o for o in objs if o.type == "ARMATURE"), None)


def main():
    folder, out = args()
    files = {p.stem: p for p in sorted(folder.glob("*.fbx"))}
    if BASE not in files:
        sys.exit(f"{BASE}.fbx (downloaded WITH skin) is required in {folder}")

    bpy.ops.wm.read_factory_settings(use_empty=True)

    # 1. The character: mesh + armature + its own clip, named after the file.
    base_objs = import_fbx(files[BASE])
    arm = armature_of(base_objs)
    if arm is None or arm.animation_data is None or arm.animation_data.action is None:
        sys.exit("Idle.fbx has no armature animation. Download it from Mixamo 'With Skin'.")
    arm.animation_data.action.name = BASE
    arm.animation_data.action.use_fake_user = True
    print(f"[ok] {BASE}")

    # 2. Every other file: take its action, give it to the character, throw the rest away.
    for name, path in files.items():
        if name == BASE:
            continue
        objs = import_fbx(path)
        other = armature_of(objs)
        action = other.animation_data.action if other and other.animation_data else None
        if action is None:
            print(f"[skip] {name}: no animation found")
        else:
            action.name = name
            action.use_fake_user = True
            print(f"[ok] {name}")
        for o in objs:
            bpy.data.objects.remove(o, do_unlink=True)

    # 3. Give every clip (Idle included) its own NLA track on the character, then export
    #    the tracks. Blender 4.4+ uses slotted actions, so the slot is set on both the
    #    active action and the strip, otherwise the strip animates nothing.
    names = []
    for action in sorted(bpy.data.actions, key=lambda a: (a.name != BASE, a.name)):
        slot = action.slots[0] if len(getattr(action, "slots", [])) else None
        arm.animation_data.action = action
        if slot is not None:
            arm.animation_data.action_slot = slot
        track = arm.animation_data.nla_tracks.new()
        track.name = action.name
        strip = track.strips.new(action.name, int(action.frame_range[0]), action)
        strip.name = action.name
        if slot is not None and hasattr(strip, "action_slot"):
            strip.action_slot = slot
        names.append(action.name)
    arm.animation_data.action = None

    bpy.ops.export_scene.gltf(
        filepath=str(out),
        export_format="GLB",
        export_animations=True,
        export_animation_mode="NLA_TRACKS",
        export_apply=False,
        export_yup=True,
    )
    print(f"[done] wrote {out} ({out.stat().st_size / 1e6:.1f} MB) with clips: " + ", ".join(names))


main()
