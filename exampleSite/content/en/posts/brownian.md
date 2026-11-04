+++
title = "From Brownian Motion to Option Pricing"
date = 2025-11-19
description = "No wall of derivations — see the shape of the random walk first, then let the pricing formula emerge."
tags = ["finance", "stochastic"]
categories = ["Quant"]
collection = "quant-notes"
+++

Many are scared off by the symbols in the Black–Scholes formula. Rather than pile up derivations, let's first see the *shape* of the random walk, then let the pricing formula emerge.

## Geometric Brownian motion

Let the asset price \( S_t \) follow a geometric Brownian motion, written in differential form as:

$$ dS_t = \mu S_t\,dt + \sigma S_t\,dW_t $$

where \( \mu \) is the drift, \( \sigma \) the volatility, and \( W_t \) a standard Wiener process. Discretize it and you can simulate a single price path.

## From paths to expectation

Average the discounted payoffs over many paths and you get the Monte-Carlo price. With enough samples it converges to the Black–Scholes closed form.

> Pricing is really about finding today's fair price for an uncertain future payoff.
