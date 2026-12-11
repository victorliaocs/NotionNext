window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["cross-02"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/7fc528a45001834831704798731/XvEu4KWtuDwA.mp4",
      "description": {
        "en": "Temporary video from S1 (c01-t03), NOT the current Further Statistics lesson. Replace the src in this topic.js.",
        "zh": "临时借用 S1（c01-t03）视频，并非本节 Further Statistics 教学内容。请替换本 topic.js 的 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Cross-topic review exercise 2 · Explore 1",
        "zh": "跨章节复习 2 · 方法探究 1"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Eight interactive scenarios: change the data, predict and reveal the computation.",
        "zh": "八组互动情境：切换数据、预测结果、揭晓计算。"
      }
    }
  ],
  "notes": {
    "en": "<h2>Cross-topic review exercise 2</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>8.1 The probability density function</h4><p>A density is non-negative and integrates to one over its support. Probability is area, not the height of the curve. A continuous variable has zero probability at any individual point.</p><h4>8.2 The cumulative distribution function</h4><p>The CDF gives the probability to the left of x. It is non-decreasing, ranges from zero to one, and for a continuous density is obtained by integration. Quantiles are found by solving F(x)=p.</p><h4>8.3 Calculating E(g(X)) for a continuous random variable</h4><p>To find the mean of a transformation, weight g(x) by the original density. No new density is needed. Variance is the second moment minus the squared first moment.</p><h4>8.4 Finding the probability density function and cumulative distribution function of Y = g(X)</h4><p>For a monotone transformation first find the support of Y, express F_Y(y) as an event involving X, and differentiate. For a decreasing transformation reverse the inequality; for a non-monotone map combine all inverse branches.</p><h4>9.1 t-distribution</h4><p>For an independent normal sample with unknown population variance, standardising the sample mean using the sample standard deviation gives a Student t statistic with n−1 degrees of freedom under the null. The t distribution is symmetric with heavier tails than the normal.</p><h4>9.2 Hypothesis tests concerning the difference in means</h4><p>For two independent normal populations with unknown but equal variances, pool the two sample variances. Under equal means the standardised difference follows a t distribution. If equal variances are not justified, the pooled method is not appropriate.</p><h4>9.3 Paired t-tests</h4><p>For paired measurements compute within-pair differences, then perform a one-sample t test on the differences. The differences must be independent across pairs and normally distributed for the exact small-sample test.</p><h4>9.4 Confidence intervals for the mean of a small sample</h4><p>With an independent normal sample and unknown population standard deviation, a two-sided t confidence interval uses the sample mean, standard error and a critical value. Confidence refers to long-run coverage of the procedure, not a probability assigned to a fixed parameter after observing the interval.</p><h4>9.5 Confidence intervals for the difference in means</h4><p>For independent normal samples with equal unknown variances, construct the pooled t interval for the difference of population means. For paired data use a one-sample interval for the differences instead.</p><h4>10.1 Forming hypotheses</h4><p>A goodness-of-fit null specifies a proposed distribution; the alternative is that the distribution is not the proposed one. For association, the null asserts independence. Pearson’s statistic compares observed and expected counts; large values indicate poor fit.</p><h4>10.2 Goodness of fit for discrete distributions</h4><p>Multiply each model probability by the sample size for expected counts. Combine small expected categories when necessary; subtract the number of estimated parameters from k−1 to obtain degrees of freedom.</p><h4>10.3 Goodness of fit for continuous distributions</h4><p>Group observations into exhaustive intervals. Use CDF differences to compute model probabilities, including tail intervals. The same Pearson statistic and degrees-of-freedom correction apply.</p><h4>10.4 Testing association through contingency tables</h4><p>Under independence, the expected count in a cell is row total times column total divided by grand total. Compare the observed and expected tables with Pearson’s statistic.</p><h4>11.1 Non-parametric tests</h4><p>Non-parametric tests reduce reliance on a specified population distribution. Sign tests use directions; signed-rank tests additionally use magnitudes through ranks; rank-sum tests compare independent groups. These tests still require sampling assumptions.</p><h4>11.2 Single-sample sign test</h4><p>To test a specified median for a continuous population, compare every observation to the hypothesised median. Drop equal observations; under equal sign probabilities the positive count has an exact binomial distribution.</p><h4>11.3 Single-sample Wilcoxon signed-rank test</h4><p>For a continuous distribution symmetric about the hypothesised centre, subtract that centre, discard zero differences, rank absolute differences (average ranks for ties), and sum positive and negative ranks. Under the null the signs are equiprobable conditional on magnitudes.</p><h4>11.4 Paired-sample sign test</h4><p>For paired observations, calculate a difference for each pair. Drop zero differences, count positive differences and use the binomial model under equal sign probabilities.</p><h4>11.5 Wilcoxon matched-pairs signed-rank test</h4><p>Compute paired differences and apply the signed-rank procedure to them. The null concerns the centre of a symmetric distribution of differences, not the separate sample medians.</p><h4>11.6 Wilcoxon rank-sum test</h4><p>Pool two independent samples, assign ranks from smallest to largest, and sum ranks for one group. Under identical continuous distributions the group labels are exchangeable. With similar shapes a location-shift interpretation is possible.</p><h4>12.1 The probability generating function</h4><p>For a nonnegative integer-valued random variable the PGF encodes probabilities as coefficients of powers of t. Its value at t=1 is one. For a finite distribution the PGF is a polynomial.</p><h4>12.2 Mean (E(X)) and variance (Var(X)) using the probability generating function</h4><p>Differentiate the PGF and evaluate at one. The second derivative gives the second factorial moment, not the ordinary second moment. These formulas require the relevant moments to be finite.</p><h4>12.3 The sum of independent random variables</h4><p>For independent nonnegative integer-valued X and Y, the PGF of their sum is the product of the PGFs. Coefficients of the product give the convolution probabilities.</p><h4>12.4 Three or more random variables</h4><p>For mutually independent variables, multiply all PGFs. For n iid Bernoulli trials this gives (1−p+pt)^n, the binomial PGF; independent Poisson variables have additive rates.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>8.1</b> \\(f(x)\\ge0,\\quad \\int_{-\\infty}^{\\infty} f(x)\\,dx=1,\\quad P(a<X<b)=\\int_a^b f(x)\\,dx\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>8.2</b> \\(F(x)=P(X\\le x)=\\int_{-\\infty}^x f(u)du,\\quad f(x)=F\\prime(x),\\quad P(a<X<b)=F(b)-F(a)\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>8.3</b> \\(E[g(X)]=\\int g(x)f(x)dx,\\quad \\operatorname{Var}(X)=E(X^2)-[E(X)]^2\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>8.4</b> \\(F_Y(y)=P(g(X)\\le y),\\quad f_Y(y)=f_X(g^{-1}(y))\\left|\\frac{d}{dy}g^{-1}(y)\\right|\\) (monotone / 单调)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.1</b> \\(T=\\frac{\\bar X-\\mu_0}{S/\\sqrt n}\\sim t_{n-1},\\quad S^2=\\frac{\\sum(x_i-\\bar x)^2}{n-1}\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.2</b> \\(s_p^2=\\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2},\\quad t=\\frac{\\bar x_1-\\bar x_2}{s_p\\sqrt{1/n_1+1/n_2}},\\quad \\nu=n_1+n_2-2\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.3</b> \\(d_i=x_i-y_i,\\quad t=\\frac{\\bar d-\\mu_{d,0}}{s_d/\\sqrt n},\\quad \\nu=n-1\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.4</b> \\(\\bar x\\pm t_{1-\\alpha/2,n-1}\\frac{s}{\\sqrt n}\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.5</b> \\((\\bar x_1-\\bar x_2)\\pm t_{1-\\alpha/2,\\nu}s_p\\sqrt{1/n_1+1/n_2}\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>10.1</b> \\(H_0:\\ p_i=p_{i,0}\\ (\\text{all }i),\\quad \\chi^2=\\sum_i\\frac{(O_i-E_i)^2}{E_i}\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>10.2</b> \\(E_i=Np_i,\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>10.3</b> \\(E_i=N[F(b_i)-F(a_i)],\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>10.4</b> \\(E_{ij}=\\frac{R_i C_j}{N},\\quad \\chi^2=\\sum_{ij}\\frac{(O_{ij}-E_{ij})^2}{E_{ij}},\\quad \\nu=(r-1)(c-1)\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.1</b> \\(S=\\#\\{d_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,1/2)\\) (sign test / 符号检验)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.2</b> \\(S\\sim\\operatorname{Bin}(n,0.5),\\quad p_{2}=\\min(1,2P(S\\le\\min(s,n-s)))\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.3</b> \\(W^+=\\sum_{d_i>0}r_i,\\quad W^-=\\sum_{d_i<0}r_i,\\quad W^++W^-=n(n+1)/2\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.4</b> \\(D_i=X_i-Y_i,\\quad S=\\#\\{D_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,0.5)\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.5</b> \\(D_i=X_i-Y_i,\\quad r_i=\\operatorname{rank}(|D_i|),\\quad W=\\min(W^+,W^-)\\) (two-sided / 双侧)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.6</b> \\(R_A=\\sum_{i\\in A}r_i,\\quad U_A=R_A-n_A(n_A+1)/2,\\quad U_A+U_B=n_A n_B\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>12.1</b> \\(G_X(t)=E(t^X)=\\sum_{k\\ge0}P(X=k)t^k,\\quad G_X(1)=1\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>12.2</b> \\(E(X)=G\\prime(1),\\quad E[X(X-1)]=G\\prime\\prime(1),\\quad \\operatorname{Var}(X)=G\\prime\\prime(1)+G\\prime(1)-[G\\prime(1)]^2\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>12.3</b> \\(G_{X+Y}(t)=G_X(t)G_Y(t),\\quad P(X+Y=k)=\\sum_j P(X=j)P(Y=k-j)\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>12.4</b> \\(G_{\\sum X_i}(t)=\\prod_i G_{X_i}(t),\\quad G_{\\operatorname{Bin}(n,p)}(t)=(1-p+pt)^n,\\quad G_{\\operatorname{Pois}(\\lambda)}(t)=e^{\\lambda(t-1)}\\)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>f(x)=kx^1 on 0≤x≤4, zero elsewhere. Find P(1&lt;X&lt;2).</p><p>k=0.125. Integrate: (2^2−1^2)/4^2=0.1875.</p><p><strong>Answer: 0.1875</strong></p><h4>Example 2</h4><p>F(x)=(x/9)^4 for 0≤x≤9, with F=0 below and F=1 above. Find the density at x=6.</p><p>Differentiate: f(x)=4x^3/9^4; substitute 6 to obtain 0.13169.</p><p><strong>Answer: 0.13169</strong></p><h4>Example 3</h4><p>X has density f(x)=3x^2/3^3 on [0,3]. Find E(X^2).</p><p>Integrate x^2f(x): (3)·3^2/(5)=5.4.</p><p><strong>Answer: 5.4</strong></p><h4>Example 4</h4><p>X is uniform on [0,3], Y=X^3. Find F_Y(1).</p><p>P(Y≤1)=P(X≤1)=1/3=0.33333.</p><p><strong>Answer: 0.33333</strong></p><h4>Example 5</h4><p>An independent normal sample has n=17, mean=17, s=7 (population SD unknown). For H₀: μ=20 vs μ≠20, find the two-sided p-value.</p><p>t=-1.767, ν=16. p=2P(T≥|-1.767|)=0.096286.</p><p><strong>Answer: 0.096286</strong></p><h4>Example 6</h4><p>Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(16,21,2), (n₂,x̄₂,s₂)=(7,20,8). Find the pooled variance.</p><p>ν=21; sₚ²=[15·2²+6·8²]/21=21.143; SE=2.0837.</p><p><strong>Answer: 21.143</strong></p><h4>Example 7</h4><p>Independent normally distributed paired differences (after−before): 1, 8, 5, 0, -4, 9, 3. Find the t statistic for zero mean difference.</p><p>Mean d=3.1429, s_d=4.5981, ν=6; t=d̄/(s_d/√7)=1.8084.</p><p><strong>Answer: 1.8084</strong></p><h4>Example 8</h4><p>An independent normal sample has n=17, mean=21, s=8 (population SD unknown). Find the upper endpoint of a 95% two-sided CI.</p><p>ν=16; t*=2.1199; SE=8/√17=1.9403. CI = 21±4.1132 = (16.887, 25.113).</p><p><strong>Answer: 25.113</strong></p><h4>Example 9</h4><p>Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(13,22,5), (n₂,x̄₂,s₂)=(7,20,4). Find the half-width of the 98% CI for μ₁−μ₂.</p><p>ν=18; sₚ²=[12·5²+6·4²]/18=22; SE=2.1989. t*=2.5524; CI=2±5.6124=(-3.6124, 7.6124).</p><p><strong>Answer: 5.6124</strong></p><h4>Example 10</h4><p>A model specifies 3 equally likely categories, with no estimated parameters. N=60, observed counts: 17, 21, 22. Find Pearson χ².</p><p>Under H₀ each expected count is 60/3=20; χ²=Σ(O−20)²/20=0.7, df=2.</p><p><strong>Answer: 0.7</strong></p><h4>Example 11</h4><p>A fair 4-sided die is rolled 80 times. Counts: 24, 21, 14, 21. Find the asymptotic upper-tail p-value.</p><p>Under H₀ each expected count is 80/4=20; χ²=Σ(O−20)²/20=2.7, df=3. p=P(χ²_df≥2.7)=0.44023.</p><p><strong>Answer: 0.44023</strong></p><h4>Example 12</h4><p>A specified N(0,1) model groups N=120 observations using cut points -1, 0, 1, with both infinite tails. Observed counts: 23, 42, 42, 13. Find expected count in category 2.</p><p>Model probabilities: 0.15866, 0.34134, 0.34134, 0.15866. Multiply by N=120: E=(19.039, 40.961, 40.961, 19.039). χ²=Σ(O−E)²/E=2.7922; df=3.</p><p><strong>Answer: 40.961</strong></p><h4>Example 13</h4><p>Observed 2×2 table (row 1: 29, 24; row 2: 13, 34). Find Pearson χ² (no continuity correction).</p><p>Row totals 53, 47, column totals 42, 58, total 100. Expected table: [22.26, 30.74; 19.74, 27.26]. χ²=7.4863.</p><p><strong>Answer: 7.4863</strong></p><h4>Example 14</h4><p>Paired observations, symmetric differences; use ranks of absolute differences. Which test? (Study 54)</p><p>The sampling structure and information used identify the Matched-pairs signed-rank test.</p><p><strong>Answer: Matched-pairs signed-rank test</strong></p><h4>Example 15</h4><p>Observations: 24, 18, 31, 30, 11, 23, 6, 7, 19, 32, 27, 20, 25, 14, 28. Test median 20. Find the effective sample size.</p><p>Discard zero differences: n=14; positive signs=8; negative signs=6. Under equal sign probabilities S~Bin(14,0.5).</p><p><strong>Answer: 14</strong></p><h4>Example 16</h4><p>Observations: -15, -12, -14, 39, 4, 18, 11, 40, 19. Test symmetric centre 20. Find min(W⁺,W⁻).</p><p>Order the absolute differences: 1, 2, 9, 16, 19, 20, 32, 34, 35; assign ranks 1 through 9. Positive rank sum=11; negative rank sum=34; total=45.</p><p><strong>Answer: 11</strong></p><h4>Example 17</h4><p>Paired differences (after−before): -2, 0, 7, -8, 4, -3, 6, 9, 5, 1. Test zero median difference. Find the exact two-sided sign-test p-value.</p><p>Discard zero differences: n=9; positive signs=6; negative signs=3. Under equal sign probabilities S~Bin(9,0.5). p=min(1,2P(S≤3))=0.50781.</p><p><strong>Answer: 0.50781</strong></p><h4>Example 18</h4><p>Paired differences (after−before): -10, -26, 46, -29, -40, 1, -11, 42, -13, 5, 37, 45, -30. Assume a symmetric continuous difference distribution. Find W⁺.</p><p>Order the absolute differences: 1, 5, 10, 11, 13, 26, 29, 30, 37, 40, 42, 45, 46; assign ranks 1 through 13. Positive rank sum=48; negative rank sum=43; total=91.</p><p><strong>Answer: 48</strong></p><h4>Example 19</h4><p>Independent samples A: 17, 19, 21, 54, 56, 64; B: 35, 37, 49, 68, 76 (no ties). Find U_A.</p><p>Combined ranks for A: 1, 2, 3, 7, 8, 9; R_A=30; U_A=30−6(6+1)/2=9.</p><p><strong>Answer: 9</strong></p><h4>Example 20</h4><p>G_X(t)=c(1+3t+7t²). Find c.</p><p>G_X(1)=c·11=1; c=1/11=0.090909.</p><p><strong>Answer: 0.090909</strong></p><h4>Example 21</h4><p>G_X(t)=(7+3t+2t²)/12. Find E(X).</p><p>G′(1)=(3+2·2)/12=0.58333; G″(1)=2·2/12=0.33333; Var=0.33333+0.58333−(0.58333)²≈0.57639.</p><p><strong>Answer: 0.58333</strong></p><h4>Example 22</h4><p>Independent X,Y with G_X(t)=(8+5t+3t²)/16, G_Y(t)=0.25+0.75t. Find P(X+Y=1).</p><p>Multiply the two PGFs; coefficients in ascending order: 0.125, 0.45312, 0.28125, 0.14062. Coefficient of t^1=0.45312.</p><p><strong>Answer: 0.45312</strong></p><h4>Example 23</h4><p>Three independent Poisson variables have rates 9, 7, 4. Find P(S=1).</p><p>Product PGF is exp(20(t−1)); sum~Poisson(20); e^(−20)·20^1/1!=4.1223e-08.</p><p><strong>Answer: 4.1223e-08</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>A density can exceed 1; an interval probability cannot. Set the density to zero outside the support.</li><li>Use the correct piecewise branch; do not integrate beyond the support as though the density continued.</li><li>In general E[g(X)] is not g(E[X]).</li><li>The Jacobian uses the derivative of the inverse, with absolute value.</li><li>For a two-tailed test, split α between both tails.</li><li>Do not pool standard deviations directly; pool variances.</li><li>Use the SD of differences, not the two separate SDs.</li><li>Use s/√n, not s; the critical value depends on degrees of freedom.</li><li>A confidence interval containing zero does not prove equality.</li><li>The χ² test rejects in the upper tail; do not claim that non-rejection proves the model.</li><li>Check expected counts, not observed counts; use the combined categories to determine df.</li><li>Do not substitute a density height for an interval probability.</li><li>Association is not causation. Use expected counts and check adequacy of the approximation.</li><li>Non-parametric does not mean assumption-free.</li><li>Use the number of nonzero signs, not the original sample size.</li><li>Rank absolute differences, not signed differences; standard exact tables usually assume no ties.</li><li>A paired sign test uses pairs, not the total number of measurements.</li><li>Remove zeros before ranking; preserve pairing.</li><li>Do not use the signed-rank test on unrelated samples.</li><li>The coefficient of t^k is P(X=k), not G(k).</li><li>Remember the +G′(1) term in the variance.</li><li>Multiply generating functions, not add them; independence matters.</li><li>Pairwise independence alone does not justify the general product formula.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>跨章节复习 2</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>8.1 概率密度函数</h4><p>概率密度非负，且在支撑集上的积分为 1。概率是曲线下的面积，而非曲线高度；连续变量在单点的概率为零。</p><h4>8.2 累积分布函数</h4><p>CDF 表示 x 左侧的概率，单调不减，取值从 0 到 1；对连续密度积分得到 CDF，解 F(x)=p 得分位数。</p><h4>8.3 计算连续随机变量的 E(g(X))</h4><p>求变换后随机变量的期望时，用原密度对 g(x) 加权积分，无需求新密度；方差为二阶原点矩减去均值的平方。</p><h4>8.4 求 Y = g(X) 的概率密度与累积分布函数</h4><p>单调变换先确定 Y 的支撑集，再把 F_Y(y) 转化成关于 X 的事件，最后求导。递减变换需反转不等号；非单调变换需合并各逆分支。</p><h4>9.1 t 分布</h4><p>独立正态样本、总体方差未知时，以样本标准差标准化样本均值，在原假设下得到自由度 n−1 的 t 统计量。t 分布对称，尾部比正态分布更厚。</p><h4>9.2 关于均值差的假设检验</h4><p>两个独立正态总体的方差未知但相等时，合并样本方差；原假设均值相等时，标准化均值差服从 t 分布。若等方差假设不合理，不宜使用合并方差法。</p><h4>9.3 配对 t 检验</h4><p>对于配对测量，先计算每对差值，再对差值作单样本 t 检验。精确小样本检验要求各对差值独立且服从正态分布。</p><h4>9.4 小样本均值的置信区间</h4><p>独立正态样本且总体标准差未知时，双侧 t 置信区间由样本均值、标准误与临界值构成。置信水平表示方法的长期覆盖率，而非观测区间后给固定参数赋予概率。</p><h4>9.5 均值差的置信区间</h4><p>独立正态样本、总体方差未知但相等时，用合并 t 区间估计总体均值差；若为配对数据，应改用差值的单样本区间。</p><h4>10.1 建立假设</h4><p>拟合优度检验的原假设指定一个分布，备择假设为分布不符合该模型；关联性检验原假设为独立。Pearson 统计量比较观测与期望频数，值大表示拟合较差。</p><h4>10.2 离散分布的拟合优度检验</h4><p>将各模型概率乘样本容量得到期望频数；必要时合并期望频数过小的类别，自由度为合并后的类别数减 1 再减去由样本估计的参数数。</p><h4>10.3 连续分布的拟合优度检验</h4><p>将观测值划分为覆盖全部支撑集的区间；利用 CDF 差计算模型概率，包括两端尾区间。使用相同 Pearson 统计量及自由度修正。</p><h4>10.4 列联表的关联性检验</h4><p>独立假设下，单元格的期望频数为行合计乘列合计除以总数。使用 Pearson 统计量比较观测表和期望表。</p><h4>11.1 非参数检验</h4><p>非参数检验减少对特定总体分布的依赖。符号检验使用方向，符号秩检验还利用大小的秩，秩和检验比较独立样本。仍需满足相应抽样假设。</p><h4>11.2 单样本符号检验</h4><p>检验连续总体的指定中位数时，将每个观测值与假设中位数比较，剔除相等项；在正负符号等概率的原假设下，正号数服从精确二项分布。</p><h4>11.3 单样本 Wilcoxon 符号秩检验</h4><p>对关于假设中心对称的连续分布，减去中心，剔除零差，按绝对差排序（并列取平均秩），分别求正负秩和。原假设下给定差值大小时正负符号等概率。</p><h4>11.4 配对样本符号检验</h4><p>配对观测先计算每一对差值，剔除零差，统计正差个数；在正负等概率的原假设下使用二项模型。</p><h4>11.5 Wilcoxon 配对符号秩检验</h4><p>计算配对差值并对其实施符号秩检验。原假设针对对称差值分布的中心，而非两个样本各自的中位数。</p><h4>11.6 Wilcoxon 秩和检验</h4><p>合并两个独立样本，从小到大排序，求其中一组的秩和。相同连续分布的原假设下组标签可交换；分布形状相似时可解释为位置差异。</p><h4>12.1 概率生成函数</h4><p>对于非负整数值随机变量，PGF 将各概率编码为 t 的幂的系数，且 t=1 时函数值为 1。有限分布的 PGF 是多项式。</p><h4>12.2 利用概率生成函数求期望与方差</h4><p>对 PGF 求导并在 1 处取值。二阶导数给出二阶阶乘矩，并非普通二阶矩；相应矩需存在且有限。</p><h4>12.3 独立随机变量之和</h4><p>对于独立的非负整数值随机变量 X 和 Y，和的 PGF 为各自 PGF 的乘积，乘积系数即卷积概率。</p><h4>12.4 三个或更多随机变量</h4><p>多个相互独立变量的 PGF 相乘。n 次独立同分布 Bernoulli 试验给出 (1−p+pt)^n，即二项分布 PGF；独立 Poisson 变量的参数可相加。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>8.1</b> \\(f(x)\\ge0,\\quad \\int_{-\\infty}^{\\infty} f(x)\\,dx=1,\\quad P(a<X<b)=\\int_a^b f(x)\\,dx\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>8.2</b> \\(F(x)=P(X\\le x)=\\int_{-\\infty}^x f(u)du,\\quad f(x)=F\\prime(x),\\quad P(a<X<b)=F(b)-F(a)\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>8.3</b> \\(E[g(X)]=\\int g(x)f(x)dx,\\quad \\operatorname{Var}(X)=E(X^2)-[E(X)]^2\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>8.4</b> \\(F_Y(y)=P(g(X)\\le y),\\quad f_Y(y)=f_X(g^{-1}(y))\\left|\\frac{d}{dy}g^{-1}(y)\\right|\\) (monotone / 单调)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.1</b> \\(T=\\frac{\\bar X-\\mu_0}{S/\\sqrt n}\\sim t_{n-1},\\quad S^2=\\frac{\\sum(x_i-\\bar x)^2}{n-1}\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.2</b> \\(s_p^2=\\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2},\\quad t=\\frac{\\bar x_1-\\bar x_2}{s_p\\sqrt{1/n_1+1/n_2}},\\quad \\nu=n_1+n_2-2\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.3</b> \\(d_i=x_i-y_i,\\quad t=\\frac{\\bar d-\\mu_{d,0}}{s_d/\\sqrt n},\\quad \\nu=n-1\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.4</b> \\(\\bar x\\pm t_{1-\\alpha/2,n-1}\\frac{s}{\\sqrt n}\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.5</b> \\((\\bar x_1-\\bar x_2)\\pm t_{1-\\alpha/2,\\nu}s_p\\sqrt{1/n_1+1/n_2}\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>10.1</b> \\(H_0:\\ p_i=p_{i,0}\\ (\\text{all }i),\\quad \\chi^2=\\sum_i\\frac{(O_i-E_i)^2}{E_i}\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>10.2</b> \\(E_i=Np_i,\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>10.3</b> \\(E_i=N[F(b_i)-F(a_i)],\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>10.4</b> \\(E_{ij}=\\frac{R_i C_j}{N},\\quad \\chi^2=\\sum_{ij}\\frac{(O_{ij}-E_{ij})^2}{E_{ij}},\\quad \\nu=(r-1)(c-1)\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.1</b> \\(S=\\#\\{d_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,1/2)\\) (sign test / 符号检验)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.2</b> \\(S\\sim\\operatorname{Bin}(n,0.5),\\quad p_{2}=\\min(1,2P(S\\le\\min(s,n-s)))\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.3</b> \\(W^+=\\sum_{d_i>0}r_i,\\quad W^-=\\sum_{d_i<0}r_i,\\quad W^++W^-=n(n+1)/2\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.4</b> \\(D_i=X_i-Y_i,\\quad S=\\#\\{D_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,0.5)\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.5</b> \\(D_i=X_i-Y_i,\\quad r_i=\\operatorname{rank}(|D_i|),\\quad W=\\min(W^+,W^-)\\) (two-sided / 双侧)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.6</b> \\(R_A=\\sum_{i\\in A}r_i,\\quad U_A=R_A-n_A(n_A+1)/2,\\quad U_A+U_B=n_A n_B\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>12.1</b> \\(G_X(t)=E(t^X)=\\sum_{k\\ge0}P(X=k)t^k,\\quad G_X(1)=1\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>12.2</b> \\(E(X)=G\\prime(1),\\quad E[X(X-1)]=G\\prime\\prime(1),\\quad \\operatorname{Var}(X)=G\\prime\\prime(1)+G\\prime(1)-[G\\prime(1)]^2\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>12.3</b> \\(G_{X+Y}(t)=G_X(t)G_Y(t),\\quad P(X+Y=k)=\\sum_j P(X=j)P(Y=k-j)\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>12.4</b> \\(G_{\\sum X_i}(t)=\\prod_i G_{X_i}(t),\\quad G_{\\operatorname{Bin}(n,p)}(t)=(1-p+pt)^n,\\quad G_{\\operatorname{Pois}(\\lambda)}(t)=e^{\\lambda(t-1)}\\)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>在 0≤x≤4 上 f(x)=kx^1，其他位置为 0。 求 P(1&lt;X&lt;2)。</p><p>k=0.125。积分得 (2^2−1^2)/4^2=0.1875。</p><p><strong>答案：0.1875</strong></p><h4>例题 2</h4><p>0≤x≤9 时 F(x)=(x/9)^4，左侧为 0，右侧为 1。 求 x=6 处的密度。</p><p>求导：f(x)=4x^3/9^4；代入 6 得 0.13169。</p><p><strong>答案：0.13169</strong></p><h4>例题 3</h4><p>X 的密度为 f(x)=3x^2/3^3，支撑集 [0,3]。 求 E(X^2)。</p><p>积分 x^2f(x)：(3)·3^2/(5)=5.4。</p><p><strong>答案：5.4</strong></p><h4>例题 4</h4><p>X 在 [0,3] 上均匀分布，Y=X^3。 求 F_Y(1)。</p><p>P(Y≤1)=P(X≤1)=1/3=0.33333。</p><p><strong>答案：0.33333</strong></p><h4>例题 5</h4><p>独立正态样本 n=17，样本均值=17，s=7（总体标准差未知）。 H₀: μ=20，H₁: μ≠20，求双侧 p 值。</p><p>t=-1.767，ν=16。p=2P(T≥|-1.767|)=0.096286。</p><p><strong>答案：0.096286</strong></p><h4>例题 6</h4><p>独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(16,21,2)，(n₂,x̄₂,s₂)=(7,20,8)。 求合并方差。</p><p>ν=21；sₚ²=[15·2²+6·8²]/21=21.143；标准误=2.0837。</p><p><strong>答案：21.143</strong></p><h4>例题 7</h4><p>各对差值独立且服从正态分布（后−前）：1, 8, 5, 0, -4, 9, 3。 检验差值总体均值为零，求 t 统计量。</p><p>差值均值=3.1429，s_d=4.5981，ν=6；t=d̄/(s_d/√7)=1.8084。</p><p><strong>答案：1.8084</strong></p><h4>例题 8</h4><p>独立正态样本 n=17，样本均值=21，s=8（总体标准差未知）。 求 95% 双侧置信区间的上限。</p><p>ν=16，t*=2.1199，标准误=1.9403。区间为 21±4.1132=(16.887, 25.113)。</p><p><strong>答案：25.113</strong></p><h4>例题 9</h4><p>独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(13,22,5)，(n₂,x̄₂,s₂)=(7,20,4)。 求 μ₁−μ₂ 的 98% 置信区间半宽。</p><p>ν=18；sₚ²=[12·5²+6·4²]/18=22；标准误=2.1989。 t*=2.5524；区间=2±5.6124=(-3.6124, 7.6124)。</p><p><strong>答案：5.6124</strong></p><h4>例题 10</h4><p>模型指定 3 个等概率类别，无估计参数。N=60，观测频数：17, 21, 22。 求 Pearson χ²。</p><p>H₀ 下各期望频数为 60/3=20；χ²=Σ(O−20)²/20=0.7，df=2。</p><p><strong>答案：0.7</strong></p><h4>例题 11</h4><p>将均匀 4 面骰掷 80 次，各面频数为 24, 21, 14, 21。 求渐近右尾 p 值。</p><p>H₀ 下各期望频数为 80/4=20；χ²=Σ(O−20)²/20=2.7，df=3。 p=P(χ²_df≥2.7)=0.44023。</p><p><strong>答案：0.44023</strong></p><h4>例题 12</h4><p>指定 N(0,1) 模型，对 N=120 个观测按分界点 -1, 0, 1 分组，包含两侧无限尾区间。 观测频数：23, 42, 42, 13。 求第 2 组的期望频数。</p><p>模型概率：0.15866, 0.34134, 0.34134, 0.15866。乘以 N=120 得期望频数 (19.039, 40.961, 40.961, 19.039)；χ²=Σ(O−E)²/E=2.7922，自由度=3。</p><p><strong>答案：40.961</strong></p><h4>例题 13</h4><p>观测 2×2 列联表（第 1 行：29, 24；第 2 行：13, 34）。 求 Pearson χ²（不作连续性修正）。</p><p>行合计 53, 47，列合计 42, 58，总计 100。期望表：[22.26, 30.74；19.74, 27.26]。χ²=7.4863。</p><p><strong>答案：7.4863</strong></p><h4>例题 14</h4><p>配对观测，差值对称；使用绝对差的秩。 应使用哪种检验？（情境 54）</p><p>根据抽样结构及使用的信息，选择配对符号秩检验。</p><p><strong>答案：配对符号秩检验</strong></p><h4>例题 15</h4><p>观测值：24, 18, 31, 30, 11, 23, 6, 7, 19, 32, 27, 20, 25, 14, 28。检验中位数为 20。 求有效样本容量。</p><p>剔除零差：n=14；正号=8，负号=6。原假设下 S~Bin(14,0.5)。</p><p><strong>答案：14</strong></p><h4>例题 16</h4><p>观测值：-15, -12, -14, 39, 4, 18, 11, 40, 19。检验对称中心 20。 求 min(W⁺,W⁻)。</p><p>绝对差升序为 1, 2, 9, 16, 19, 20, 32, 34, 35；依次赋秩 1 至 9。正秩和=11，负秩和=34，总和=45。</p><p><strong>答案：11</strong></p><h4>例题 17</h4><p>配对差值（后−前）：-2, 0, 7, -8, 4, -3, 6, 9, 5, 1。检验差值中位数为 0。 求精确双侧符号检验 p 值。</p><p>剔除零差：n=9；正号=6，负号=3。原假设下 S~Bin(9,0.5)。 p=min(1,2P(S≤3))=0.50781。</p><p><strong>答案：0.50781</strong></p><h4>例题 18</h4><p>配对差值（后−前）：-10, -26, 46, -29, -40, 1, -11, 42, -13, 5, 37, 45, -30。假定差值分布连续且对称。 求正秩和 W⁺。</p><p>绝对差升序为 1, 5, 10, 11, 13, 26, 29, 30, 37, 40, 42, 45, 46；依次赋秩 1 至 13。正秩和=48，负秩和=43，总和=91。</p><p><strong>答案：48</strong></p><h4>例题 19</h4><p>独立样本 A：17, 19, 21, 54, 56, 64；B：35, 37, 49, 68, 76（无并列）。 求 U_A。</p><p>A 的合并秩：1, 2, 3, 7, 8, 9；R_A=30；U_A=30−6(6+1)/2=9。</p><p><strong>答案：9</strong></p><h4>例题 20</h4><p>G_X(t)=c(1+3t+7t²)。求 c。</p><p>G_X(1)=c·11=1，c=1/11=0.090909。</p><p><strong>答案：0.090909</strong></p><h4>例题 21</h4><p>G_X(t)=(7+3t+2t²)/12。求 E(X)。</p><p>G′(1)=0.58333；G″(1)=0.33333；方差=G″(1)+G′(1)−[G′(1)]²=0.57639。</p><p><strong>答案：0.58333</strong></p><h4>例题 22</h4><p>X、Y 独立，G_X(t)=(8+5t+3t²)/16，G_Y(t)=0.25+0.75t。 求 P(X+Y=1)。</p><p>将两个 PGF 相乘；按幂次升序的系数为 0.125, 0.45312, 0.28125, 0.14062。t^1 的系数为 0.45312。</p><p><strong>答案：0.45312</strong></p><h4>例题 23</h4><p>三个独立 Poisson 变量的参数为 9, 7, 4。求 P(S=1)。</p><p>乘积 PGF 为 exp(20(t−1))；和服从 Poisson(20)；概率=4.1223e-08。</p><p><strong>答案：4.1223e-08</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>密度可以大于 1，但区间概率不能；支撑集外密度为零。</li><li>使用正确的分段表达式，不能把支撑集内密度延伸到区间之外。</li><li>一般情况下 E[g(X)] 不等于 g(E[X])。</li><li>雅可比因子是逆函数导数的绝对值。</li><li>双尾检验需将显著性水平 α 分配到两尾。</li><li>不要直接合并标准差，应合并方差。</li><li>使用差值的标准差，而非两组分别的标准差。</li><li>使用 s/√n 而非 s，临界值取决于自由度。</li><li>置信区间包含零并不能证明均值相等。</li><li>卡方检验在右尾拒绝；不拒绝不代表证明模型成立。</li><li>检查期望频数而非观测频数，用合并后的类别数确定自由度。</li><li>不能用概率密度高度代替区间概率。</li><li>关联不等于因果；检查期望频数及近似的适用性。</li><li>非参数并不意味着没有任何假设。</li><li>使用非零符号数，而非原始样本容量。</li><li>对绝对差排序，而非带符号差；标准精确表通常要求无并列。</li><li>配对符号检验的样本单位是配对，而不是测量总次数。</li><li>排序前剔除零差；保持配对关系。</li><li>不要对无配对关系的独立样本使用符号秩检验。</li><li>t^k 的系数是 P(X=k)，而非 G(k)。</li><li>方差公式不可漏掉 +G′(1) 项。</li><li>生成函数应相乘而非相加；独立性至关重要。</li><li>仅两两独立不足以保证一般乘积公式成立。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "cross-02-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "Its integral over all real numbers is 0.",
          "zh": "在实数域的积分为 0。"
        },
        {
          "en": "A valid PDF may exceed 1.",
          "zh": "合法 PDF 的高度可以超过 1。"
        },
        {
          "en": "Its height is always a probability.",
          "zh": "密度高度总是概率。"
        },
        {
          "en": "It can be negative on an interval.",
          "zh": "密度可在区间内为负。"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "A valid PDF may exceed 1. A density is non-negative and integrates to one over its support. Probability is area, not the height of the curve. A continuous variable has zero probability at any individual point.",
        "zh": "合法 PDF 的高度可以超过 1。概率密度非负，且在支撑集上的积分为 1。概率是曲线下的面积，而非曲线高度；连续变量在单点的概率为零。"
      }
    },
    {
      "id": "cross-02-q02",
      "question": {
        "en": "F(x)=(x/6)^3 for 0≤x≤6, with F=0 below and F=1 above. Find F(3).",
        "zh": "0≤x≤6 时 F(x)=(x/6)^3，左侧为 0，右侧为 1。 求 F(3)。"
      },
      "options": [
        {
          "en": "0.125",
          "zh": "0.125"
        },
        {
          "en": "0.41375",
          "zh": "0.41375"
        },
        {
          "en": "0.09375",
          "zh": "0.09375"
        },
        {
          "en": "0.0625",
          "zh": "0.0625"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Substitute x=3: (3/6)^3=0.125.",
        "zh": "代入 x=3：(3/6)^3=0.125。"
      }
    },
    {
      "id": "cross-02-q03",
      "question": {
        "en": "X has density f(x)=4x^3/4^4 on [0,4]. Find Var(X).",
        "zh": "X 的密度为 f(x)=4x^3/4^4，支撑集 [0,4]。 求 Var(X)。"
      },
      "options": [
        {
          "en": "0.32",
          "zh": "0.32"
        },
        {
          "en": "0.61587",
          "zh": "0.61587"
        },
        {
          "en": "0.42667",
          "zh": "0.42667"
        },
        {
          "en": "0.21333",
          "zh": "0.21333"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "E(X)=3.2; E(X²)=10.667; subtract the square of the mean: 0.42667.",
        "zh": "E(X)=3.2，E(X²)=10.667；减去均值平方得 0.42667。"
      }
    },
    {
      "id": "cross-02-q04",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "F_Y(y)=f_X(y) always.",
          "zh": "总有 F_Y(y)=f_X(y)。"
        },
        {
          "en": "For a decreasing transformation, the inequality reverses.",
          "zh": "递减变换会反转不等号。"
        },
        {
          "en": "Y always has the same support as X.",
          "zh": "Y 与 X 总有相同支撑集。"
        },
        {
          "en": "The Jacobian can be negative.",
          "zh": "雅可比因子可以为负。"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "For a decreasing transformation, the inequality reverses. For a monotone transformation first find the support of Y, express F_Y(y) as an event involving X, and differentiate. For a decreasing transformation reverse the inequality; for a non-monotone map combine all inverse branches.",
        "zh": "递减变换会反转不等号。单调变换先确定 Y 的支撑集，再把 F_Y(y) 转化成关于 X 的事件，最后求导。递减变换需反转不等号；非单调变换需合并各逆分支。"
      }
    },
    {
      "id": "cross-02-q05",
      "question": {
        "en": "An independent normal sample has n=7, mean=17, s=2 (population SD unknown). Find the degrees of freedom.",
        "zh": "独立正态样本 n=7，样本均值=17，s=2（总体标准差未知）。 求自由度。"
      },
      "options": [
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "8",
          "zh": "8"
        },
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "7",
          "zh": "7"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "ν=n−1=7−1=6.",
        "zh": "ν=n−1=7−1=6。"
      }
    },
    {
      "id": "cross-02-q06",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(7,22,5), (n₂,x̄₂,s₂)=(8,20,2). For H₀: μ₁=μ₂, find t.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(7,22,5)，(n₂,x̄₂,s₂)=(8,20,2)。 H₀: μ₁=μ₂，求 t。"
      },
      "options": [
        {
          "en": "1.5665",
          "zh": "1.5665"
        },
        {
          "en": "1.0443",
          "zh": "1.0443"
        },
        {
          "en": "1.3054",
          "zh": "1.3054"
        },
        {
          "en": "0.78323",
          "zh": "0.78323"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "ν=13; sₚ²=[6·5²+7·2²]/13=13.692; SE=1.9151. t=2/1.9151≈1.0443.",
        "zh": "ν=13；sₚ²=[6·5²+7·2²]/13=13.692；标准误=1.9151。 t≈1.0443。"
      }
    },
    {
      "id": "cross-02-q07",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "Use n₁+n₂−2 degrees of freedom.",
          "zh": "使用 n₁+n₂−2 个自由度。"
        },
        {
          "en": "A paired test uses within-pair differences.",
          "zh": "配对检验使用每对的差值。"
        },
        {
          "en": "A paired test ignores matching.",
          "zh": "配对检验忽略配对关系。"
        },
        {
          "en": "The two sample SDs must be equal.",
          "zh": "两组样本标准差必须相等。"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "A paired test uses within-pair differences. For paired measurements compute within-pair differences, then perform a one-sample t test on the differences. The differences must be independent across pairs and normally distributed for the exact small-sample test.",
        "zh": "配对检验使用每对的差值。对于配对测量，先计算每对差值，再对差值作单样本 t 检验。精确小样本检验要求各对差值独立且服从正态分布。"
      }
    },
    {
      "id": "cross-02-q08",
      "question": {
        "en": "An independent normal sample has n=16, mean=17, s=3 (population SD unknown). Find the half-width of a 90% two-sided CI.",
        "zh": "独立正态样本 n=16，样本均值=17，s=3（总体标准差未知）。 求 90% 双侧置信区间的半宽。"
      },
      "options": [
        {
          "en": "1.3148",
          "zh": "1.3148"
        },
        {
          "en": "1.9722",
          "zh": "1.9722"
        },
        {
          "en": "0.9861",
          "zh": "0.9861"
        },
        {
          "en": "1.6435",
          "zh": "1.6435"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "ν=15; t*=1.7531; SE=3/√16=0.75. CI = 17±1.3148 = (15.685, 18.315).",
        "zh": "ν=15，t*=1.7531，标准误=0.75。区间为 17±1.3148=(15.685, 18.315)。"
      }
    },
    {
      "id": "cross-02-q09",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(11,21,8), (n₂,x̄₂,s₂)=(10,20,4). Find the lower endpoint of the 90% CI for μ₁−μ₂.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(11,21,8)，(n₂,x̄₂,s₂)=(10,20,4)。 求 μ₁−μ₂ 的 90% 置信区间下限。"
      },
      "options": [
        {
          "en": "-4.8164",
          "zh": "-4.8164"
        },
        {
          "en": "-3.8531",
          "zh": "-3.8531"
        },
        {
          "en": "-1.9265",
          "zh": "-1.9265"
        },
        {
          "en": "-2.8898",
          "zh": "-2.8898"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "ν=19; sₚ²=[10·8²+9·4²]/19=41.263; SE=2.8067. t*=1.7291; CI=1±4.8531=(-3.8531, 5.8531).",
        "zh": "ν=19；sₚ²=[10·8²+9·4²]/19=41.263；标准误=2.8067。 t*=1.7291；区间=1±4.8531=(-3.8531, 5.8531)。"
      }
    },
    {
      "id": "cross-02-q10",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "H₀ requires observed and expected counts to be identical.",
          "zh": "H₀ 要求观测频数与期望频数完全相同。"
        },
        {
          "en": "Large Pearson χ² values count against H₀.",
          "zh": "较大的 Pearson χ² 值提供反对 H₀ 的证据。"
        },
        {
          "en": "Reject only in the lower tail.",
          "zh": "仅在左尾拒绝。"
        },
        {
          "en": "χ² is negative when fit is poor.",
          "zh": "拟合差时 χ² 为负。"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Large Pearson χ² values count against H₀. A goodness-of-fit null specifies a proposed distribution; the alternative is that the distribution is not the proposed one. For association, the null asserts independence. Pearson’s statistic compares observed and expected counts; large values indicate poor fit.",
        "zh": "较大的 Pearson χ² 值提供反对 H₀ 的证据。拟合优度检验的原假设指定一个分布，备择假设为分布不符合该模型；关联性检验原假设为独立。Pearson 统计量比较观测与期望频数，值大表示拟合较差。"
      }
    },
    {
      "id": "cross-02-q11",
      "question": {
        "en": "A specified Bin(3,0.5) model has N=200 independent observations for X=0,1,2,3. Observed counts: 23, 78, 71, 28. Find expected count in category 4.",
        "zh": "指定 Bin(3,0.5) 模型，N=200 个独立观测，对应 X=0,1,2,3。 观测频数：23, 78, 71, 28。 求第 4 组的期望频数。"
      },
      "options": [
        {
          "en": "33",
          "zh": "33"
        },
        {
          "en": "29",
          "zh": "29"
        },
        {
          "en": "21",
          "zh": "21"
        },
        {
          "en": "25",
          "zh": "25"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Model probabilities: 0.125, 0.375, 0.375, 0.125. Multiply by N=200: E=(25, 75, 75, 25). χ²=Σ(O−E)²/E=0.85333; df=3.",
        "zh": "模型概率：0.125, 0.375, 0.375, 0.125。乘以 N=200 得期望频数 (25, 75, 75, 25)；χ²=Σ(O−E)²/E=0.85333，自由度=3。"
      }
    },
    {
      "id": "cross-02-q12",
      "question": {
        "en": "A specified continuous model partitions its support into 4 intervals of equal probability 1/4. N=80; counts: 27, 16, 27, 10. Find Pearson χ².",
        "zh": "指定连续分布模型将支撑集划分成 4 个等概率区间，每段概率为 1/4。N=80，观测频数：27, 16, 27, 10。 求 Pearson χ²。"
      },
      "options": [
        {
          "en": "16.05",
          "zh": "16.05"
        },
        {
          "en": "8.025",
          "zh": "8.025"
        },
        {
          "en": "13.375",
          "zh": "13.375"
        },
        {
          "en": "10.7",
          "zh": "10.7"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Under H₀ each expected count is 80/4=20; χ²=Σ(O−20)²/20=10.7, df=3.",
        "zh": "H₀ 下各期望频数为 80/4=20；χ²=Σ(O−20)²/20=10.7，df=3。"
      }
    },
    {
      "id": "cross-02-q13",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "Independence implies every cell has the same expected count.",
          "zh": "独立意味着每个格子的期望频数相同。"
        },
        {
          "en": "Degrees of freedom always equal rc.",
          "zh": "自由度总等于 rc。"
        },
        {
          "en": "Association establishes causality.",
          "zh": "关联可以证明因果。"
        },
        {
          "en": "The null hypothesis states independence.",
          "zh": "原假设为独立。"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The null hypothesis states independence. Under independence, the expected count in a cell is row total times column total divided by grand total. Compare the observed and expected tables with Pearson’s statistic.",
        "zh": "原假设为独立。独立假设下，单元格的期望频数为行合计乘列合计除以总数。使用 Pearson 统计量比较观测表和期望表。"
      }
    },
    {
      "id": "cross-02-q14",
      "question": {
        "en": "Two independent samples; compare ranks in pooled data. Which test? (Study 19)",
        "zh": "两个独立样本，比较合并数据中的秩。 应使用哪种检验？（情境 19）"
      },
      "options": [
        {
          "en": "Single-sample sign test",
          "zh": "单样本符号检验"
        },
        {
          "en": "Single-sample signed-rank test",
          "zh": "单样本符号秩检验"
        },
        {
          "en": "Rank-sum test",
          "zh": "秩和检验"
        },
        {
          "en": "Matched-pairs signed-rank test",
          "zh": "配对符号秩检验"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The sampling structure and information used identify the Rank-sum test.",
        "zh": "根据抽样结构及使用的信息，选择秩和检验。"
      }
    },
    {
      "id": "cross-02-q15",
      "question": {
        "en": "Observations: 15, 19, 22, 14, 16, 23, 27, 20, 28. Test median 20. Find the positive sign count.",
        "zh": "观测值：15, 19, 22, 14, 16, 23, 27, 20, 28。检验中位数为 20。 求正号个数。"
      },
      "options": [
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "4",
          "zh": "4"
        },
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "3",
          "zh": "3"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Discard zero differences: n=8; positive signs=4; negative signs=4. Under equal sign probabilities S~Bin(8,0.5).",
        "zh": "剔除零差：n=8；正号=4，负号=4。原假设下 S~Bin(8,0.5)。"
      }
    },
    {
      "id": "cross-02-q16",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "Rank absolute nonzero differences.",
          "zh": "对非零差的绝对值排序。"
        },
        {
          "en": "The sum of positive and negative rank magnitudes is always zero.",
          "zh": "正负秩和的大小之和总为零。"
        },
        {
          "en": "Include zeros as the largest ranks.",
          "zh": "将零差作为最大秩。"
        },
        {
          "en": "Rank signed differences.",
          "zh": "对带符号差排序。"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Rank absolute nonzero differences. For a continuous distribution symmetric about the hypothesised centre, subtract that centre, discard zero differences, rank absolute differences (average ranks for ties), and sum positive and negative ranks. Under the null the signs are equiprobable conditional on magnitudes.",
        "zh": "对非零差的绝对值排序。对关于假设中心对称的连续分布，减去中心，剔除零差，按绝对差排序（并列取平均秩），分别求正负秩和。原假设下给定差值大小时正负符号等概率。"
      }
    },
    {
      "id": "cross-02-q17",
      "question": {
        "en": "Paired differences (after−before): 6, 2, 5, 4, 0, 1, 7, -3. Test zero median difference. Find the effective sample size.",
        "zh": "配对差值（后−前）：6, 2, 5, 4, 0, 1, 7, -3。检验差值中位数为 0。 求有效样本容量。"
      },
      "options": [
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "8",
          "zh": "8"
        },
        {
          "en": "9",
          "zh": "9"
        },
        {
          "en": "7",
          "zh": "7"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Discard zero differences: n=7; positive signs=6; negative signs=1. Under equal sign probabilities S~Bin(7,0.5).",
        "zh": "剔除零差：n=7；正号=6，负号=1。原假设下 S~Bin(7,0.5)。"
      }
    },
    {
      "id": "cross-02-q18",
      "question": {
        "en": "Paired differences (after−before): 16, -30, -1, 10, -8, -18, -38, 35, -23, 15. Assume a symmetric continuous difference distribution. Find min(W⁺,W⁻).",
        "zh": "配对差值（后−前）：16, -30, -1, 10, -8, -18, -38, 35, -23, 15。假定差值分布连续且对称。 求 min(W⁺,W⁻)。"
      },
      "options": [
        {
          "en": "21",
          "zh": "21"
        },
        {
          "en": "27",
          "zh": "27"
        },
        {
          "en": "18",
          "zh": "18"
        },
        {
          "en": "24",
          "zh": "24"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Order the absolute differences: 1, 8, 10, 15, 16, 18, 23, 30, 35, 38; assign ranks 1 through 10. Positive rank sum=21; negative rank sum=34; total=55.",
        "zh": "绝对差升序为 1, 8, 10, 15, 16, 18, 23, 30, 35, 38；依次赋秩 1 至 10。正秩和=21，负秩和=34，总和=55。"
      }
    },
    {
      "id": "cross-02-q19",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "The rank-sum test pools independent groups for ranking.",
          "zh": "秩和检验合并独立样本进行排序。"
        },
        {
          "en": "U_A+U_B=0.",
          "zh": "U_A+U_B=0。"
        },
        {
          "en": "Rank the two groups separately.",
          "zh": "两组分别排序。"
        },
        {
          "en": "Compute arbitrary paired differences.",
          "zh": "任意构造配对差值。"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The rank-sum test pools independent groups for ranking. Pool two independent samples, assign ranks from smallest to largest, and sum ranks for one group. Under identical continuous distributions the group labels are exchangeable. With similar shapes a location-shift interpretation is possible.",
        "zh": "秩和检验合并独立样本进行排序。合并两个独立样本，从小到大排序，求其中一组的秩和。相同连续分布的原假设下组标签可交换；分布形状相似时可解释为位置差异。"
      }
    },
    {
      "id": "cross-02-q20",
      "question": {
        "en": "G_X(t)=(1+7t+4t²)/12. Find P(X=2).",
        "zh": "G_X(t)=(1+7t+4t²)/12. 求 P(X=2)。"
      },
      "options": [
        {
          "en": "0.16667",
          "zh": "0.16667"
        },
        {
          "en": "0.55333",
          "zh": "0.55333"
        },
        {
          "en": "0.25",
          "zh": "0.25"
        },
        {
          "en": "0.33333",
          "zh": "0.33333"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The coefficient of t^2 is 4/12=0.33333.",
        "zh": "t^2 的系数为 4/12=0.33333。"
      }
    },
    {
      "id": "cross-02-q21",
      "question": {
        "en": "G_X(t)=(5+5t+2t²)/12. Find E[X(X−1)].",
        "zh": "G_X(t)=(5+5t+2t²)/12。求 E[X(X−1)]。"
      },
      "options": [
        {
          "en": "0.33333",
          "zh": "0.33333"
        },
        {
          "en": "0.16667",
          "zh": "0.16667"
        },
        {
          "en": "0.25",
          "zh": "0.25"
        },
        {
          "en": "0.55333",
          "zh": "0.55333"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "G′(1)=(5+2·2)/12=0.75; G″(1)=2·2/12=0.33333; Var=0.33333+0.75−(0.75)²≈0.52083.",
        "zh": "G′(1)=0.75；G″(1)=0.33333；方差=G″(1)+G′(1)−[G′(1)]²=0.52083。"
      }
    },
    {
      "id": "cross-02-q22",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "Independence is never relevant.",
          "zh": "独立性永远无关。"
        },
        {
          "en": "Multiply the means to find the mean of a sum.",
          "zh": "求和的均值应将均值相乘。"
        },
        {
          "en": "Add the PGFs of independent sums.",
          "zh": "独立变量之和的 PGF 为各 PGF 相加。"
        },
        {
          "en": "Independent sums have a product PGF.",
          "zh": "独立变量之和具有乘积 PGF。"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Independent sums have a product PGF. For independent nonnegative integer-valued X and Y, the PGF of their sum is the product of the PGFs. Coefficients of the product give the convolution probabilities.",
        "zh": "独立变量之和具有乘积 PGF。对于独立的非负整数值随机变量 X 和 Y，和的 PGF 为各自 PGF 的乘积，乘积系数即卷积概率。"
      }
    },
    {
      "id": "cross-02-q23",
      "question": {
        "en": "9 independent Bernoulli(0.3) variables are added. Find P(S=4).",
        "zh": "9 个相互独立的 Bernoulli(0.3) 变量相加。求 P(S=4)。"
      },
      "options": [
        {
          "en": "0.12865",
          "zh": "0.12865"
        },
        {
          "en": "0.44493",
          "zh": "0.44493"
        },
        {
          "en": "0.17153",
          "zh": "0.17153"
        },
        {
          "en": "0.085765",
          "zh": "0.085765"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "G_S(t)=(0.7+0.3t)^9; coefficient C(9,4)·0.3^4·0.7^5=0.17153.",
        "zh": "G_S(t)=(0.7+0.3t)^9；系数 C(9,4)·0.3^4·0.7^5=0.17153。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. The probability density function",
        "zh": "1. 概率密度函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · cross-02-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · cross-02-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>f(x)=kx^3 on 0≤x≤7, zero elsewhere. Find P(1&lt;X&lt;6).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>在 0≤x≤7 上 f(x)=kx^3，其他位置为 0。 求 P(1&lt;X&lt;6)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(f(x)\\ge0,\\quad \\int_{-\\infty}^{\\infty} f(x)\\,dx=1,\\quad P(a<X<b)=\\int_a^b f(x)\\,dx\\) [1]</p><p><b>(b)</b> k=0.001666. Integrate: (6^4−1^4)/7^4=0.53936. <strong>0.53936</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(f(x)\\ge0,\\quad \\int_{-\\infty}^{\\infty} f(x)\\,dx=1,\\quad P(a<X<b)=\\int_a^b f(x)\\,dx\\) [1]</p><p><b>(b)</b> k=0.001666。积分得 (6^4−1^4)/7^4=0.53936。 <strong>0.53936</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. The cumulative distribution function",
        "zh": "2. 累积分布函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · cross-02-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · cross-02-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>F(x)=(x/4)^4 for 0≤x≤4, with F=0 below and F=1 above. Find the density at x=3.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>0≤x≤4 时 F(x)=(x/4)^4，左侧为 0，右侧为 1。 求 x=3 处的密度。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(F(x)=P(X\\le x)=\\int_{-\\infty}^x f(u)du,\\quad f(x)=F\\prime(x),\\quad P(a<X<b)=F(b)-F(a)\\) [1]</p><p><b>(b)</b> Differentiate: f(x)=4x^3/4^4; substitute 3 to obtain 0.42188. <strong>0.42188</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(F(x)=P(X\\le x)=\\int_{-\\infty}^x f(u)du,\\quad f(x)=F\\prime(x),\\quad P(a<X<b)=F(b)-F(a)\\) [1]</p><p><b>(b)</b> 求导：f(x)=4x^3/4^4；代入 3 得 0.42188。 <strong>0.42188</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. Calculating E(g(X)) for a continuous random variable",
        "zh": "3. 计算连续随机变量的 E(g(X))"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · cross-02-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · cross-02-P3 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>X has density f(x)=3x^2/3^3 on [0,3]. Find E(X^2).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>X 的密度为 f(x)=3x^2/3^3，支撑集 [0,3]。 求 E(X^2)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E[g(X)]=\\int g(x)f(x)dx,\\quad \\operatorname{Var}(X)=E(X^2)-[E(X)]^2\\) [1]</p><p><b>(b)</b> Integrate x^2f(x): (3)·3^2/(5)=5.4. <strong>5.4</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E[g(X)]=\\int g(x)f(x)dx,\\quad \\operatorname{Var}(X)=E(X^2)-[E(X)]^2\\) [1]</p><p><b>(b)</b> 积分 x^2f(x)：(3)·3^2/(5)=5.4。 <strong>5.4</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "4. Finding the probability density function and cumulative distribution function of Y = g(X)",
        "zh": "4. 求 Y = g(X) 的概率密度与累积分布函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · cross-02-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · cross-02-P4 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>X is uniform on [0,8], Y=X^2. Find F_Y(4).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>X 在 [0,8] 上均匀分布，Y=X^2。 求 F_Y(4)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(F_Y(y)=P(g(X)\\le y),\\quad f_Y(y)=f_X(g^{-1}(y))\\left|\\frac{d}{dy}g^{-1}(y)\\right|\\) (monotone / 单调) [1]</p><p><b>(b)</b> P(Y≤4)=P(X≤2)=2/8=0.25. <strong>0.25</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(F_Y(y)=P(g(X)\\le y),\\quad f_Y(y)=f_X(g^{-1}(y))\\left|\\frac{d}{dy}g^{-1}(y)\\right|\\) (monotone / 单调) [1]</p><p><b>(b)</b> P(Y≤4)=P(X≤2)=2/8=0.25。 <strong>0.25</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "5. t-distribution",
        "zh": "5. t 分布"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · cross-02-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · cross-02-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>An independent normal sample has n=11, mean=23, s=7 (population SD unknown). For H₀: μ=20 vs μ≠20, find the two-sided p-value.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立正态样本 n=11，样本均值=23，s=7（总体标准差未知）。 H₀: μ=20，H₁: μ≠20，求双侧 p 值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(T=\\frac{\\bar X-\\mu_0}{S/\\sqrt n}\\sim t_{n-1},\\quad S^2=\\frac{\\sum(x_i-\\bar x)^2}{n-1}\\) [1]</p><p><b>(b)</b> t=1.4214, ν=10. p=2P(T≥|1.4214|)=0.18562. <strong>0.18562</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(T=\\frac{\\bar X-\\mu_0}{S/\\sqrt n}\\sim t_{n-1},\\quad S^2=\\frac{\\sum(x_i-\\bar x)^2}{n-1}\\) [1]</p><p><b>(b)</b> t=1.4214，ν=10。p=2P(T≥|1.4214|)=0.18562。 <strong>0.18562</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "6. Hypothesis tests concerning the difference in means",
        "zh": "6. 关于均值差的假设检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · cross-02-P6 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · cross-02-P6 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(12,17,4), (n₂,x̄₂,s₂)=(11,20,6). Find the pooled variance.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(12,17,4)，(n₂,x̄₂,s₂)=(11,20,6)。 求合并方差。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(s_p^2=\\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2},\\quad t=\\frac{\\bar x_1-\\bar x_2}{s_p\\sqrt{1/n_1+1/n_2}},\\quad \\nu=n_1+n_2-2\\) [1]</p><p><b>(b)</b> ν=21; sₚ²=[11·4²+10·6²]/21=25.524; SE=2.1089. <strong>25.524</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(s_p^2=\\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2},\\quad t=\\frac{\\bar x_1-\\bar x_2}{s_p\\sqrt{1/n_1+1/n_2}},\\quad \\nu=n_1+n_2-2\\) [1]</p><p><b>(b)</b> ν=21；sₚ²=[11·4²+10·6²]/21=25.524；标准误=2.1089。 <strong>25.524</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "7. Paired t-tests",
        "zh": "7. 配对 t 检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · cross-02-P7 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · cross-02-P7 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent normally distributed paired differences (after−before): 6, 7, 10, 7, -2, 5, -4, -2, 3, 1, -4, 4. Find the t statistic for zero mean difference.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>各对差值独立且服从正态分布（后−前）：6, 7, 10, 7, -2, 5, -4, -2, 3, 1, -4, 4。 检验差值总体均值为零，求 t 统计量。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(d_i=x_i-y_i,\\quad t=\\frac{\\bar d-\\mu_{d,0}}{s_d/\\sqrt n},\\quad \\nu=n-1\\) [1]</p><p><b>(b)</b> Mean d=2.5833, s_d=4.7186, ν=11; t=d̄/(s_d/√12)=1.8965. <strong>1.8965</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(d_i=x_i-y_i,\\quad t=\\frac{\\bar d-\\mu_{d,0}}{s_d/\\sqrt n},\\quad \\nu=n-1\\) [1]</p><p><b>(b)</b> 差值均值=2.5833，s_d=4.7186，ν=11；t=d̄/(s_d/√12)=1.8965。 <strong>1.8965</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "8. Confidence intervals for the mean of a small sample",
        "zh": "8. 小样本均值的置信区间"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · cross-02-P8 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · cross-02-P8 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>An independent normal sample has n=12, mean=22, s=8 (population SD unknown). Find the upper endpoint of a 90% two-sided CI.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立正态样本 n=12，样本均值=22，s=8（总体标准差未知）。 求 90% 双侧置信区间的上限。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(\\bar x\\pm t_{1-\\alpha/2,n-1}\\frac{s}{\\sqrt n}\\) [1]</p><p><b>(b)</b> ν=11; t*=1.7959; SE=8/√12=2.3094. CI = 22±4.1474 = (17.853, 26.147). <strong>26.147</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(\\bar x\\pm t_{1-\\alpha/2,n-1}\\frac{s}{\\sqrt n}\\) [1]</p><p><b>(b)</b> ν=11，t*=1.7959，标准误=2.3094。区间为 22±4.1474=(17.853, 26.147)。 <strong>26.147</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "9. Confidence intervals for the difference in means",
        "zh": "9. 均值差的置信区间"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · cross-02-P9 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · cross-02-P9 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(8,23,5), (n₂,x̄₂,s₂)=(16,20,7). Find the half-width of the 98% CI for μ₁−μ₂.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(8,23,5)，(n₂,x̄₂,s₂)=(16,20,7)。 求 μ₁−μ₂ 的 98% 置信区间半宽。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\((\\bar x_1-\\bar x_2)\\pm t_{1-\\alpha/2,\\nu}s_p\\sqrt{1/n_1+1/n_2}\\) [1]</p><p><b>(b)</b> ν=22; sₚ²=[7·5²+15·7²]/22=41.364; SE=2.7849. t*=2.5083; CI=3±6.9854=(-3.9854, 9.9854). <strong>6.9854</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\((\\bar x_1-\\bar x_2)\\pm t_{1-\\alpha/2,\\nu}s_p\\sqrt{1/n_1+1/n_2}\\) [1]</p><p><b>(b)</b> ν=22；sₚ²=[7·5²+15·7²]/22=41.364；标准误=2.7849。 t*=2.5083；区间=3±6.9854=(-3.9854, 9.9854)。 <strong>6.9854</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "10. Forming hypotheses",
        "zh": "10. 建立假设"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · cross-02-P10 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · cross-02-P10 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>A model specifies 5 equally likely categories, with no estimated parameters. N=100, observed counts: 16, 25, 13, 20, 26. Find Pearson χ².</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>模型指定 5 个等概率类别，无估计参数。N=100，观测频数：16, 25, 13, 20, 26。 求 Pearson χ²。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(H_0:\\ p_i=p_{i,0}\\ (\\text{all }i),\\quad \\chi^2=\\sum_i\\frac{(O_i-E_i)^2}{E_i}\\) [1]</p><p><b>(b)</b> Under H₀ each expected count is 100/5=20; χ²=Σ(O−20)²/20=6.3, df=4. <strong>6.3</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(H_0:\\ p_i=p_{i,0}\\ (\\text{all }i),\\quad \\chi^2=\\sum_i\\frac{(O_i-E_i)^2}{E_i}\\) [1]</p><p><b>(b)</b> H₀ 下各期望频数为 100/5=20；χ²=Σ(O−20)²/20=6.3，df=4。 <strong>6.3</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
