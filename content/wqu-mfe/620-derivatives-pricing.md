## Overview

This is the fourth module of the course.
It focuses on pricing derivative instruments — from basic option payoffs and no-arbitrage arguments, to binomial trees, Black-Scholes, and related numerical methods.
Will update this card along the way as I progress through the course.

## Week 1 - Pricing & Hedging Vanilla Options with The Binomial Tree

This week introduces the basic concepts of the **Binomial Tree** for pricing options.
The **No-Arbitrage Argument** is also introduced as a fundamental principle for determining option prices.
**Put-Call Parity** is introduced as the relationship between call and put options, the underlying asset, and the present value of the strike price.

**Delta Hedging** is also introduced as a method for hedging an options position by holding an amount of the underlying asset corresponding to the option's delta.
Finally, the concept of **Volatility Matching** is introduced, where the (u) and (d) parameters of the binomial tree are chosen to match the volatility of the underlying asset's returns over each time step.
**Girsanov's Theorem** is also introduced to transform the real-world probability measure to the risk-neutral probability measure.
The distinction between risk-neutral and real-world probabilities is also introduced, showing how the same underlying price movements can be associated with different probability measures for pricing and modeling purposes.

The week culminates with a quiz, which I scored **100%** on. A graded coding assignment is also provided to practice the related concepts.

## Week 2 - Pricing & Hedging Path-dependent Options with The Binomial Tree

This week extends the binomial framework to **American options**, where early exercise must be checked at each node, together with **dynamic delta hedging** as the hedge ratio is rebalanced over time.
**Path-dependent options** are also introduced, with a focus on pricing **Asian options**, whose payoff depends on the average underlying price along the path rather than only the terminal value.
**Monte Carlo simulation** is introduced as a numerical method to generate many option paths and estimate prices empirically from simulated outcomes.
I scored **100%** on both the quiz and the graded coding assignment, which reinforced these concepts.
Additionally, the basic on **Stochastic Differential Equations (SDE)** is also introduced on related concepts like **Ito's Lemma** and **Quadratic Variation** for solving SDEs.

## Week 3 - The Trinomial Model and Intro to OOP

This week introduces the **Trinomial Model** as an extension of the binomial tree, where the underlying can move up, down, or stay roughly flat over each time step — offering more flexibility when matching drift and volatility.
On the coding side, an introduction to **Object-Oriented Programming (OOP)** is given to structure pricing models more cleanly with classes, reusable components, and clearer separation of model logic.
Extra readings also expand on continuous-time tools: **Girsanov's Theorem** for changing probability measures, **Ito's Lemma** for transforming stochastic processes, and solvable SDEs such as **Geometric Brownian Motion (GBM)**, the **Ornstein–Uhlenbeck (OU) process**, and **higher-dimensional linear SDEs**.
The week culminates with a quiz, which I scored **94%** on.

## Week 4 - Markov Property, GBM, Black-Scholes and the Vasicek Model

This week focuses on continuous-time modeling, starting from the **Markov property** and **Geometric Brownian Motion (GBM)** as the standard dynamics for the underlying asset.
**Ito's Lemma** is used to solve related SDEs and derive the basic **Black-Scholes** pricing framework.
**Monte Carlo simulation** is also shown as a way to generate paths under the Black-Scholes model and estimate option prices empirically.
Finally, the **Vasicek model (1977)** is introduced to simulate a mean-reverting risk-neutral process, commonly used in interest-rate modeling.
The week culminates with a quiz, which I scored **100%** on.

## Week 5 - Stock Returns, Stylized Facts and Correlated Simulations

This week works with stock returns in both **simple** and **continuously compounded** form:

- Simple return:
  <span class="math-expr"><var>R</var><sub><var>t</var></sub> = <var>S</var><sub><var>t</var></sub> / <var>S</var><sub><var>t</var>&minus;1</sub> &minus; 1</span>
- Continuously compounded (log) return:
  <span class="math-expr"><var>r</var><sub><var>t</var></sub> = ln(<var>S</var><sub><var>t</var></sub> / <var>S</var><sub><var>t</var>&minus;1</sub>)</span>
- Linked by:
  <span class="math-expr"><var>R</var><sub><var>t</var></sub> = <var>e</var><sup><var>r</var><sub><var>t</var></sub></sup> &minus; 1</span>
  and
  <span class="math-expr"><var>r</var><sub><var>t</var></sub> = ln(1 + <var>R</var><sub><var>t</var></sub>)</span>

Stylized facts of stock returns are then tested against normality using the **Jarque–Bera** test and a **t-test**.
Finally, correlated stock returns are generated from a covariance matrix via **Cholesky decomposition**, which factors
<span class="math-expr">&Sigma; = <var>L</var><var>L</var><sup>T</sup></span>
so that independent shocks can be mapped into jointly correlated returns.
The week culminates with a quiz, which I scored **94%** on — interesting in that it uses **yfinance** to pull real stock data and compute relevant return metrics across different tickers.

## Week 6 - Implied Volatility, the Volatility Smile and Local Volatility Models

This week starts from **implied volatility**: the constant volatility that, when plugged into Black–Scholes, matches an observed market option price.
Plotting implied volatility against strike (or moneyness) typically produces a **volatility smile** (or skew) — clear market evidence that the Black–Scholes assumption of **constant volatility** is not realistic.

To price consistently with the smile, the course introduces two **local volatility** models, where volatility can depend on the spot level (and time):

- **Dupire local volatility** recovers a deterministic local-vol surface
  <span class="math-expr">&sigma;<sub>loc</sub>(<var>K</var>, <var>T</var>)</span>
  from the continuum of call prices (or implied vols). It is powerful for calibrating to the full smile and for exotic pricing under a one-factor Markovian diffusion, but it needs a smooth, arbitrage-free option surface and can be numerically sensitive / unstable if market quotes are sparse or noisy.
- The **CEV model** (Constant Elasticity of Variance) uses a parametric local vol of the form
  <span class="math-expr"><var>dS</var><sub><var>t</var></sub> = &mu;<var>S</var><sub><var>t</var></sub><var>dt</var> + &sigma;<var>S</var><sub><var>t</var></sub><sup>&beta;</sup><var>dW</var><sub><var>t</var></sub></span>
  so the elasticity parameter <span class="math-expr">&beta;</span> controls how volatility scales with the spot. CEV is simpler and more interpretable than a full Dupire surface, and can generate skew with few parameters — but it cannot match an arbitrary smile as flexibly as Dupire, and extreme <span class="math-expr">&beta;</span> choices can create awkward boundary behavior near zero.

In short: use **Dupire** when you need a non-parametric fit to the whole market smile (and have good option data); use **CEV** when you want a low-dimensional, parametric local-vol story that captures skew without fitting every strike.
The week culminates with a quiz, which I scored **87%** on — not good enough for me.
I also scored **110/120** on the Group Work Project (GWP), which involved pricing with basic lattice methods (**binomial / trinomial**) as well as harder stochastic-volatility / jump models such as **Heston** and **Merton**, plus **delta-hedging** experiments across **American**, **Asian**, and **European** options.

## Week 7 - Real-World Options and Option Thinking Beyond Markets

This final week applies option ideas outside pure listed derivatives — **real options** — and highlights how the same payoff structure shows up in different domains.
It also revisits **NPV (Net Present Value)** as the standard “invest now if discounted cash flows exceed cost” rule, and contrasts it with option thinking: NPV can undervalue projects that have valuable flexibility to wait, expand, abandon, or switch.

One classic case is **firm / equity valuation**: in the **Merton** structural framework, equity can be viewed as a **call option** on the firm's assets with strike equal to the debt face value (debt holders hold a risk-free claim minus a put). The same “optionality vs fixed claim” logic appears in **climate transition** settings, e.g. an **option to switch** technologies, fuels, or production paths when carbon prices, regulation, or demand shift.

Across these examples, the shared pattern is waiting / flexibility under uncertainty: there is an underlying state (asset value, carbon price, technology cost), a strike-like threshold (debt repayment, switching cost), and a decision whether to exercise. Once that mapping is clear, tools from earlier weeks — risk-neutral pricing intuition, early exercise, and scenario thinking — transfer surprisingly well from markets to real-world decisions.
The week culminates with a quiz, which I scored **94%** on.
