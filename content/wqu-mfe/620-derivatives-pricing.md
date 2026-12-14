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
