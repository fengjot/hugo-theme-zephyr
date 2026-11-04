+++
title = "Prefix sums: turning a range query into one subtraction"
date = 2024-04-14
description = "Recomputing a range sum from scratch every time is wasteful. Preprocess prefix sums once, then any range is a single subtraction."
tags = ["algorithm", "prefix-sum"]
categories = ["Tech"]
collection = "algorithms-visual"
+++

Given an array, you're asked repeatedly: "what's the sum from index i to j?" The naive answer adds from i to j every single time. As the data grows, all that repeated addition eats your time.

The prefix-sum idea is simple: **settle the accounts first, then each query is one subtraction.**

## Geometric intuition

Draw the array as a row of bars with different heights; a range sum is the total area of a stretch of bars. The prefix sum `pre[k]` is the cumulative area "from the start through item k." So any range `[i, j]` is just two big areas subtracted:

$$ \text{sum}(i, j) = pre[j] - pre[i-1] $$

Big block minus smaller block leaves the middle stretch — one subtraction, an O(1) answer.

## One preprocessing pass

```python
def build_prefix(a):
    pre = [0] * (len(a) + 1)      # pre[0] = 0; one extra slot avoids edge checks
    for i, x in enumerate(a, 1):
        pre[i] = pre[i - 1] + x   # accumulate item by item
    return pre

def range_sum(pre, i, j):
    return pre[j + 1] - pre[i]    # inclusive [i, j]
```

Putting a leading `0` there means `pre[i-1]` needs no special case when `i = 0` — the single most common prefix-sum trick.

| Approach | Preprocess | Per query |
|---|---|---|
| Add each time | none | O(n) |
| Prefix sum | O(n) | O(1) |

> Trade one O(n) preprocessing pass for O(1) on every later query — the more queries, the better the deal.

## Wrap-up

Prefix sums split "sum a range," a thing you do over and over, into "accumulate first, subtract later." It's also the foundation for a whole family of tricks — difference arrays, 2D prefix sums: draw the shape first, and the formula tends to appear on its own.
