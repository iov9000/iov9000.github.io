---
title: Distribution-Matching Imitation Learning
cardSummary: Bootstrap policies from scarce demonstrations by matching expert occupancy with sliced-Wasserstein rewards when low coverage degrades behavioral cloning.
summary: Develops distribution-matching formulations of imitation learning, including sliced-Wasserstein objectives for occupancy matching.
status: Research manuscript
highlight: Remained effective under up to 100× demonstration subsampling on Ant and Humanoid.
date: 2023-09-23
tags:
  - Imitation Learning
  - Optimal Transport
  - Occupancy Matching
links:
  - name: OpenReview
    url: https://openreview.net/forum?id=8rN439jpkT
  - name: 2026 Post-Mortem
    url: /post/exact-dual-swil-postmortem/
math: true
---

## Problem

A policy $\pi$ and expert demonstrations induce occupancy measures $\rho_\pi$ and $\rho_E$. Distribution-matching imitation seeks

$$
\min_\pi d(\rho_\pi,\rho_E).
$$

Adversarial methods usually learn a discriminator between these evolving distributions. That density-ratio problem can be brittle when expert and policy trajectories have little support overlap. Wasserstein distances remain informative in that regime, but full optimal transport is expensive in high-dimensional state–action spaces.

## Claim

We convert sliced-Wasserstein occupancy discrepancies into per-transition rewards suitable for ordinary off-policy reinforcement learning.

## Method

Sliced Wasserstein distance replaces one high-dimensional transport problem with one-dimensional problems along projections $u_1,\ldots,u_K$:

$$
\operatorname{SW}_{U}^{2}(\rho_\pi,\rho_E)
=
\frac{1}{K}\sum_{m=1}^{K}
W_2^2\!\left((u_m)_\#\rho_\pi,(u_m)_\#\rho_E\right).
$$

Each projected problem is solved by sorting and rank-matching samples, giving approximately $O(KN\log N)$ computation for $N$ samples.

We turn the global discrepancy into a local learning signal. For a policy transition $x_t$, define

$$
r(x_t)
=
d(\hat\rho_E,\hat\rho_\pi)
-
d\!\left(\hat\rho_E,
\operatorname{rpl}(\hat\rho_\pi,x_t)\right),
$$

where $\operatorname{rpl}(\hat\rho_\pi,x_t)$ replaces one atom of the empirical policy occupancy measure by $x_t$. The reward is positive when inserting the transition moves the policy distribution closer to the expert distribution.

With fixed projections, the original thesis formulation approximated this with frozen one-dimensional transport residuals (which serve as a heuristic proxy rather than the exact first variation of $-\operatorname{SW}_U^2$, since the monotone transport maps themselves depend on $\rho_\pi$). We also explored learned nonlinear projections to expose discrepancies that random directions miss, then optimized the resulting rewards with Soft Actor-Critic.

## Evidence

We evaluated SWIL on five MuJoCo locomotion tasks using one, four, or ten expert trajectories. With one trajectory, the reported cumulative returns were:

| Environment | SWIL | Expert |
|---|---:|---:|
| Ant | 4,339 | 5,160 |
| HalfCheetah | 7,482 | 8,901 |
| Hopper | 3,585 | 3,607 |
| Humanoid | 5,952 | 6,250 |
| Walker2d | 3,936 | 4,064 |

Across these tasks, SWIL was competitive with the evaluated behavioral-cloning, GAIL, AIRL, DAC, PWIL, and IQ-Learn baselines. It remained effective on Ant and Humanoid after retaining only every twentieth or hundredth expert transition, corresponding to datasets of 50 or 10 transitions.

## Limitations & Failure Modes

The results were not uniform. SWIL approached expert performance on Adroit door opening but was poor and high-variance on FrankaKitchen. It also depended strongly on the downstream RL algorithm: Soft Actor-Critic outperformed the tested PPO and TD3 variants.

The reward changes with the policy occupancy, and learned projections reintroduce a min–max problem. The result is therefore narrower than a general solution to distribution-matching imitation: sliced transport makes an occupancy discrepancy computationally practical and exposes it as a transition-level reward.

## Systems & Scale

<dl class="systems-scale">
  <div>
    <dt>Framework &amp; simulation</dt>
    <dd>CleanRL extension with MuJoCo locomotion, Adroit, and FrankaKitchen benchmarks.</dd>
  </div>
  <div>
    <dt>RL algorithm &amp; training budget</dt>
    <dd>Soft Actor-Critic. The main MuJoCo comparison used one million training steps, five seeds, and ten evaluation rollouts. Training used one, four, or ten expert trajectories.</dd>
  </div>
  <div>
    <dt>Deployment &amp; hardware</dt>
    <dd>Evaluation in simulation across locomotion and manipulation tasks.</dd>
  </div>
  <div>
    <dt>Code &amp; artifacts</dt>
    <dd><a href="https://openreview.net/forum?id=8rN439jpkT">OpenReview</a> · <a href="/uploads/PhD_Thesis_IO.pdf#page=101">Thesis chapter (PDF)</a> · <a href="/publication/ovinnikov-2024-gsw/">Publication and citation</a> · <a href="/post/exact-dual-swil-postmortem/">2026 exact-dual post-mortem</a></dd>
  </div>
</dl>

[Read the 2026 technical post-mortem: replacing heuristic rewards with exact 1D Kantorovich potentials on IsaacLab GPU PPO and RLVR](/post/exact-dual-swil-postmortem/)
