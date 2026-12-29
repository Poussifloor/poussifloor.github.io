#!/usr/bin/env python3
"""Compile JMdict-B NG XML into a compact, hiragana-indexed JSON dictionary.

Requires lxml: python -m pip install -r requirements.txt
The original XML and DTD must be in data/source/ (download_jmdict.py).
"""
from __future__ import annotations

import argparse
import gzip
import json
import re
import sys
import tempfile
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path

try:
    from lxml import etree
except ImportError:
    print("Dépendance manquante : exécutez python -m pip install -r requirements.txt", file=sys.stderr)
    raise SystemExit(2)

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_SOURCE = ROOT / "data/source/JMdict_b_NG.gz"
DEFAULT_OUTPUT = ROOT / "data/dictionary.json"
HIRAGANA_MIN = 0x3041
HIRAGANA_MAX = 0x3096
HIRAGANA_MARKS = {"ゝ", "ゞ"}


def text_of(parent, tag):
    node = parent.find(tag)
    return (node.text or "").strip() if node is not None else ""


def katakana_to_hiragana(value: str) -> str:
    """Convert standard katakana code points to their hiragana counterparts."""
    result = []
    for char in value:
        code = ord(char)
        if 0x30A1 <= code <= 0x30F6:
            result.append(chr(code - 0x60))
        elif char == "ヷ":
            result.append("わ゙")
        elif char == "ヸ":
            result.append("ゐ゙")
        elif char == "ヹ":
            result.append("ゑ゙")
        elif char == "ヺ":
            result.append("を゙")
        else:
            result.append(char)
    return "".join(result)


def is_hiragana_reading(value: str) -> bool:
    if not value:
        return False
    for char in value:
        code = ord(char)
        if HIRAGANA_MIN <= code <= HIRAGANA_MAX or char in HIRAGANA_MARKS:
            continue
        return False
    return True


def allowed_sense_for_reading(sense, reading: str) -> bool:
    restrictions = [node.text for node in sense.findall("stagr") if node.text]
    return not restrictions or reading in restrictions


def allowed_kanji_for_sense(sense, kanji_forms: list[str], reading_node) -> list[str]:
    if reading_node.find("re_nokanji") is not None:
        return []
    reading_restrictions = [n.text for n in reading_node.findall("re_restr") if n.text]
    if reading_restrictions:
        candidates = [k for k in kanji_forms if k in reading_restrictions]
    else:
        candidates = list(kanji_forms)
    sense_restrictions = [n.text for n in sense.findall("stagk") if n.text]
    if sense_restrictions:
        candidates = [k for k in candidates if k in sense_restrictions]
    return candidates


def source_creation_date(xml_path: Path) -> str | None:
    opener = gzip.open if xml_path.suffix == ".gz" else open
    with opener(xml_path, "rb") as stream:
        head = stream.read(12000)
    match = re.search(rb"JMdict(?:\s+NG)?\s+created:\s*(\d{4}-\d{2}-\d{2})", head, re.I)
    return match.group(1).decode("ascii") if match else None


def parse_entry(entry, index: dict, stats: dict) -> None:
    kanji_forms = [text_of(node, "keb") for node in entry.findall("k_ele")]
    kanji_forms = [form for form in kanji_forms if form]
    senses = entry.findall("sense")
    readings = entry.findall("r_ele")
    entry_had_reading = False

    for reading_node in readings:
        original = text_of(reading_node, "reb")
        reading = katakana_to_hiragana(original)
        if not is_hiragana_reading(reading):
            stats["excluded_non_hiragana_readings"] += 1
            continue

        valid_senses = [s for s in senses if allowed_sense_for_reading(s, original)]
        if not valid_senses:
            continue

        kanji_for_reading = set()
        pos_for_reading = set()
        for sense in valid_senses:
            kanji_for_reading.update(allowed_kanji_for_sense(sense, kanji_forms, reading_node))
            pos_for_reading.update((n.text or "").strip() for n in sense.findall("pos") if n.text)

        record = index[reading]
        record["kanji"].update(kanji_for_reading)
        record["pos"].update(pos_for_reading)
        entry_had_reading = True

    if entry_had_reading:
        stats["source_entries_with_playable_readings"] += 1


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=Path, default=DEFAULT_SOURCE)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    args = parser.parse_args()

    source = args.input.resolve()
    dtd = source.parent / "JMdict.dtd"
    if not source.exists():
        print(f"Fichier source introuvable : {source}\nLancez d'abord python tools/download_jmdict.py", file=sys.stderr)
        return 1
    if not dtd.exists():
        print(f"DTD introuvable : {dtd}\nRelancez python tools/download_jmdict.py", file=sys.stderr)
        return 1

    args.output.parent.mkdir(parents=True, exist_ok=True)
    created = source_creation_date(source)
    index = defaultdict(lambda: {"kanji": set(), "pos": set()})
    stats = defaultdict(int)

    temporary_xml = None
    try:
        if source.suffix == ".gz":
            with tempfile.NamedTemporaryFile(prefix="jmdict-", suffix=".xml", delete=False) as tmp:
                temporary_xml = Path(tmp.name)
                with gzip.open(source, "rb") as compressed:
                    while chunk := compressed.read(1024 * 1024):
                        tmp.write(chunk)
            xml_path = temporary_xml
        else:
            xml_path = source

        context = etree.iterparse(
            str(xml_path), events=("end",), tag="entry",
            load_dtd=True, resolve_entities=True, no_network=True,
            huge_tree=True, recover=False,
        )
        for _, entry in context:
            stats["source_entries"] += 1
            parse_entry(entry, index, stats)
            entry.clear()
            while entry.getprevious() is not None:
                del entry.getparent()[0]

    except (OSError, etree.XMLSyntaxError) as exc:
        print(f"Erreur pendant la lecture XML : {exc}", file=sys.stderr)
        return 1
    finally:
        if temporary_xml:
            temporary_xml.unlink(missing_ok=True)

    records = []
    for reading in sorted(index):
        data = index[reading]
        records.append({
            "reading": reading,
            "forms": [reading],
            "kanji": sorted(data["kanji"]),
            "pos": sorted(data["pos"]),
        })

    payload = {
        "schemaVersion": 1,
        "source": "JMdict-B NG",
        "sourceCreated": created,
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "stats": {
            **dict(stats),
            "unique_readings": len(records),
            "readings_with_kanji": sum(bool(item["kanji"]) for item in records),
        },
        "entries": records,
    }

    temporary_output = args.output.with_suffix(args.output.suffix + ".tmp")
    with temporary_output.open("w", encoding="utf-8") as stream:
        json.dump(payload, stream, ensure_ascii=False, separators=(",", ":"))
    temporary_output.replace(args.output)

    print(f"Dictionnaire compilé : {args.output}")
    print(f"Entrées JMdict parcourues : {stats['source_entries']:,}")
    print(f"Entrées avec lecture jouable : {stats['source_entries_with_playable_readings']:,}")
    print(f"Lectures hiragana uniques : {len(records):,}")
    print(f"Lectures exclues (non hiragana) : {stats['excluded_non_hiragana_readings']:,}")
    print(f"Taille JSON : {args.output.stat().st_size / 1024 / 1024:.2f} Mio")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
