## Overview

This is the third module of the course.
It focuses on statistical modeling for finance — from classical and regularized regression, to dependence modeling, time series, volatility models, cointegration, and basic machine learning.
Overall, it is more theory-heavy than Financial Data, but still includes hands-on graded code, a CRT, and a Group Work Project.
The grade components are quite simple with 7 Quizzes at the end of each week, 1 CRT assignment, and 1 Group Work Project.

## Week 1 - Getting Data Ready and Transform for Financial Econometrics

In the first week of the course, the **OLS** regression model is introduced together with **multicollinearity** issues and detection methods like **Variance Inflation Factor (VIF)**.
**Principal Component Analysis (PCA)** is also introduced to reduce data dimensionality, along with basic variable transformations like the **Box-Cox Transformation**.
**Monte Carlo Simulation** is also introduced to simulate data distributions and test hypotheses.

$$
y = X\beta + \varepsilon, \qquad
\hat\beta_{\mathrm{OLS}} = (X^{\mathsf T}X)^{-1}X^{\mathsf T}y
$$

$$
\mathrm{VIF}_j = \frac{1}{1-R_j^2}
$$

The week culminates with a quiz, which I scored **88%** on — not good enough for me.
A graded code assignment is also provided to practice the **OLS** regression model and **PCA**.

## Week 2 - From Econometrics to Machine Learning: Parameters, Penalties and Predictions

In the second week of the course, multiple regression algorithms are introduced, such as **Weighted Least Squares (WLS)** and **Robust Regression**, to handle **heteroscedasticity**.
**Lasso** and **Ridge** regression are also introduced to handle **overfitting**.
**k-fold Cross-Validation** is also introduced to evaluate regression model performance.
Non-parametric regression models like **Locally Weighted Regression (LOWESS)** and **Local Regression** are also introduced for non-linear relationships between variables.

$$
\hat\beta_{\mathrm{Ridge}} = \arg\min_\beta \|y-X\beta\|_2^2 + \lambda\|\beta\|_2^2
$$

$$
\hat\beta_{\mathrm{Lasso}} = \arg\min_\beta \|y-X\beta\|_2^2 + \lambda\|\beta\|_1
$$

The week culminates with a quiz, which I scored **100%** on.
A graded code assignment is also provided to practice different regression models as well as non-parametric methods.

## Week 3 - Bivariate Dependence in Normal and non-Normal Distribution: Correlations and Copulas

In the 3rd week of the course, some basic distributions like **Normal Distribution**, **Uniform Distribution**, **Bernoulli Distribution**, etc are revised with additional skew versions like **Skew Normal Distribution**, **Skew t-Distribution**, etc.
Different Correlation coefficients like **Pearson Correlation Coefficient**, **Spearman Correlation Coefficient**, **Kendall Correlation Coefficient** are reintroduced which the note that the Pearson Correlation Coefficient is more sensitive to outliers than others.
**Copula** is also introduced to model the dependence structure between two variables with different types like **Gaussian Copula**, **Student-t Copula**, **Archimedean Copula**, etc.

Sklar's idea (joint CDF via marginals + copula):

$$
F_{X,Y}(x,y) = C\bigl(F_X(x), F_Y(y)\bigr)
$$

The week culminates with a quiz, which I scored **88%** on.
A CRT assignment is also provided which seems to be related more to the last week content; I scored **67/70**.

## Week 4 - Time Series Data Analysis

This week introduces the basics of **time series** analysis.
Key characteristics such as **stationarity**, **acf/pacf** and **autocorrelation** are discussed, which help determine whether a series is suitable for classical forecasting models.
Core models including **AR** (Autoregressive), **MA** (Moving Average), and **ARIMA** (Autoregressive Integrated Moving Average) are introduced to capture dependence over time and handle non-stationary series through differencing.
Model Selection Criteria like **AIC**, **BIC** are also introduced to evaluate the model performance with **BIC** is more penalized for the number of parameters.
Diagnostic test like **Ljung-Box Test** is also introduced to test correlation of groups of residuals.

$$
\text{AR}(p):\quad X_t = c + \sum_{i=1}^{p}\phi_i X_{t-i} + \varepsilon_t
$$

$$
\text{MA}(q):\quad X_t = \mu + \varepsilon_t + \sum_{j=1}^{q}\theta_j \varepsilon_{t-j}
$$

The week culminates with a quiz, which I scored **94%** on.

## Week 5 - Stochastic Volatility, State Space Models and the Kalman Filter

This week focuses on modeling changing variance over time with basic stochastic volatility models such as **ARCH** and **GARCH**, which are useful for capturing **volatility clustering** — periods where large moves tend to follow large moves.
**Bayesian estimation** for GARCH is also discussed as an alternative approach to fitting these models.
**State space models** are introduced together with the **Kalman Filter**, which estimates unobserved (latent) states from noisy observations — for example recovering a hidden volatility or trend process from visible market data.

$$
\text{GARCH}(1,1):\quad
\sigma_t^2 = \omega + \alpha \varepsilon_{t-1}^2 + \beta \sigma_{t-1}^2
$$

The week culminates with a quiz, which I scored **81%** on.

## Week 6 - Cointegration and Error Correction

**Cointegration** is introduced as a way to combine two non-stationary time series into a stationary series through a linear combination.
The **Johansen Test** is also introduced for testing cointegration relationships.
The **Vector Error Correction Model (VECM)** is then discussed as a framework for modeling the short-run dynamics and long-run equilibrium between cointegrated series.

If $X_t$ and $Y_t$ are $I(1)$ but cointegrated:

$$
X_t - \beta Y_t = u_t \sim I(0)
$$

I scored **100%** on the quiz and **110/120** on the Group Work Project (GWP).

## Week 7 - Networks, Causality and Machine Learning

Basic **network theory** is introduced together with **Granger Causality**, which tests whether the past of one series helps predict another beyond that series' own past — useful for studying directional lead-lag relationships in markets.
A brief overview of supervised and unsupervised machine learning is also given, including methods such as **LDA** (Linear Discriminant Analysis) for classification and **clustering** for grouping similar observations without labels.
The week culminates with a quiz, which I scored **94%** on.
