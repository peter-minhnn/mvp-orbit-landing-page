"""Create a static-site ZIP from the public files only."""
from pathlib import Path
from subprocess import run
from zipfile import ZIP_DEFLATED, ZipFile

root = Path(__file__).resolve().parent.parent
output = root / "shots" / "mvp-orbit-site.zip"
files = [
    "index.html", "terms.html", "privacy.html", "favicon.svg",
    "share.jpg", "share-privacy.jpg", "share-terms.jpg", "robots.txt", "sitemap.xml",
    "assets/site.css", "assets/theme.css", "assets/site.js", "assets/icons/github.svg",
    "assets/icons/icons-credits.json", "assets/icons/phosphor/LICENSE.txt",
    "assets/scroll.js", "assets/vendor/gsap.min.js", "assets/vendor/ScrollTrigger.min.js",
    "assets/vendor/motion-mini.min.js", "assets/vendor/motion-LICENSE.txt",
    "assets/fonts/OFL.txt", "assets/fonts/plus-jakarta-sans-latin.woff2",
    "assets/client/orbit-demo-poster.jpg", "assets/client/orbit-demo-poster-light.jpg",
    "assets/client/orbit-demo-60s.mp4", "assets/client/orbit-demo-en.vtt",
]
files.extend(f"assets/icons/{name}.svg" for name in ("codex", "claude", "gemini", "grok"))
screens = ["split", "workspace", "chat", "review", "context", "approval", "resume"]
stills = ["editor", "git", "http", "browser", "secrets", "database", "sql-approval", "security", "resources", "terminal", "privacy"]
files.extend(f"assets/screens/{name}{suffix}.png" for name in screens + stills for suffix in ("", "-light"))

files.extend(f"assets/clips/{name}{suffix}.mp4" for name in screens + ["tests"] for suffix in ("", "-light"))

# Old version stamps would let browsers show cached screenshots or styles.
run(["node", str(root / "tools" / "version.cjs"), "--check"], check=True)

output.parent.mkdir(exist_ok=True)
with ZipFile(output.with_suffix(".tmp"), "w", ZIP_DEFLATED) as archive:
    for name in files:
        archive.write(root / name, name)
output.with_suffix(".tmp").replace(output)
print(output)
