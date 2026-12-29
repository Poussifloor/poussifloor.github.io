#!/usr/bin/env python3
"""Download the official JMdict-B New Generation source and its DTD."""
from pathlib import Path
from urllib.request import Request, urlopen
import sys

ROOT = Path(__file__).resolve().parents[1]
SOURCE_DIR = ROOT / "data" / "source"
FILES = {
    "JMdict_b_NG.gz": "https://www.edrdg.org/pub/Nihongo/JMdict_b_NG.gz",
    "JMdict.dtd": "https://www.edrdg.org/pub/Nihongo/JMdict.dtd",
}


def download(name: str, url: str) -> None:
    destination = SOURCE_DIR / name
    temporary = destination.with_suffix(destination.suffix + ".part")
    print(f"Téléchargement : {name}")
    request = Request(url, headers={"User-Agent": "KanaBoggleDictionaryBuilder/1.0"})
    try:
        with urlopen(request, timeout=60) as response, temporary.open("wb") as output:
            total = response.headers.get("Content-Length")
            copied = 0
            while chunk := response.read(1024 * 1024):
                output.write(chunk)
                copied += len(chunk)
                if total:
                    print(f"\r  {copied / int(total):6.1%}", end="", flush=True)
        temporary.replace(destination)
        print(f"\n  Enregistré : {destination}")
    except Exception:
        temporary.unlink(missing_ok=True)
        raise


def main() -> int:
    SOURCE_DIR.mkdir(parents=True, exist_ok=True)
    try:
        for name, url in FILES.items():
            download(name, url)
    except Exception as exc:
        print(f"Échec du téléchargement : {exc}", file=sys.stderr)
        return 1
    print("\nSources téléchargées. Lance maintenant : python tools/build_dictionary.py")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
