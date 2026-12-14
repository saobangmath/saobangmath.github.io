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
