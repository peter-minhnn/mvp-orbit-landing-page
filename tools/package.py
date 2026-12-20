"""Create a static-site ZIP from the public files only."""
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

root = Path(__file__).resolve().parent.parent
output = root / "shots" / "mvp-orbit-site.zip"
files = [
    "index.html", "terms.html", "privacy.html", "favicon.svg",
    "share.jpg", "share-privacy.jpg", "share-terms.jpg", "robots.txt", "sitemap.xml",
    "assets/site.css", "assets/theme.css", "assets/site.js", "assets/icons/github.svg",
    "assets/client/orbit-demo-poster.jpg", "assets/client/orbit-demo-60s.mp4",
]
screens = ["workspace", "chat", "review", "context", "approval", "resume", "terminal", "privacy"]
files.extend(f"assets/screens/{name}{suffix}.png" for name in screens for suffix in ("", "-light"))

files.extend(f"assets/clips/{name}{suffix}.mp4" for name in screens + ["tests"] for suffix in ("", "-light"))

output.parent.mkdir(exist_ok=True)
with ZipFile(output.with_suffix(".tmp"), "w", ZIP_DEFLATED) as archive:
    for name in files:
        archive.write(root / name, name)
output.with_suffix(".tmp").replace(output)
print(output)
