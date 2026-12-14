# MCMC and Sampling

Sampling means drawing values from a probability distribution so that averages of those values estimate expectations. MCMC (Markov chain Monte Carlo) is the version of that idea that still works when you can evaluate an unnormalized density and cannot draw independent samples from the normalized one.

## The sampling problem

A lot of the quantities we actually want are expectations under a target $\pi$:

$$
\mathbb{E}_{\pi}[f] = \int f(x)\,\pi(x)\,dx
$$

In a Bayesian model, $\pi$ is the posterior. The unnormalized density is the product of likelihood and prior,

$$
\tilde{\pi}(x) = p(\mathrm{data}\mid x)\,p(x), \qquad
\pi(x) = \frac{\tilde{\pi}(x)}{Z}, \qquad
Z = \int \tilde{\pi}(x)\,dx
$$

and $Z$ (the marginal likelihood) is the integral we usually cannot do. Grids, inverse-CDF sampling, and rejection sampling all need a tractable handle on $\pi$ itself. Those handles get worse quickly as the dimension grows: a proposal that is even slightly too wide or too narrow rejects almost every draw.

MCMC takes a different route. It builds a Markov chain whose long-run distribution is $\pi$, then treats the path of the chain as the sample. The draws are dependent. The normalizing constant never has to be computed.

## A chain whose stationary distribution is $\pi$

A Markov kernel $P$ is a rule for moving the current state $x$ to a next state. The target is **invariant** when one step from $\pi$ is still $\pi$:

$$
\pi P = \pi
$$

A sufficient condition is **detailed balance**: every move from $x$ to $y$ is matched, under $\pi$, by the reverse move,

$$
\pi(dx)\,P(x, dy) = \pi(dy)\,P(y, dx)
$$

Integrate out $x$ and the invariance identity falls out. If the chain is also irreducible and aperiodic — it can reach the support of $\pi$ and it does not get stuck on a periodic cycle — then $X_t$ converges in distribution to $\pi$ no matter where it started. The ergodic theorem turns the path into a consistent estimator:

$$
\frac{1}{n}\sum_{t=1}^{n} f(X_t) \xrightarrow{a.s.} \mathbb{E}_{\pi}[f]
$$

whenever $\mathbb{E}_{\pi}|f| < \infty$. That is the whole bargain. Give up independence, keep a law of large numbers, and work only with $\tilde{\pi}$.

## Metropolis–Hastings

**Metropolis–Hastings** is the standard way to build a kernel with that balance from an unnormalized density.

From the current state $x$, draw a proposal $x' \sim q(\cdot \mid x)$ and accept it with probability

$$
\alpha(x, x')
= \min\left(1,\ 
\frac{\tilde{\pi}(x')\,q(x \mid x')}{\tilde{\pi}(x)\,q(x' \mid x)}
\right)
$$

Otherwise stay at $x$. The unknown $Z$ sits in both the numerator and the denominator and cancels, so the acceptance probability is computable.

The resulting kernel has a density for the accepted moves and an atom on the current state for the rejections:

$$
\begin{aligned}
P(x, A)
&= \int_{A} q(x'\mid x)\,\alpha(x,x')\,dx' \\
&\quad + \mathbf{1}_{A}(x)\left(1 - \int q(x'\mid x)\,\alpha(x,x')\,dx'\right)
\end{aligned}
$$

This $P$ satisfies detailed balance with respect to $\pi$. Rejections are not a wasted side effect. Repeating $x$ is what makes the chain spend the right amount of time in each region.

One step, written as a procedure:

1. Propose $x' \sim q(\cdot \mid x)$.
2. Draw $u \sim \mathrm{Uniform}(0,1)$.
3. If $u < \alpha(x, x')$, move to $x'$. Otherwise set the next state equal to $x$.

**Random-walk Metropolis** uses a symmetric proposal, usually $x' = x + \sigma \xi$ with $\xi \sim \mathcal{N}(0, I)$. Symmetry gives $q(x'\mid x) = q(x\mid x')$, so the acceptance probability collapses to a density ratio:

$$
\alpha(x, x') = \min\left(1,\ \frac{\tilde{\pi}(x')}{\tilde{\pi}(x)}\right)
$$

A move to higher density is always accepted. A move to lower density is accepted with probability equal to how much the target drops.

![One Metropolis–Hastings step. An uphill proposal is always accepted. A downhill proposal is accepted with probability equal to the density ratio, and otherwise the chain stays put.](figures/mcmc-metropolis-step.svg)

*An uphill proposal moves with probability 1. A downhill proposal moves with probability $\tilde{\pi}(x')/\tilde{\pi}(x)$. A rejected proposal repeats the current state, which is why the chain lingers where $\pi$ is large.*

The same correction wraps better proposals. The stationary distribution stays $\pi$. Only the speed changes.

- **MALA** (Metropolis-adjusted Langevin) follows the slope of the log-density and then corrects the discretization. The Langevin diffusion $dX = \nabla \log\pi(X)\,dt + \sqrt{2}\,dW$ has invariant density $\pi$. One Euler step is the proposal

$$
x' = x + \varepsilon\nabla\log\tilde{\pi}(x) + \sqrt{2\varepsilon}\,\xi,
\qquad \xi\sim\mathcal{N}(0,I)
$$

  The drift makes $q$ asymmetric, so the acceptance probability uses the full Metropolis–Hastings ratio, not only $\tilde{\pi}(x')/\tilde{\pi}(x)$.

- **Hamiltonian Monte Carlo** proposes a long trajectory of Hamiltonian dynamics with

$$
H(x, p) = -\log\tilde{\pi}(x) + \tfrac12 \|p\|^2
$$

  and finishes with a Metropolis–Hastings step so that numerical error in the trajectory does not change the stationary distribution.

- **Gibbs sampling** is the special case in which each proposal is a full conditional, $x_i' \sim \pi(x_i \mid x_{-i})$, and that proposal is accepted with probability 1. It is exact when those conditionals are available. It moves slowly when coordinates are strongly tied together, because each update can only travel inside a thin conditional slice.

## What a finite run actually gives you

The first states still remember the start. A **burn-in** drops them. What remains is a valid MCMC sample only in the asymptotic sense: averages converge as the path gets longer. Neighboring states are not independent draws.

Dependence shows up as flat stretches (a run of rejections) and as slow wandering. The autocorrelation $\rho_k = \mathrm{Corr}(f(X_t), f(X_{t+k}))$ summarizes it. The **integrated autocorrelation time** and the **effective sample size** turn that into a sample size you can compare with i.i.d. Monte Carlo:

$$
\tau = 1 + 2\sum_{k=1}^{\infty}\rho_k,
\qquad
\mathrm{ESS} = \frac{n}{\tau}
$$

$\mathrm{ESS}$ is the number of independent draws that would give the same Monte Carlo variance. A million steps can be worth a few thousand independent samples when the chain moves slowly.

![Two trace plots. Small random-walk steps stay in one mode. Larger steps cross between the modes. Dashed lines mark the two modes.](figures/mcmc-mixing-traces.svg)

*Both panels are Metropolis–Hastings on the same bimodal target. Dashed lines mark the two modes. Small steps diffuse inside the mode where the chain started. Steps large enough to cross the gap visit both modes. Flat pieces of either trace are rejected proposals: the state is repeated.*

On a target with well-separated modes, a local proposal has a sharper failure than slow mixing inside one basin. The chain can look healthy, with a high acceptance rate and a stable trace, while another mode contributes nothing to the average. The histogram of the run then reconstructs only the region it has seen, and it puts all of its mass there.

![Histogram of a random-walk chain on a two-mode target. The chain's samples cover only the left mode, and a rejected proposal points at the empty mode.](figures/mcmc-one-mode.svg)

*Orange bars: the chain's samples, plotted as a density. Teal curve: the true target $\pi$. The chain started in the left mode. Local proposals that try to cross the valley are rejected, so the right mode is empty and the left mode is over-weighted. Every diagnostic computed from this run only describes the mode that was visited.*

## Pros

- The unnormalized density is enough. $Z$ cancels in the acceptance ratio, so the algorithm applies to posteriors, Boltzmann distributions, and other targets known only up to scale.
- The estimator is consistent for the true expectation $\mathbb{E}_{\pi}[f]$. The error is Monte Carlo error and shrinks as the run gets longer. Variational inference is an optimization, and its approximation bias stays put even with infinite compute.
- The same invariance argument covers continuous, discrete, and constrained spaces. What changes is the proposal: a Gaussian step, a coordinate update, a Langevin step, or a Hamiltonian trajectory.
- Dimension does not kill the method the way it kills grids and naive rejection. A random walk slows down as dimension grows, and gradient proposals use the local shape of $\log\tilde{\pi}$ to travel farther per accepted move.
- For a random-walk proposal on a smooth high-dimensional target, the scale that mixes best accepts about one proposal in four. That is a practical tuning target, not just a story about "small steps versus large steps."
- When one chain cannot cross a barrier, the framework extends. Tempered rungs, replica exchange, and other auxiliary moves are still Metropolis–Hastings kernels, and the cold chain keeps $\pi$ as its stationary distribution.

## Cons

- Samples are correlated. The variance of an average is larger than the i.i.d. variance by about the factor $\tau$. A long run with a tiny ESS is a short run.
- Random-walk proposals explore by diffusion. Crossing a distance $L$ takes on the order of $(L/\sigma)^2$ steps, and $\sigma$ cannot be large or the acceptance rate collapses. The two trace plots above are that tradeoff on a simple target.
- Step size is a sharp knob. Too small, and autocorrelation stays near 1. Too large, and almost every proposal is rejected, so the chain sticks for long flat stretches.
- Separated modes are the serious failure. A proposal that is local relative to the gap between modes is almost never accepted. The run in the histogram figure has a high acceptance rate and a completely wrong distribution. Trace plots, $\hat{R}$, and ESS computed inside the visited mode do not announce the mode they have not seen.
- Burn-in removes the obvious transient. It does not prove that the chain has mixed. Finite-time output is still biased by $X_0$ until the mixing time has passed, and that time is rarely known.
- A single chain is sequential. Parallel chains are useful because disagreement between them is evidence of incomplete mixing. They do not turn one slow kernel into a fast one.
- Gradient-based kernels (MALA, HMC) need gradients, a mass matrix or step size, and their own stability limits. They remove a lot of the random-walk waste. They still cannot jump a wide valley in one local trajectory.

## Tempering, when a local chain is not enough

The hard part of the cons list is the barrier, not the missing formula for $Z$. A tempered density

$$
\pi_{\beta}(x) \propto \tilde{\pi}(x)^{\beta} = \exp\big(\beta \log\tilde{\pi}(x)\big),
\qquad 0 < \beta \le 1
$$

is the same target with its peaks flattened. $\beta = 1$ is the distribution we want. Smaller $\beta$ makes the valleys shallower, so a chain at that level crosses gaps that the cold chain rejects.

**Parallel tempering** (replica exchange) runs a ladder of chains and proposes swaps between neighbors. If the chain at $\beta_i$ holds $x$ and the chain at $\beta_j$ holds $y$, with $\beta_i < \beta_j$, the swap is accepted with probability

$$
\alpha_{\mathrm{swap}}
= \min\left(1,\ 
\exp\big((\beta_j - \beta_i)\big(\log\tilde{\pi}(x) - \log\tilde{\pi}(y)\big)\big)
\right)
$$

The swap is a Metropolis–Hastings move on the product of the tempered distributions, and the proposal is symmetric, so each rung keeps its own $\pi_{\beta}$ as its stationary distribution. The cold chain is still a sampler for the original $\pi$. The hot chains exist to move.

Tempering does not replace MCMC. It is MCMC with extra moves aimed at the failure in the histogram figure: a local proposal that cannot cross a valley. Learned proposals and generative transports are interesting in the same place. They try to offer the cold chain a move that a random walk would reject, while the Metropolis–Hastings correction, or an exact swap, keeps the stationary distribution honest.
