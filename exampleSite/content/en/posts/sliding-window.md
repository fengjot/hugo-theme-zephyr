+++
title = "Sliding window: one pass with two pointers"
date = 2025-06-15
description = "Finding the longest substring without repeats takes two nested loops by brute force. With a window that stretches and shrinks, one pass is enough."
tags = ["algorithm", "two-pointers"]
categories = ["Tech"]
collection = "algorithms-visual"
+++

"How long is the longest substring with no repeating characters?" Brute-forcing every substring starts at O(n²). A sliding window squeezes it into a single pass: keep a stretch that is *currently valid*, and let it inch forward — stretching and shrinking like a measuring worm.

## The window intuition

Two pointers frame a window `[left, right)`: `right` keeps probing rightward, taking in each new character; the moment a repeat appears, `left` pulls in from the left until the window is valid again. Every character is touched at most once by `left` and once by `right`, so it's O(n).

> The window always maintains one invariant — no repeats. Every stretch and shrink exists to preserve it.

## One pass

```python
def longest_unique(s):
    seen = {}                 # char -> index of its most recent occurrence
    left = best = 0
    for right, ch in enumerate(s):
        if ch in seen and seen[ch] >= left:
            left = seen[ch] + 1   # pull in the left edge, skipping the repeat
        seen[ch] = right
        best = max(best, right - left + 1)
    return best
```

The crux is the `seen[ch] >= left` check: you only shrink when the repeated character is *still inside the window*; otherwise it was left behind long ago and can be ignored.

## Brute force vs. window

| Approach | Time | Space | Note |
|---|---|---|---|
| Enumerate + check dup | O(n³) | O(n) | three layers: start, end, dedup |
| Enumerate + set | O(n²) | O(n) | drops the dedup layer |
| Sliding window | O(n) | O(alphabet) | each char enters and leaves at most once |

## Wrap-up

A sliding window, in essence, replaces "re-enumerate every start" with "stretch and shrink the window." Work out first what invariant the window must hold, and when `left` should pull in versus when `right` should probe — the rest falls into place.
