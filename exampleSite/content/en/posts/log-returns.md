+++
title = "Why use log returns"
date = 2024-10-22
description = "Simple returns are intuitive; log returns are easy to compute. Time-additive, symmetric, near-normal — handier for modeling."
tags = ["finance", "returns"]
categories = ["Quant"]
collection = "quant-notes"
+++

The same move in price can be recorded two ways. The intuitive one is the **simple return**; the one modelers actually reach for is the **log return**. The gap is small, but in quant work it's exactly what makes the latter handier.

## Two definitions

Let the prices at two consecutive periods be \( S_{t-1} \) and \( S_t \):

$$ R_t = \frac{S_t - S_{t-1}}{S_{t-1}} \qquad r_t = \ln\frac{S_t}{S_{t-1}} = \ln(1 + R_t) $$

The first is the simple return, the second the log return. When \( R_t \) is small, \( r_t \approx R_t \) and the two nearly coincide; they only diverge on large moves.

## What log returns are good for

**Time-additive.** For cumulative multi-period return, simple returns compound multiplicatively while log returns just add:

$$ r_{0 \to n} = \sum_{t=1}^{n} r_t $$

**Symmetric.** Up 10% then down 10% leaves you down 1% in simple returns; in log returns \( +r \) and \( -r \) cancel exactly, with no bias toward either direction.

**Near-normal.** If prices follow a geometric Brownian motion, their log returns are naturally normally distributed — feed them straight into a statistical model with no further transform.

| Dimension | Simple return | Log return |
|---|---|---|
| Cross-period | product \( \prod(1+R_t) \) | sum \( \sum r_t \) |
| Up/down symmetry | asymmetric | symmetric |
| Distribution | bounded \( \ge -1 \) | whole line, near-normal |
| Intuition | strong (it's just the % gained) | weak |

> Report to people in simple returns; compute in log returns.

## Wrap-up

Log returns trade a little intuition for three modeling conveniences: additive, symmetric, near-normal. Using each where it fits is the more robust habit.
