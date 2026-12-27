"""Build the unpacked extension archive with an explicit file list."""
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile
import json
import re

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "extension"
NAME = "Legends-Idle-Banner-Designer"
FILES = ["manifest.json", "start.html", "popup.js", "panel.js",
         "banner16.png", "banner32.png", "banner48.png", "banner128.png"]
meta = json.loads((SOURCE / "manifest.json").read_text(encoding="utf8"))
if not re.fullmatch(r"[0-9]+(?:\.[0-9]+){2}", meta["version"]):
    raise ValueError("Invalid version")
if set(meta["permissions"]) != {"activeTab", "storage", "scripting"} or meta.get("host_permissions"):
    raise ValueError("Review changes to browser permissions before publishing")
for name in FILES:
    src = SOURCE / name
    if not src.is_file() or src.is_symlink():
        raise ValueError(name)
archive = ROOT / (NAME + ".zip")
with ZipFile(archive, "w", ZIP_DEFLATED) as package:
    for name in FILES:
        package.write(SOURCE / name, name)
    package.write(ROOT / "LICENSE", "LICENSE")
with ZipFile(archive) as package:
    if package.testzip() or package.namelist() != FILES + ["LICENSE"]:
        raise ValueError("Archive verification failed")
print(archive.name, meta["version"])
