## Overview

This is the second module of the course.
Overall, it is a more practical modules with more hand-on assignments and projects.
The grade components is quite simple with 7 Quizzes at the end of each week, 1 CRT assignment and 1 Group Project.

## Week 1 - Fixed Income Data

In the 1st week of the course, an introduction to multiple data type like structured data, unstructured data, semi-structured data, etc is given together with the importance of timezone and different data descriptors like **Tickers**, **ISIN**, **Cusip**.
The government bond yield curve is introduced with the example of **US Treasury Yield Curve** with analyze of **Bull/Bear Market** and **Flattening/Steepening** yield curve.
Two fitting models are introduced to fit the yield curve: **Nelson-Siegel** and **Spline Interpolation**.

Nelson–Siegel instantaneous forward / yield curve form (schematic):

$$
y(\tau) = \beta_0 + \beta_1 \frac{1-e^{-\lambda\tau}}{\lambda\tau} + \beta_2\left(\frac{1-e^{-\lambda\tau}}{\lambda\tau} - e^{-\lambda\tau}\right)
$$

Similar with the 1st module, there is a quiz at the end of the week with an additional Graded Code about the yield curve shape prediction with **Pandas** and **Matplotlib**.
The Python assignment is really helpful to understand the **Principal Component Analysis (PCA)** and basic model fitting.
I score **100%** for both of the assignments.

## Week 2 - Equities and CryptoCurrencies

To be honest, this week content is quite algebraic and statistical heavy. Multiple concepts of matrix like **Covariance**, **Correlation**, **Eigen(Values/Vectors)**, **Cholesky Decomposition** are introduced.
Different matrix types like **Symmetry Metrics**, **Positive Definite Metrics**, **Semi-Definite Metrics** are also introduced.

Cholesky factorization of a covariance matrix for correlated noise:

$$
\Sigma = LL^{\mathsf T}
$$

Similar with the 1st week, there is a quiz at the end of the week with an additional Graded Code related to analyzing multiple aspects of the stocks like price, volume, sentiment, etc.
The Graded Code assignment provide a good opportunity to see how Cholesky Decomposition helps to generate random correlated data as well as introducing multiple new metrics to evaluate the contribution effect of each stocks in portfolio to the overall portfolio performance.
I score **100%** for both of the assignments.

## Week 3 - Working with Portfolios and Tick Data

This week reviews portfolio variance from the previous Financial Markets course, with additional hands-on calculations in Jupyter Notebook.
Several metrics are introduced — **Sharpe Ratio**, **Treynor Ratio**, and **Jensen's Alpha with the CAPM model** — to measure how a portfolio outperforms a risk-free investment relative to market movements.

$$
\text{Sharpe} = \frac{E[R_p]-R_f}{\sigma_p}, \qquad
\text{Treynor} = \frac{E[R_p]-R_f}{\beta_p}, \qquad
\alpha_p = E[R_p] - \bigl(R_f + \beta_p(E[R_m]-R_f)\bigr)
$$

Tick data is also introduced as the smallest unit of asset price movement, along with readings on cleaning high-frequency data.
The week culminates with linear algebra on **Singular Value Decomposition (SVD)**:

$$
A = U\Sigma V^{\mathsf T}
$$

which breaks a matrix into three components; the middle matrix carries information about the singular values.

As in Weeks 1 and 2, there is an end-of-week quiz plus a graded Python assignment on SVD — comparing storage use against the economical version and PCA explained variance.
The optional benchmarking exercise looks interesting; I will revisit it when I have time :)
I scored **100%** on both assignments.

## Week 4 - Alternative Data

This week reviews different similarities measurements like **Cosine Similarity**, **Jaccard Similarity** as well as multiple distance measurements like **Euclidean Distance**, **Manhattan Distance**, **Minkowski Distance**.
**TF-IDF** is also introduced to measure the how important a word is in a document given a corpus of documents.

$$
\text{cosine}(a,b) = \frac{a\cdot b}{\|a\|\,\|b\|}, \qquad
\text{TF-IDF}(t,d) = \mathrm{tf}(t,d)\cdot\log\frac{N}{\mathrm{df}(t)}
$$

**LSA** with **SVD** is also introduced to reduce the dimensionality of the data and to find the latent topics of the documents.
Multiple readings about using social media data like Twitter, Reddit and PyTrends also introduced for analyzing the sentiment of the market.
I scored **100%** on the quiz and **96%** on the Collaborative Review Assignment.

## Week 5 - News Data Sentiment and Analysis

This week introduces the concept of **Non-Negative Matrix Factorization (NMF)** and incorporating news data into model for analysis.

$$
X \approx WH \quad (W\ge 0,\; H\ge 0)
$$

The sentiment analysis model like FinBERT is also introduced to analyze the sentiment of the news.
I scored **93%** on the quiz.

## Week 6 - Geospatial and Satellite Data

This week introduces the new data types related to geospatial and satellite data like **Geospatial Data**, **Satellite Data**, **Google Earth Engine (GEE)**, etc.
There are 2 types of data called **Raster Data** and **Vector Data** which each has its own advantages and disadvantages.
**Geographic Weighted Regression (GWR)** is also introduced to analyze the spatial data as considering the data location for evaluating the Regression coefficients.
This week also contains a Group Project to report and implement Cross-Validation for Stock Data + Choosing one data type for reporting.
I scored **100%** on the quiz and **100%** on the Group Project.

## Week 7 - Integrating Ethics and Critical Thinking with Financial Data

This week culminates the course with a final survey and a final quiz.
Different data normalization techniques like **Min-Max Scaling**, **Standardization**, **Z-Score**, **Robust Scaling** are introduced.

$$
x'_{\text{minmax}} = \frac{x-x_{\min}}{x_{\max}-x_{\min}}, \qquad
z = \frac{x-\mu}{\sigma}
$$

A technique for compressing a sparse matrix also introduced by only required 3 arrays related to values, columns and row_pointer indices.
I scored **96%** on the final quiz.
