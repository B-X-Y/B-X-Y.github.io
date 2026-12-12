---
title: "What a quick backup check can miss"
pubDatetime: 2026-12-12T16:00:00-05:00
description: "Two files have the same name and size. Change one byte and see what Unlost reports in each mode."
tags: [Rust, Photography]
thumbnail: ../../assets/images/memory-card.svg
---

You’ve just copied a memory card to a drive. Both folders contain 843 photos, and the byte counts match. What would have to go wrong for one of those copies to be different?

One byte would do it. To see why, shrink the whole shoot down to a single file called `test.txt`.

| Location     | Contents | Size    |
| ------------ | -------- | ------- |
| Memory card  | `abc`    | 3 bytes |
| Backup drive | `abd`    | 3 bytes |

I built [Unlost](https://unlost.dev/) to check photo backups before the card goes back into the camera. Its desktop app and command-line tool share the same Rust engine. Here’s what that engine can tell you about these two files.

## Two checks, two answers

A **quick check** compares relative paths and file sizes. It can spot a missing photo or a video that stopped copying halfway through. Both copies of `test.txt` pass those tests. The last byte could be anything.

A **full check** reads the contents on both sides. Unlost computes a hash for each file and compares the hashes. With the default BLAKE3 setting, `abc` and `abd` produce different hashes. The report flags `test.txt` as **corrupted**.

The interesting part is what that word means. Unlost takes the card as its reference. It can tell you the backup differs from the card. It can’t tell you whether the camera recorded a good image in the first place.

## Try it on three bytes

With Python 3 and the [Unlost CLI](https://unlost.dev/cli.html) on your path, you can run both checks in a temporary directory. The script creates its own files and leaves your photos alone.

```python
from pathlib import Path
from subprocess import run
from tempfile import TemporaryDirectory

with TemporaryDirectory() as tmp:
    card = Path(tmp) / "card"
    backup = Path(tmp) / "backup"
    card.mkdir()
    backup.mkdir()
    (card / "test.txt").write_bytes(b"abc")
    (backup / "test.txt").write_bytes(b"abd")

    check = ["unlost", "verify", card, backup]
    quick = run([*check, "--quick"])
    full = run(check)
    print("Quick:", quick.returncode, "Full:", full.returncode)
```

The last line reads `Quick: 0 Full: 1`. The quick check found a match by name and size. The full check found one problem. Try changing `abd` to `ab` and run the script again. Now even the quick check spots the shorter copy.

## Before reusing a card

A quick check is useful while the card is still handy and you want to catch an interrupted copy. Before formatting, run a full check against each backup and investigate any missing, unreadable or mismatched files.

Once the card is back in use, you can still check the copies against the original hashes if you saved a [fingerprint](https://github.com/B-X-Y/unlost#-fingerprint-format) beforehand. Keep that small file separate from the card. It can help you detect a change later, though you’ll still need a good copy to recover the photo.
