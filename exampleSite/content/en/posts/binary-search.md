+++
title = "Binary search boundaries: from intuition to loop invariant"
date = 2024-07-09
description = "The hard part of binary search isn't halving — it's the boundaries. Pin down left/right and < / <= once, via a loop invariant."
tags = ["algorithm", "binary-search"]
categories = ["Tech"]
collection = "algorithms-visual"
+++

Binary search fits in one sentence: in a sorted array, throw away half each time. Yet when people actually write it, nine out of ten trip on the boundaries — should `right` be `n` or `n-1`? Is the loop `<` or `<=`?

Rather than memorize a template, establish a **loop invariant** first and let the boundaries fall out of it.

## Fix the search interval first

Pick half-open `[left, right)`: `left` points at the first candidate, `right` points *one past* the last. Once the interval is fixed, everything else follows:

```python
def lower_bound(a, target):
    left, right = 0, len(a)          # [left, right) covers the whole array
    while left < right:              # continue while non-empty; ends at left == right
        mid = (left + right) // 2
        if a[mid] < target:
            left = mid + 1           # mid is excluded; right bound is open
        else:
            right = mid              # mid may be the answer; keep it inside
    return left                      # index of the first element >= target
```

## Why the boundaries look like this

The invariant is "the answer always stays within `[left, right)`." Every step must preserve it:

- `a[mid] < target`: `mid` and everything left of it are too small, so the answer is to the right — `left = mid + 1`.
- `a[mid] >= target`: `mid` might be the answer, so don't drop it — `right = mid` (the open bound keeps `mid` in range).
- On exit `left == right`; the interval has collapsed to a single point, and that's the answer.

> Fix the interval's open/closed ends first, and you never have to guess between `<` and `<=`, or `mid` and `mid±1`.

## Three conventions side by side

| Interval | Initial right | Loop condition | Shrink |
|---|---|---|---|
| Half-open `[l, r)` | `n` | `l < r` | `r = mid` |
| Closed `[l, r]` | `n-1` | `l <= r` | `r = mid-1` |
| Open `(l, r)` | `n` | `r - l > 1` | `r = mid` |

All three are correct; mixing them is what breaks. Pick one and commit.

## Wrap-up

The hard part of binary search was never the halving — it's the boundaries. Write down the "search interval" as a contract, constrain every shrink with the loop invariant, and off-by-one errors lose their hiding place.
