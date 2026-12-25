#!/usr/bin/env python3
"""
Flood-fill white background remover with soft anti-aliased edge feathering.
Preserves all internal white pixels (skin, sneaker soles, eyes, specular highlights).
"""
import sys
from collections import deque
from pathlib import Path
from PIL import Image


def is_bg_pixel(r: int, g: int, b: int, tol: int = 235, max_diff: int = 22) -> bool:
    return r >= tol and g >= tol and b >= tol and (max(r, g, b) - min(r, g, b)) <= max_diff


def remove_white_bg(src_path: Path, dst_path: Path, tol: int = 232, feather: int = 26, max_width: int = 1200, pad: int = 24):
    img = Image.open(src_path).convert("RGBA")
    w, h = img.size
    pixels = img.load()

    # 1. BFS flood fill from all border pixels to find connected exterior background
    visited = bytearray(w * h)
    bg_mask = bytearray(w * h)
    q = deque()

    def push_if_bg(x: int, y: int):
        idx = y * w + x
        if visited[idx]:
            return
        r, g, b, _ = pixels[x, y]
        if is_bg_pixel(r, g, b, tol=tol):
            visited[idx] = 1
            bg_mask[idx] = 1
            q.append((x, y))

    for x in range(w):
        push_if_bg(x, 0)
        push_if_bg(x, h - 1)
    for y in range(h):
        push_if_bg(0, y)
        push_if_bg(w - 1, y)

    while q:
        x, y = q.popleft()
        if x > 0:
            push_if_bg(x - 1, y)
        if x + 1 < w:
            push_if_bg(x + 1, y)
        if y > 0:
            push_if_bg(x, y - 1)
        if y + 1 < h:
            push_if_bg(x, y + 1)

    # 2. Apply full transparency to exterior bg and subtle anti-aliased edge feathering
    # to immediate neighbors that are bright white-ish
    for y in range(h):
        for x in range(w):
            idx = y * w + x
            if bg_mask[idx]:
                r, g, b, _ = pixels[x, y]
                pixels[x, y] = (r, g, b, 0)
                continue

            # Check 4-neighbors for exterior background proximity
            touches_bg = (
                (x > 0 and bg_mask[idx - 1])
                or (x + 1 < w and bg_mask[idx + 1])
                or (y > 0 and bg_mask[idx - w])
                or (y + 1 < h and bg_mask[idx + w])
            )
            if touches_bg:
                r, g, b, a = pixels[x, y]
                lum = (r + g + b) / 3.0
                chroma = max(r, g, b) - min(r, g, b)
                if lum >= (tol - feather) and chroma <= 28:
                    # Smoothly reduce alpha and un-multiply white halo slightly
                    ratio = max(0.0, min(1.0, (tol - lum) / float(feather)))
                    new_a = int(255 * ratio)
                    if new_a < 255:
                        # Remove bright white fringe on edge pixel
                        dark = 0.25 if new_a < 140 else 0.7
                        pixels[x, y] = (
                            int(r * dark),
                            int(g * dark),
                            int(b * dark),
                            new_a,
                        )

    # Also run a second subtle pass for 1px near-white halo adjacent to alpha==0
    alpha_zero = bytearray(w * h)
    for y in range(h):
        for x in range(w):
            if pixels[x, y][3] <= 30:
                alpha_zero[y * w + x] = 1

    for y in range(1, h - 1):
        for x in range(1, w - 1):
            idx = y * w + x
            if alpha_zero[idx]:
                continue
            if alpha_zero[idx - 1] or alpha_zero[idx + 1] or alpha_zero[idx - w] or alpha_zero[idx + w]:
                r, g, b, a = pixels[x, y]
                lum = (r + g + b) / 3.0
                chroma = max(r, g, b) - min(r, g, b)
                if lum > 225 and chroma < 18:
                    pixels[x, y] = (r, g, b, int(a * 0.22))

    # 3. Tight auto-crop with clean padding
    bbox = img.getbbox()
    if bbox:
        left = max(0, bbox[0] - pad)
        top = max(0, bbox[1] - pad)
        right = min(w, bbox[2] + pad)
        bottom = min(h, bbox[3] + pad)
        img = img.crop((left, top, right, bottom))

    # 4. Resize down cleanly if huge
    if img.width > max_width:
        ratio = max_width / float(img.width)
        img = img.resize((max_width, int(img.height * ratio)), Image.Resampling.LANCZOS)

    dst_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(dst_path, "PNG", optimize=True)
    print(f"Saved transparent PNG: {dst_path} ({img.width}x{img.height})")


if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: remove_bg.py <src> <dst> [tol] [max_width]")
        sys.exit(1)
    src = Path(sys.argv[1])
    dst = Path(sys.argv[2])
    tol = int(sys.argv[3]) if len(sys.argv) > 3 else 232
    max_w = int(sys.argv[4]) if len(sys.argv) > 4 else 1100
    remove_white_bg(src, dst, tol=tol, max_width=max_w)
