---
title: "Making progress in Physics as a hobbyist"
description: "Trying to find a way to make \"publishable\" physics work"
pubDate: 2026-11-27
tags: ["ai-agents", "photonics", "research"]
draft: false
---

![Text from Nico: "Ian do you think you could publish a paper in a theoretical physics journal by the end of 2026 if you just did that full time starting today"](/personalSite/images/scaling-photonic-limits-1.jpg)

## AI Diffusion into STEM Academia

I was catching up with a friend who went from being SWE -> PhD in mechanical engineering/ applied physics. I told him I was surprised that his group was not leveraging frontier AI agents more as it seemed that the massive gains in pure math research is starting to trickle into phyiscs and adjacent fields, citing this report from [Anthropic](https://www.anthropic.com/research/yes-claude-can-do-nine-loops) where researchers made some physics progress with basically no human input.

## The Experiment

I had some AI agents scour different fields of physics for problem spaces that were computable, unsolved, and could potentially be scaled up by applying best practices from fields I was familiar with. I ended up on the problem of "limits on efficient designs in photonics", basically a niche topic of interest on determining what is the theoretically most efficient chip design to solve various problems. 

## Experimental resources
I spent ~$300 on Runpod credits total and had access to the $200 AI subscriptions that give you seemingly unlimited tokens. The research was done primiarly with Opus 5.5 before Fable 5.2 and Astra 6.2 released, although I did use them to validate the results at the end and to help produce the final paper. They were useful in pruning some of my analysis and making sure the results I stated were accurate.

## 🤖 Why this field seemed relevant

*🤖 marks the parts of this post that an AI wrote: this section and the collapsible sections further down.*

What sold me on this field is that the people in it have written down, in plain words, what they are stuck on. Owen Miller (Yale) and Francesco Monticone (Cornell) put out a [140 page tutorial on fundamental limits in photonics](https://arxiv.org/abs/2605.24738) this year. In it they describe where they want computed bounds to go:

> …for any photonic design problem, there should be a prescriptive, automated way to compute bounds. Just as electromagnetic software increasingly offers automated inverse-design capabilities, one can envision specifying a design space, the set of allowed materials, and the objective of interest, with the software automatically producing an unsurpassable limit.

Then they list what stands in the way, and scale is the first item:

> Three open challenges stand between this vision and routine practice. First, scale: SDP relaxations remain expensive, and the sparsity exploited in Ref. [296] is one step among many needed to reach industrial-scale design problems.

> For a design problem with N degrees of freedom, the computational runtime of standard SDP solver scales as N^3.5 or N^4, which inhibits application at large scale.

An SDP is a semidefinite program, which is the kind of optimization problem these bounds turn into. A runtime of N^3.5 to N^4 means that doubling the size of the design makes the calculation 11 to 16 times more expensive.

"Ref. [296]" in that quote is a [2025 Science Advances paper from Miller's group](https://www.science.org/doi/10.1126/sciadv.adl3237) ([arXiv version](https://arxiv.org/abs/2303.17691)) that made these calculations sparse. In its discussion, that paper asks the concrete version of the same question:

> When will such a method be viable on large two-dimensional 'square' design regions, or on three-dimensional design regions?

So the field has a stated goal and a stated bottleneck, and the bottleneck is how a computation scales. I can't contribute much to the physics. Making a big matrix computation run faster and cheaper is a problem I know how to push on.

<!-- Sources: Miller and Monticone, arXiv 2605.24738 v1, sec. 5.3, about pp. 97 and 102. Gertler, Kuang, Christie, Li, Miller, Sci. Adv. 11, eadl3237 (2025), Discussion. All checked against full text (paper/claims.md A1-A3). -->

## How verifiable is the problem? 

Almost completely verifiable. Not as clean as a Lean proof but this is a classic problem where generating a valid solution is much more expensive than validating correctness. This plays a huge role in a novice/ hobbyist being able to make progress and for AI to "closed loop" aspects of the problem. Some more info here:

<details>
<summary><strong>🤖 How a bound gets checked</strong></summary>

**What a bound claims.** A bound is a statement like "no design in this region can score above 43.624". The region here is a square cut into 78,961 pixels, and each pixel either holds material or is empty. That is far too many designs to try one by one, so the claim has to be proven some other way.

**The solver hands back a proof attempt.** Every real design has to obey a physical constraint at every pixel. The solver looks for a set of weights, about two per pixel, 157,923 in total. Add up the constraints with those weights and you get one large symmetric matrix. If that matrix has no negative eigenvalues, a few lines of algebra show that no design can beat the number. Finding good weights took 67 minutes on a rented GPU. Checking a given set of weights takes 27 seconds on my desktop.

**The check does not trust floating point.** A GPU solver works in ordinary rounded arithmetic, and a matrix that is "positive up to rounding" proves nothing. So a separate program, the certifier, redoes the check from scratch. It reads the problem file and the weights. It factors the matrix in extended precision and carries an explicit bound on every rounding error it makes. It prints a bound only when the worst-case error is smaller than the safety margin. It computes the final number in exact fractions and rounds it up. When it cannot prove the condition, it refuses and prints nothing.

**It refuses in practice.** Twice in this project the certifier rejected every answer a solver had stopped on. The first time the cause was my own mistake: the solver had been run on a slightly different problem from the one in the file. The second refusal, on the largest per-pixel case, has a likely explanation that I have not confirmed. A solver's convergence report does not catch a mistake like the first one. A proof against the file does.

**A second program checks the first.** I had a second checker written in Python from the math alone, without reading the certifier's source. The two share the input files and no code. Where both prove a bound, they print the same number to the last digit. 26 of the 44 result bundles pass both checkers.

**What this covers.** There are three links between the physics and the number:

1. Physics to a discrete model: a 2D grid at 40 points per wavelength. This link is ordinary numerical modelling and is unproven.
2. The model to the problem file. A separate script rebuilds the model with its own code and compares it against the file. That is a floating point comparison, and it passes on 36 of the 44 bundles.
3. The problem file to the bound. This is the proven link.

**Why this mattered so much.** An agent can run a solver all night, and it can also be wrong all night. With a certifier in the loop, a number either comes with a proof or it does not count. I never had to judge a result by reading solver logs or by trusting a summary. This is weaker than a Lean proof, because you still have to trust the certifier's source, the compiler and the machine's arithmetic. Each result ships as a bundle with the inputs, the weights and a script that reruns the checks, so anyone can repeat the 27 second check without a GPU.

</details>

## Results vs the field

Essentially I was able to push beyond the frontier of the field in terms of computable bounds of photonics on a 2d design problem. The previous fully granular result was at 8,400 pixels at most and the previous constrained result was at 57,600 pixels, and I reached 78,961 pixels fully granular and 160,000 constrained by making the calculations done with a GPU. The state that I left the work is basically "Hey if you care enough about this problem to pay for GPUs, you can pretty clearly just rent some GPUs and keep pushing results further".

I wouldn't say that I fully solved the problem of scale in this field but I presented an approach that moves in that direction.

<!-- fig:sizes -->
<figure style="margin: 32px 0;">
<svg role="img" aria-label="Pixels in the largest design region each group reports, in two panels: per-pixel bounds and few-constraint bounds, with this work's bar in each" style="width: 100%; height: auto; display: block;" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 389.90375 240.259375" xmlns="http://www.w3.org/2000/svg" version="1.1">
 <defs>
  <style type="text/css">*{stroke-linejoin: round; stroke-linecap: butt}</style>
 </defs>
 <g id="figure_1">
  <g id="patch_1">
   <path d="M 0 240.259375 
L 389.90375 240.259375 
L 389.90375 0 
L 0 0 
L 0 240.259375 
z
" style="fill: none"/>
  </g>
  <g id="axes_1">
   <g id="patch_2">
    <path d="M 74.54375 117.826672 
L 387.02375 117.826672 
L 387.02375 14.338672 
L 74.54375 14.338672 
L 74.54375 117.826672 
z
" style="fill: none"/>
   </g>
   <g id="matplotlib.axis_1">
    <g id="xtick_1">
     <g id="line2d_1">
      <path d="M 74.54375 117.826672 
L 74.54375 14.338672 
" clip-path="url(#p45a25c8871)" style="fill: none; stroke: var(--border); stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="line2d_2">
      <defs>
       <path id="m93de58e38f" d="M 0 0 
L 0 3.5 
" style="stroke: var(--text-muted); stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#m93de58e38f" x="74.54375" y="117.826672" style="fill: var(--text-muted); stroke: var(--text-muted); stroke-width: 0.8"/>
      </g>
     </g>
    </g>
    <g id="xtick_2">
     <g id="line2d_3">
      <path d="M 158.997804 117.826672 
L 158.997804 14.338672 
" clip-path="url(#p45a25c8871)" style="fill: none; stroke: var(--border); stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="line2d_4">
      <g>
       <use xlink:href="#m93de58e38f" x="158.997804" y="117.826672" style="fill: var(--text-muted); stroke: var(--text-muted); stroke-width: 0.8"/>
      </g>
     </g>
    </g>
    <g id="xtick_3">
     <g id="line2d_5">
      <path d="M 243.451858 117.826672 
L 243.451858 14.338672 
" clip-path="url(#p45a25c8871)" style="fill: none; stroke: var(--border); stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="line2d_6">
      <g>
       <use xlink:href="#m93de58e38f" x="243.451858" y="117.826672" style="fill: var(--text-muted); stroke: var(--text-muted); stroke-width: 0.8"/>
      </g>
     </g>
    </g>
    <g id="xtick_4">
     <g id="line2d_7">
      <path d="M 327.905912 117.826672 
L 327.905912 14.338672 
" clip-path="url(#p45a25c8871)" style="fill: none; stroke: var(--border); stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="line2d_8">
      <g>
       <use xlink:href="#m93de58e38f" x="327.905912" y="117.826672" style="fill: var(--text-muted); stroke: var(--text-muted); stroke-width: 0.8"/>
      </g>
     </g>
    </g>
   </g>
   <g id="matplotlib.axis_2">
    <g id="ytick_1">
     <g id="line2d_9"/>
     <g id="text_1">
      <text style="font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: end; fill: var(--text-primary)" x="71.04375" y="32.541969" transform="rotate(-0 71.04375 32.541969)">Stanford 2022</text>
     </g>
    </g>
    <g id="ytick_2">
     <g id="line2d_10"/>
     <g id="text_2">
      <text style="font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: end; fill: var(--text-primary)" x="71.04375" y="57.181617" transform="rotate(-0 71.04375 57.181617)">DTU 2024</text>
     </g>
    </g>
    <g id="ytick_3">
     <g id="line2d_11"/>
     <g id="text_3">
      <text style="font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: end; fill: var(--text-primary)" x="71.04375" y="81.821969" transform="rotate(-0 71.04375 81.821969)">Yale 2025</text>
     </g>
    </g>
    <g id="ytick_4">
     <g id="line2d_12"/>
     <g id="text_4">
      <text style="font-weight: 700; font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: end; fill: var(--text-primary)" x="71.04375" y="106.461969" transform="rotate(-0 71.04375 106.461969)">This work</text>
     </g>
    </g>
   </g>
   <g id="patch_3">
    <path d="M 74.54375 35.898672 
L 75.219382 35.898672 
L 75.219382 22.346672 
L 74.54375 22.346672 
z
" clip-path="url(#p45a25c8871)" style="fill: #8a94a6"/>
   </g>
   <g id="patch_4">
    <path d="M 74.54375 60.538672 
L 77.666861 60.538672 
L 77.666861 46.986672 
L 74.54375 46.986672 
z
" clip-path="url(#p45a25c8871)" style="fill: #8a94a6"/>
   </g>
   <g id="patch_5">
    <path d="M 74.54375 85.178672 
L 88.732031 85.178672 
L 88.732031 71.626672 
L 74.54375 71.626672 
z
" clip-path="url(#p45a25c8871)" style="fill: #8a94a6"/>
   </g>
   <g id="patch_6">
    <path d="M 74.54375 109.818672 
L 207.915281 109.818672 
L 207.915281 96.266672 
L 74.54375 96.266672 
z
" clip-path="url(#p45a25c8871)" style="fill: #4a8fc7"/>
   </g>
   <g id="patch_7">
    <path d="M 74.54375 117.826672 
L 74.54375 14.338672 
" style="fill: none; stroke: var(--text-muted); stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="patch_8">
    <path d="M 74.54375 117.826672 
L 387.02375 117.826672 
" style="fill: none; stroke: var(--text-muted); stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="text_5">
    <text style="font-size: 8px; font-family: 'DejaVu Sans'; text-anchor: start; fill: var(--text-primary)" x="79.442085" y="31.200797" transform="rotate(-0 79.442085 31.200797)">400</text>
   </g>
   <g id="text_6">
    <text style="font-size: 8px; font-family: 'DejaVu Sans'; text-anchor: start; fill: var(--text-primary)" x="81.889564" y="55.840797" transform="rotate(-0 81.889564 55.840797)">1,849</text>
   </g>
   <g id="text_7">
    <text style="font-size: 8px; font-family: 'DejaVu Sans'; text-anchor: start; fill: var(--text-primary)" x="92.954734" y="80.480797" transform="rotate(-0 92.954734 80.480797)">≤ 8,400</text>
   </g>
   <g id="text_8">
    <text style="font-weight: 700; font-size: 8px; font-family: 'DejaVu Sans'; text-anchor: start; fill: var(--text-primary)" x="212.137984" y="105.120797" transform="rotate(-0 212.137984 105.120797)">78,961</text>
   </g>
   <g id="text_9">
    <text style="font-weight: 700; font-size: 8.5px; font-family: 'DejaVu Sans'; text-anchor: start; fill: var(--text-primary)" x="74.54375" y="9.338672" transform="rotate(-0 74.54375 9.338672)">Per-pixel bounds: every pixel keeps its own constraint</text>
   </g>
  </g>
  <g id="axes_2">
   <g id="patch_9">
    <path d="M 74.54375 208.378672 
L 387.02375 208.378672 
L 387.02375 156.634672 
L 74.54375 156.634672 
L 74.54375 208.378672 
z
" style="fill: none"/>
   </g>
   <g id="matplotlib.axis_3">
    <g id="xtick_5">
     <g id="line2d_13">
      <path d="M 74.54375 208.378672 
L 74.54375 156.634672 
" clip-path="url(#p08b24dac3e)" style="fill: none; stroke: var(--border); stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="line2d_14">
      <g>
       <use xlink:href="#m93de58e38f" x="74.54375" y="208.378672" style="fill: var(--text-muted); stroke: var(--text-muted); stroke-width: 0.8"/>
      </g>
     </g>
     <g id="text_10">
      <text style="font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: middle; fill: var(--text-primary)" x="74.54375" y="222.216562" transform="rotate(-0 74.54375 222.216562)">0</text>
     </g>
    </g>
    <g id="xtick_6">
     <g id="line2d_15">
      <path d="M 158.997804 208.378672 
L 158.997804 156.634672 
" clip-path="url(#p08b24dac3e)" style="fill: none; stroke: var(--border); stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="line2d_16">
      <g>
       <use xlink:href="#m93de58e38f" x="158.997804" y="208.378672" style="fill: var(--text-muted); stroke: var(--text-muted); stroke-width: 0.8"/>
      </g>
     </g>
     <g id="text_11">
      <text style="font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: middle; fill: var(--text-primary)" x="158.997804" y="222.216562" transform="rotate(-0 158.997804 222.216562)">50,000</text>
     </g>
    </g>
    <g id="xtick_7">
     <g id="line2d_17">
      <path d="M 243.451858 208.378672 
L 243.451858 156.634672 
" clip-path="url(#p08b24dac3e)" style="fill: none; stroke: var(--border); stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="line2d_18">
      <g>
       <use xlink:href="#m93de58e38f" x="243.451858" y="208.378672" style="fill: var(--text-muted); stroke: var(--text-muted); stroke-width: 0.8"/>
      </g>
     </g>
     <g id="text_12">
      <text style="font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: middle; fill: var(--text-primary)" x="243.451858" y="222.216562" transform="rotate(-0 243.451858 222.216562)">100,000</text>
     </g>
    </g>
    <g id="xtick_8">
     <g id="line2d_19">
      <path d="M 327.905912 208.378672 
L 327.905912 156.634672 
" clip-path="url(#p08b24dac3e)" style="fill: none; stroke: var(--border); stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="line2d_20">
      <g>
       <use xlink:href="#m93de58e38f" x="327.905912" y="208.378672" style="fill: var(--text-muted); stroke: var(--text-muted); stroke-width: 0.8"/>
      </g>
     </g>
     <g id="text_13">
      <text style="font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: middle; fill: var(--text-primary)" x="327.905912" y="222.216562" transform="rotate(-0 327.905912 222.216562)">150,000</text>
     </g>
    </g>
    <g id="text_14">
     <text style="font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: middle; fill: var(--text-primary)" x="230.78375" y="235.217266" transform="rotate(-0 230.78375 235.217266)">Pixels in the largest design region reported</text>
    </g>
   </g>
   <g id="matplotlib.axis_4">
    <g id="ytick_5">
     <g id="line2d_21"/>
     <g id="text_15">
      <text style="font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: end; fill: var(--text-primary)" x="71.04375" y="174.165969" transform="rotate(-0 71.04375 174.165969)">Princeton 2025</text>
     </g>
    </g>
    <g id="ytick_6">
     <g id="line2d_22"/>
     <g id="text_16">
      <text style="font-weight: 700; font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: end; fill: var(--text-primary)" x="71.04375" y="197.685969" transform="rotate(-0 71.04375 197.685969)">This work</text>
     </g>
    </g>
   </g>
   <g id="patch_10">
    <path d="M 74.54375 177.214672 
L 171.83482 177.214672 
L 171.83482 164.278672 
L 74.54375 164.278672 
z
" clip-path="url(#p08b24dac3e)" style="fill: #8a94a6"/>
   </g>
   <g id="patch_11">
    <path d="M 74.54375 200.734672 
L 344.796723 200.734672 
L 344.796723 187.798672 
L 74.54375 187.798672 
z
" clip-path="url(#p08b24dac3e)" style="fill: #b5651d"/>
   </g>
   <g id="patch_12">
    <path d="M 74.54375 208.378672 
L 74.54375 156.634672 
" style="fill: none; stroke: var(--text-muted); stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="patch_13">
    <path d="M 74.54375 208.378672 
L 387.02375 208.378672 
" style="fill: none; stroke: var(--text-muted); stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="text_17">
    <text style="font-size: 8px; font-family: 'DejaVu Sans'; text-anchor: start; fill: var(--text-primary)" x="176.057523" y="172.824797" transform="rotate(-0 176.057523 172.824797)">57,600</text>
   </g>
   <g id="text_18">
    <text style="font-weight: 700; font-size: 8px; font-family: 'DejaVu Sans'; text-anchor: start; fill: var(--text-primary)" x="349.019426" y="196.344797" transform="rotate(-0 349.019426 196.344797)">160,000</text>
   </g>
   <g id="text_19">
    <text style="font-weight: 700; font-size: 8.5px; font-family: 'DejaVu Sans'; text-anchor: start; fill: var(--text-primary)" x="74.54375" y="151.634672" transform="rotate(-0 74.54375 151.634672)">Few-constraint bounds: the constraints are merged into a few</text>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="p45a25c8871">
   <rect x="74.54375" y="14.338672" width="312.48" height="103.488"/>
  </clipPath>
  <clipPath id="p08b24dac3e">
   <rect x="74.54375" y="156.634672" width="312.48" height="51.744"/>
  </clipPath>
 </defs>
</svg>
</figure>
<!-- /fig:sizes -->

<details>
<summary><strong>🤖 Notes on the chart above: what each bar counts</strong></summary>

**What a bar counts.** Every bar is the number of pixels in the design region, which is the area the optimizer is allowed to fill with material. Compare bars inside one panel. A few-constraint bound is an easier computation than a per-pixel bound of the same size.

**DTU 2024.** Their paper counts 1,849 "design variables". A design variable is one number per pixel that says how much material sits there, so I read this as a pixel count.

**Yale 2025, and why its bar says "≤".** Their paper gives the size of the matrix for the whole simulation, which is 8,400 by 8,400. That count includes the empty space around the lens, so the lens itself has at most 8,400 pixels. Their region is also a strip about 100 wavelengths long and 0.06 thick. A thin strip is a much easier computation than a square with the same number of pixels, and their paper poses large squares as an open question.

**Different devices.** Stanford and DTU bound a mode converter. Yale bounds a lens. Princeton and I bound a light source next to a square. Only the Princeton bar is the same problem as mine.

**My per-pixel bar.** The 78,961 pixel result is on a mirror-symmetric version of Princeton's problem at a higher material loss. On their exact problem my per-pixel bound reaches 14,400 pixels.

**Left out.** Morrison and co-authors (2026) solve a per-pixel problem at larger sizes. Their paper counts size in millions of matrix variables, which I could not convert to pixels, and it uses the answer to start a design without reporting it as a bound.

</details>

<!-- fig:cost -->
<figure style="margin: 32px 0;">
<svg role="img" aria-label="Dollars per bound against the side of the square, for both methods, with projections past the sizes that ran" style="width: 100%; height: auto; display: block;" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 426.268375 250.976703" xmlns="http://www.w3.org/2000/svg" version="1.1">
 <defs>
  <style type="text/css">*{stroke-linejoin: round; stroke-linecap: butt}</style>
 </defs>
 <g id="figure_1">
  <g id="patch_1">
   <path d="M 0 250.976703 
L 426.268375 250.976703 
L 426.268375 0 
L 0 0 
L 0 250.976703 
z
" style="fill: none"/>
  </g>
  <g id="axes_1">
   <g id="patch_2">
    <path d="M 54.372266 219.096 
L 411.492266 219.096 
L 411.492266 2.88 
L 54.372266 2.88 
L 54.372266 219.096 
z
" style="fill: none"/>
   </g>
   <g id="matplotlib.axis_1">
    <g id="xtick_1">
     <g id="line2d_1">
      <path d="M 74.362477 219.096 
L 74.362477 2.88 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke: var(--border); stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="line2d_2">
      <defs>
       <path id="mdb131a9cc6" d="M 0 0 
L 0 3.5 
" style="stroke: var(--text-muted); stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#mdb131a9cc6" x="74.362477" y="219.096" style="fill: var(--text-muted); stroke: var(--text-muted); stroke-width: 0.8"/>
      </g>
     </g>
     <g id="text_1">
      <text style="font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: middle; fill: var(--text-primary)" x="74.362477" y="232.933891" transform="rotate(-0 74.362477 232.933891)">2</text>
     </g>
    </g>
    <g id="xtick_2">
     <g id="line2d_3">
      <path d="M 124.235642 219.096 
L 124.235642 2.88 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke: var(--border); stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="line2d_4">
      <g>
       <use xlink:href="#mdb131a9cc6" x="124.235642" y="219.096" style="fill: var(--text-muted); stroke: var(--text-muted); stroke-width: 0.8"/>
      </g>
     </g>
     <g id="text_2">
      <text style="font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: middle; fill: var(--text-primary)" x="124.235642" y="232.933891" transform="rotate(-0 124.235642 232.933891)">3</text>
     </g>
    </g>
    <g id="xtick_3">
     <g id="line2d_5">
      <path d="M 159.621216 219.096 
L 159.621216 2.88 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke: var(--border); stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="line2d_6">
      <g>
       <use xlink:href="#mdb131a9cc6" x="159.621216" y="219.096" style="fill: var(--text-muted); stroke: var(--text-muted); stroke-width: 0.8"/>
      </g>
     </g>
     <g id="text_3">
      <text style="font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: middle; fill: var(--text-primary)" x="159.621216" y="232.933891" transform="rotate(-0 159.621216 232.933891)">4</text>
     </g>
    </g>
    <g id="xtick_4">
     <g id="line2d_7">
      <path d="M 187.068399 219.096 
L 187.068399 2.88 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke: var(--border); stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="line2d_8">
      <g>
       <use xlink:href="#mdb131a9cc6" x="187.068399" y="219.096" style="fill: var(--text-muted); stroke: var(--text-muted); stroke-width: 0.8"/>
      </g>
     </g>
     <g id="text_4">
      <text style="font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: middle; fill: var(--text-primary)" x="187.068399" y="232.933891" transform="rotate(-0 187.068399 232.933891)">5</text>
     </g>
    </g>
    <g id="xtick_5">
     <g id="line2d_9">
      <path d="M 209.49438 219.096 
L 209.49438 2.88 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke: var(--border); stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="line2d_10">
      <g>
       <use xlink:href="#mdb131a9cc6" x="209.49438" y="219.096" style="fill: var(--text-muted); stroke: var(--text-muted); stroke-width: 0.8"/>
      </g>
     </g>
     <g id="text_5">
      <text style="font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: middle; fill: var(--text-primary)" x="209.49438" y="232.933891" transform="rotate(-0 209.49438 232.933891)">6</text>
     </g>
    </g>
    <g id="xtick_6">
     <g id="line2d_11">
      <path d="M 228.455278 219.096 
L 228.455278 2.88 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke: var(--border); stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="line2d_12">
      <g>
       <use xlink:href="#mdb131a9cc6" x="228.455278" y="219.096" style="fill: var(--text-muted); stroke: var(--text-muted); stroke-width: 0.8"/>
      </g>
     </g>
     <g id="text_6">
      <text style="font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: middle; fill: var(--text-primary)" x="228.455278" y="232.933891" transform="rotate(-0 228.455278 232.933891)">7</text>
     </g>
    </g>
    <g id="xtick_7">
     <g id="line2d_13">
      <path d="M 272.327137 219.096 
L 272.327137 2.88 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke: var(--border); stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="line2d_14">
      <g>
       <use xlink:href="#mdb131a9cc6" x="272.327137" y="219.096" style="fill: var(--text-muted); stroke: var(--text-muted); stroke-width: 0.8"/>
      </g>
     </g>
     <g id="text_7">
      <text style="font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: middle; fill: var(--text-primary)" x="272.327137" y="232.933891" transform="rotate(-0 272.327137 232.933891)">10</text>
     </g>
    </g>
    <g id="xtick_8">
     <g id="line2d_15">
      <path d="M 313.714016 219.096 
L 313.714016 2.88 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke: var(--border); stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="line2d_16">
      <g>
       <use xlink:href="#mdb131a9cc6" x="313.714016" y="219.096" style="fill: var(--text-muted); stroke: var(--text-muted); stroke-width: 0.8"/>
      </g>
     </g>
     <g id="text_8">
      <text style="font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: middle; fill: var(--text-primary)" x="313.714016" y="232.933891" transform="rotate(-0 313.714016 232.933891)">14</text>
     </g>
    </g>
    <g id="xtick_9">
     <g id="line2d_17">
      <path d="M 357.585875 219.096 
L 357.585875 2.88 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke: var(--border); stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="line2d_18">
      <g>
       <use xlink:href="#mdb131a9cc6" x="357.585875" y="219.096" style="fill: var(--text-muted); stroke: var(--text-muted); stroke-width: 0.8"/>
      </g>
     </g>
     <g id="text_9">
      <text style="font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: middle; fill: var(--text-primary)" x="357.585875" y="232.933891" transform="rotate(-0 357.585875 232.933891)">20</text>
     </g>
    </g>
    <g id="text_10">
     <text style="font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: middle; fill: var(--text-primary)" x="232.932266" y="245.934594" transform="rotate(-0 232.932266 245.934594)">Side of the square design region (wavelengths)</text>
    </g>
   </g>
   <g id="matplotlib.axis_2">
    <g id="ytick_1">
     <g id="line2d_19">
      <path d="M 54.372266 214.636832 
L 411.492266 214.636832 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke: var(--border); stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="line2d_20">
      <defs>
       <path id="ma4ea19d4ab" d="M 0 0 
L -3.5 0 
" style="stroke: var(--text-muted); stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#ma4ea19d4ab" x="54.372266" y="214.636832" style="fill: var(--text-muted); stroke: var(--text-muted); stroke-width: 0.8"/>
      </g>
     </g>
     <g id="text_11">
      <text style="font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: end; fill: var(--text-primary)" x="47.372266" y="218.056129" transform="rotate(-0 47.372266 218.056129)">$0.10</text>
     </g>
    </g>
    <g id="ytick_2">
     <g id="line2d_21">
      <path d="M 54.372266 168.623344 
L 411.492266 168.623344 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke: var(--border); stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="line2d_22">
      <g>
       <use xlink:href="#ma4ea19d4ab" x="54.372266" y="168.623344" style="fill: var(--text-muted); stroke: var(--text-muted); stroke-width: 0.8"/>
      </g>
     </g>
     <g id="text_12">
      <text style="font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: end; fill: var(--text-primary)" x="47.372266" y="172.042641" transform="rotate(-0 47.372266 172.042641)">$1</text>
     </g>
    </g>
    <g id="ytick_3">
     <g id="line2d_23">
      <path d="M 54.372266 122.609856 
L 411.492266 122.609856 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke: var(--border); stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="line2d_24">
      <g>
       <use xlink:href="#ma4ea19d4ab" x="54.372266" y="122.609856" style="fill: var(--text-muted); stroke: var(--text-muted); stroke-width: 0.8"/>
      </g>
     </g>
     <g id="text_13">
      <text style="font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: end; fill: var(--text-primary)" x="47.372266" y="126.029153" transform="rotate(-0 47.372266 126.029153)">$10</text>
     </g>
    </g>
    <g id="ytick_4">
     <g id="line2d_25">
      <path d="M 54.372266 76.596368 
L 411.492266 76.596368 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke: var(--border); stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="line2d_26">
      <g>
       <use xlink:href="#ma4ea19d4ab" x="54.372266" y="76.596368" style="fill: var(--text-muted); stroke: var(--text-muted); stroke-width: 0.8"/>
      </g>
     </g>
     <g id="text_14">
      <text style="font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: end; fill: var(--text-primary)" x="47.372266" y="80.015665" transform="rotate(-0 47.372266 80.015665)">$100</text>
     </g>
    </g>
    <g id="ytick_5">
     <g id="line2d_27">
      <path d="M 54.372266 30.58288 
L 411.492266 30.58288 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke: var(--border); stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="line2d_28">
      <g>
       <use xlink:href="#ma4ea19d4ab" x="54.372266" y="30.58288" style="fill: var(--text-muted); stroke: var(--text-muted); stroke-width: 0.8"/>
      </g>
     </g>
     <g id="text_15">
      <text style="font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: end; fill: var(--text-primary)" x="47.372266" y="34.002177" transform="rotate(-0 47.372266 34.002177)">$1,000</text>
     </g>
    </g>
    <g id="text_16">
     <text style="font-size: 9px; font-family: 'DejaVu Sans'; text-anchor: middle; fill: var(--text-primary)" x="9.718594" y="110.988" transform="rotate(-90 9.718594 110.988)">GPU rental for one bound</text>
    </g>
   </g>
   <g id="patch_3">
    <path d="M 54.372266 219.096 
L 272.327137 219.096 
L 272.327137 2.88 
L 54.372266 2.88 
z
" clip-path="url(#p8b739ae7a3)" style="fill: #4a8fc7; opacity: 0.06"/>
   </g>
   <g id="patch_4">
    <path d="M 272.327137 219.096 
L 357.585875 219.096 
L 357.585875 2.88 
L 272.327137 2.88 
z
" clip-path="url(#p8b739ae7a3)" style="fill: var(--text-muted); opacity: 0.08"/>
   </g>
   <g id="line2d_29">
    <path d="M 124.235642 186.884118 
L 159.621216 168.543729 
L 187.068399 151.634435 
L 209.49438 148.700917 
L 228.455278 145.492478 
L 272.327137 129.807254 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke: #b5651d; stroke-width: 1.6; stroke-linecap: square"/>
   </g>
   <g id="line2d_30">
    <path d="M 124.235642 197.141987 
L 124.235642 176.626249 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke: #b5651d; stroke-width: 1.6; stroke-linecap: round"/>
   </g>
   <g id="line2d_31">
    <path d="M 159.621216 178.831379 
L 159.621216 158.256078 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke: #b5651d; stroke-width: 1.6; stroke-linecap: round"/>
   </g>
   <g id="line2d_32">
    <path d="M 228.455278 150.312736 
L 228.455278 140.67222 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke: #b5651d; stroke-width: 1.6; stroke-linecap: round"/>
   </g>
   <g id="line2d_33">
    <path d="M 272.327137 135.831846 
L 272.327137 123.782662 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke: #b5651d; stroke-width: 1.6; stroke-linecap: round"/>
   </g>
   <g id="line2d_34">
    <defs>
     <path id="md4444e8a96" d="M 0 2.5 
C 0.663008 2.5 1.29895 2.236584 1.767767 1.767767 
C 2.236584 1.29895 2.5 0.663008 2.5 0 
C 2.5 -0.663008 2.236584 -1.29895 1.767767 -1.767767 
C 1.29895 -2.236584 0.663008 -2.5 0 -2.5 
C -0.663008 -2.5 -1.29895 -2.236584 -1.767767 -1.767767 
C -2.236584 -1.29895 -2.5 -0.663008 -2.5 0 
C -2.5 0.663008 -2.236584 1.29895 -1.767767 1.767767 
C -1.29895 2.236584 -0.663008 2.5 0 2.5 
z
" style="stroke: var(--bg)"/>
    </defs>
    <g clip-path="url(#p8b739ae7a3)">
     <use xlink:href="#md4444e8a96" x="124.235642" y="186.884118" style="fill: #b5651d; stroke: var(--bg)"/>
     <use xlink:href="#md4444e8a96" x="159.621216" y="168.543729" style="fill: #b5651d; stroke: var(--bg)"/>
     <use xlink:href="#md4444e8a96" x="187.068399" y="151.634435" style="fill: #b5651d; stroke: var(--bg)"/>
     <use xlink:href="#md4444e8a96" x="209.49438" y="148.700917" style="fill: #b5651d; stroke: var(--bg)"/>
     <use xlink:href="#md4444e8a96" x="228.455278" y="145.492478" style="fill: #b5651d; stroke: var(--bg)"/>
     <use xlink:href="#md4444e8a96" x="272.327137" y="129.807254" style="fill: #b5651d; stroke: var(--bg)"/>
    </g>
   </g>
   <g id="line2d_35">
    <path d="M 272.327137 129.807254 
L 357.585875 93.429392 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke-dasharray: 6.4,4.8; stroke-dashoffset: 0; stroke: #b5651d; stroke-width: 1.6"/>
   </g>
   <g id="line2d_36">
    <path d="M 357.585875 97.575388 
L 357.585875 89.283397 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke: #b5651d; stroke-width: 1.6; stroke-linecap: round"/>
   </g>
   <g id="line2d_37">
    <path d="M 74.362477 209.393901 
L 124.235642 191.39312 
L 159.621216 173.846302 
L 187.068399 159.994862 
L 209.49438 149.683286 
L 228.455278 138.700427 
L 272.327137 105.115011 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke: #4a8fc7; stroke-width: 1.6; stroke-linecap: square"/>
   </g>
   <g id="line2d_38">
    <defs>
     <path id="m46340d1c2a" d="M 0 2.5 
C 0.663008 2.5 1.29895 2.236584 1.767767 1.767767 
C 2.236584 1.29895 2.5 0.663008 2.5 0 
C 2.5 -0.663008 2.236584 -1.29895 1.767767 -1.767767 
C 1.29895 -2.236584 0.663008 -2.5 0 -2.5 
C -0.663008 -2.5 -1.29895 -2.236584 -1.767767 -1.767767 
C -2.236584 -1.29895 -2.5 -0.663008 -2.5 0 
C -2.5 0.663008 -2.236584 1.29895 -1.767767 1.767767 
C -1.29895 2.236584 -0.663008 2.5 0 2.5 
z
" style="stroke: var(--bg)"/>
    </defs>
    <g clip-path="url(#p8b739ae7a3)">
     <use xlink:href="#m46340d1c2a" x="74.362477" y="209.393901" style="fill: #4a8fc7; stroke: var(--bg)"/>
     <use xlink:href="#m46340d1c2a" x="124.235642" y="191.39312" style="fill: #4a8fc7; stroke: var(--bg)"/>
     <use xlink:href="#m46340d1c2a" x="159.621216" y="173.846302" style="fill: #4a8fc7; stroke: var(--bg)"/>
     <use xlink:href="#m46340d1c2a" x="187.068399" y="159.994862" style="fill: #4a8fc7; stroke: var(--bg)"/>
     <use xlink:href="#m46340d1c2a" x="209.49438" y="149.683286" style="fill: #4a8fc7; stroke: var(--bg)"/>
     <use xlink:href="#m46340d1c2a" x="228.455278" y="138.700427" style="fill: #4a8fc7; stroke: var(--bg)"/>
    </g>
   </g>
   <g id="line2d_39">
    <path d="M 272.327137 105.115011 
L 313.714016 70.052543 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke-dasharray: 6.4,4.8; stroke-dashoffset: 0; stroke: #4a8fc7; stroke-width: 1.6"/>
   </g>
   <g id="line2d_40">
    <path d="M 313.714016 74.691746 
L 313.714016 65.41334 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke: #4a8fc7; stroke-width: 1.6; stroke-linecap: round"/>
   </g>
   <g id="line2d_41">
    <path d="M 313.714016 70.052543 
L 357.585875 42.304349 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke-dasharray: 1.6,4.8; stroke-dashoffset: 0; stroke: #4a8fc7; stroke-width: 1.6"/>
   </g>
   <g id="line2d_42">
    <path d="M 357.585875 52.141169 
L 357.585875 32.467529 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke: #4a8fc7; stroke-width: 1.6; stroke-linecap: round"/>
   </g>
   <g id="line2d_43">
    <path d="M 209.49438 219.096 
L 209.49438 2.88 
" clip-path="url(#p8b739ae7a3)" style="fill: none; stroke-dasharray: 1.8,2.7; stroke-dashoffset: 0; stroke: var(--text-muted); stroke-width: 0.9"/>
   </g>
   <g id="patch_5">
    <path d="M 54.372266 219.096 
L 54.372266 2.88 
" style="fill: none; stroke: var(--text-muted); stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="patch_6">
    <path d="M 54.372266 219.096 
L 411.492266 219.096 
" style="fill: none; stroke: var(--text-muted); stroke-width: 0.8; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="text_17">
    <text style="font-size: 8px; font-family: 'DejaVu Sans'; fill: var(--text-primary)" transform="translate(364.585875 90.706736)">Few-constraint</text>
    <text style="font-size: 8px; font-family: 'DejaVu Sans'; fill: var(--text-primary)" transform="translate(364.585875 100.308924)">$35 to $53</text>
   </g>
   <g id="text_18">
    <text style="font-size: 8px; font-family: 'DejaVu Sans'; fill: var(--text-primary)" transform="translate(364.585875 39.581693)">Per-pixel</text>
    <text style="font-size: 8px; font-family: 'DejaVu Sans'; fill: var(--text-primary)" transform="translate(364.585875 49.18388)">$340 to $910</text>
   </g>
   <g id="text_19">
    <text style="font-size: 7.5px; font-family: 'DejaVu Sans'; text-anchor: middle; fill: var(--text-muted)" x="162.658465" y="17.186751" transform="rotate(-0 162.658465 17.186751)">ran</text>
   </g>
   <g id="text_20">
    <text style="font-size: 7.5px; font-family: 'DejaVu Sans'; text-anchor: middle; fill: var(--text-muted)" x="314.589481" y="17.187337" transform="rotate(-0 314.589481 17.187337)">priced, not run</text>
   </g>
   <g id="text_21">
    <text style="font-size: 7.5px; font-family: 'DejaVu Sans'; fill: var(--text-muted)" transform="translate(213.527606 44.16002)">largest published</text>
    <text style="font-size: 7.5px; font-family: 'DejaVu Sans'; fill: var(--text-muted)" transform="translate(213.527606 53.162071)">few-constraint</text>
    <text style="font-size: 7.5px; font-family: 'DejaVu Sans'; fill: var(--text-muted)" transform="translate(213.527606 62.164122)">bound</text>
   </g>
   <g id="line2d_44"/>
   <g id="line2d_45">
    <defs>
     <path id="m2b9df81010" d="M 0 -4.5 
L -4.5 4.5 
L 4.5 4.5 
z
" style="stroke: var(--bg); stroke-linejoin: miter"/>
    </defs>
    <g clip-path="url(#p8b739ae7a3)">
     <use xlink:href="#m2b9df81010" x="272.327137" y="105.115011" style="fill: #4a8fc7; stroke: var(--bg); stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="legend_1">
    <g id="line2d_46">
     <path d="M 236.877266 147.171 
L 244.877266 147.171 
L 252.877266 147.171 
" style="fill: none; stroke: #4a8fc7; stroke-width: 1.6; stroke-linecap: square"/>
    </g>
    <g id="text_22">
     <text style="font-size: 8px; font-family: 'DejaVu Sans'; text-anchor: start; fill: var(--text-primary)" x="259.277266" y="149.971" transform="rotate(-0 259.277266 149.971)">Per-pixel method</text>
    </g>
    <g id="line2d_47">
     <path d="M 236.877266 159.171625 
L 244.877266 159.171625 
L 252.877266 159.171625 
" style="fill: none; stroke: #b5651d; stroke-width: 1.6; stroke-linecap: square"/>
    </g>
    <g id="text_23">
     <text style="font-size: 8px; font-family: 'DejaVu Sans'; text-anchor: start; fill: var(--text-primary)" x="259.277266" y="161.971625" transform="rotate(-0 259.277266 161.971625)">Few-constraint method</text>
    </g>
    <g id="line2d_48">
     <defs>
      <path id="m29b0513760" d="M 0 2.5 
C 0.663008 2.5 1.29895 2.236584 1.767767 1.767767 
C 2.236584 1.29895 2.5 0.663008 2.5 0 
C 2.5 -0.663008 2.236584 -1.29895 1.767767 -1.767767 
C 1.29895 -2.236584 0.663008 -2.5 0 -2.5 
C -0.663008 -2.5 -1.29895 -2.236584 -1.767767 -1.767767 
C -2.236584 -1.29895 -2.5 -0.663008 -2.5 0 
C -2.5 0.663008 -2.236584 1.29895 -1.767767 1.767767 
C -1.29895 2.236584 -0.663008 2.5 0 2.5 
z
" style="stroke: var(--bg)"/>
     </defs>
     <g>
      <use xlink:href="#m29b0513760" x="244.877266" y="171.17225" style="fill: var(--text-primary); stroke: var(--bg)"/>
     </g>
    </g>
    <g id="text_24">
     <text style="font-size: 8px; font-family: 'DejaVu Sans'; text-anchor: start; fill: var(--text-primary)" x="259.277266" y="173.97225" transform="rotate(-0 259.277266 173.97225)">Ran, with a proof</text>
    </g>
    <g id="line2d_49">
     <defs>
      <path id="m08e7b3a45a" d="M 0 -3.5 
L -3.5 3.5 
L 3.5 3.5 
z
" style="stroke: var(--bg); stroke-linejoin: miter"/>
     </defs>
     <g>
      <use xlink:href="#m08e7b3a45a" x="244.877266" y="183.172875" style="fill: var(--text-primary); stroke: var(--bg); stroke-linejoin: miter"/>
     </g>
    </g>
    <g id="text_25">
     <text style="font-size: 8px; font-family: 'DejaVu Sans'; text-anchor: start; fill: var(--text-primary)" x="259.277266" y="185.972875" transform="rotate(-0 259.277266 185.972875)">Ran; certified only as a blend</text>
    </g>
    <g id="line2d_50">
     <path d="M 236.877266 195.1735 
L 244.877266 195.1735 
L 252.877266 195.1735 
" style="fill: none; stroke-dasharray: 6.4,4.8; stroke-dashoffset: 0; stroke: var(--text-primary); stroke-width: 1.6"/>
    </g>
    <g id="text_26">
     <text style="font-size: 8px; font-family: 'DejaVu Sans'; text-anchor: start; fill: var(--text-primary)" x="259.277266" y="197.9735" transform="rotate(-0 259.277266 197.9735)">Priced on existing code, not run</text>
    </g>
    <g id="line2d_51">
     <path d="M 236.877266 207.174125 
L 244.877266 207.174125 
L 252.877266 207.174125 
" style="fill: none; stroke-dasharray: 1.6,4.8; stroke-dashoffset: 0; stroke: var(--text-primary); stroke-width: 1.6"/>
    </g>
    <g id="text_27">
     <text style="font-size: 8px; font-family: 'DejaVu Sans'; text-anchor: start; fill: var(--text-primary)" x="259.277266" y="209.974125" transform="rotate(-0 259.277266 209.974125)">Hypothetical: needs multi-GPU code</text>
    </g>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="p8b739ae7a3">
   <rect x="54.372266" y="2.88" width="357.12" height="216.216"/>
  </clipPath>
 </defs>
</svg>
</figure>
<!-- /fig:cost -->

## Does this qualify as publishable results?

The work I did here is a bit useful but not a step change. The ultimate goal of this subfield is to establish upper bounds on how efficient designs can be, so you can grade how much juice is left to squeeze on particular problems. This is useful to move this forward on a theoretical basis, but real chip designs happen in 3 dimensions obivously and this is still in 2, so it is just a step towards useful. 

I'm not all that familiar with how academics work but this results seems atleast up to the standard of a grad student, probably not going to make a thesis or win any kind of award. I took my friends challenge to mean "Could you create something to the standard of getting published"...  not literally getting published since there seems to be a lot of schlep in between getting a decent, sound result and your name actually appearing in a paper. 

## My role in this work
The Anthropic article that I had linked my friend to intially said their only input to the problem was telling claude to "keep going" or "try harder". I found that I had to do a bit more than that. Claude Code was continually telling me that it had reached the frontier of how efficient we could make our GPU code and that pushing the results any further would cost several hundreds... Before I pushed it more and more to do more A/B testing/ research more GPU tricks/ go deeper into making things more sparse or be less memory intense. 

It seemed weirdly eager to give up, and also seemed to lack the common sense to be constantly stating its model, falsifying its model, and collecting more data in each run so that it could further improve our experiments. Repeatedly it would try and launch long running experiments with little visiblity into progress and I had to re-architect things in such a way that we were getting faster feedback loops, able to bail out of experiments faster to conserve $ and time. 

More than anything it seemed to put very little value on time itself... which to me was the binding constraint. I only had so much time and interest to put into this work and long breaks would hurt my ability to get this over the line. I continually ran into the problem where it would say "OK waiting 2 hours for this to run I'll be monitoring it"... only for it to not actually monitor anythig without additional harnessing.

Overall I would say I spent a lot more time adding research and performance debugging taste than I would expect since I have no experience in real empirical research, and while I would consider myself very good at performance debugging... it seems like something that AI would be RL'd to be super human on at this point. 

## Finding mistakes in published work

There has been a lot of headlines around ["AI Found thousands of mistakes in published works"](https://www.refine.ink/blog/top-five-economics-audit) and I found a small matrix multiplication error in one of the leading papers when reproducing it. I'm going to reach out to the author to let them know. This makes me think there is a lot of lwo hanging fruit in just doing better science by having automatic checks on math/ methodology/ logic checks.

<details>
<summary><strong>🤖 The mistake, and how sure I am</strong></summary>

**The paper.** Angeris, Diamandis, Vučković and Boyd, ["Bounds on efficiency metrics in photonics"](https://arxiv.org/abs/2204.05243), from Stanford in 2022. One of its examples is a small device that converts one waveguide mode into another. The paper reports that no design can exceed a purity of 0.981, and it shows a design that reaches 0.966. The authors published their code as [PhysicalBounds.jl](https://github.com/cvxgrp/PhysicalBounds.jl). That code still runs four years later, which is the only reason any of this could be checked.

**Step 1: reproduce it.** Their Julia code, run as published, gives a bound of 0.9815 and a design at 0.9659. Both match the paper.

**Step 2: rebuild it independently.** A Python rebuild of the same problem matches their matrices to 13 digits. So the rebuild and the original are the same problem.

**Step 3: the test that failed.** A bound of this kind rests on one rule: every real design must satisfy every constraint. That gives a cheap sanity test. Take a real design and plug it into the constraints. Their own best design violates 196 of the 800 constraints as the code writes them. A real design cannot break a constraint that is supposed to hold for all real designs, so the constraints in the code are not the ones the physics gives.

**Step 4: the cause.** The function `construct_matrices` builds one symmetric matrix per constraint. It writes the source term `-b_i` into two mirrored positions of that matrix. A symmetric matrix counts each mirrored pair twice, so the term comes out doubled:

```
as coded:   y_i^2 + y_i (G y)_i - 2 b_i y_i a  <=  0
physics:    y_i^2 + y_i (G y)_i -   b_i y_i a  <=  0
```

The neighbouring term in the same matrix is halved for exactly this reason. The source term is not. With the coefficient set to 1, the same design satisfies all 800 constraints, and the largest value is 4e-18, which is zero to rounding.

**How much it changes.** Very little, and the paper's conclusion stands.

| | Bound |
|---|---|
| Paper | 0.981 |
| Same problem as coded, solved to convergence | 0.97904 |
| Corrected constraint, certified | 0.97865 |
| Best design | 0.9659 |

There are two separate effects in that table. The printed 0.981 comes from a solver that stopped at a loose tolerance, about 0.0025 above the converged value of the same problem. The factor of 2 then moves the bound by another 0.0004. The corrected bound still sits above the best design.

**How sure I am.** About 97%. Three checks agree: the algebra above, the design test in step 3, and a separate forward simulation that reproduces every corrected constraint to 13 digits. What would prove me wrong is a variable convention in their code that I misread. For example, the last variable could stand for half the source amplitude. I looked for a rescaling like that and did not find one that works: it would need one factor inside the design region and a different factor at the output. I found no bug report, erratum or correction for it anywhere, and I have not checked the journal version of the paper.

The authors have not seen this yet. Until they have, treat it as my reading of their code.

</details>



## You can just make progress incremental progress in fields you care about (for now)
If there is a particular problem you care about that is sufficiently computable it is likely you can get atleast up to the frontier of the problem space and start bumping into the edges and seeing if you find anything.

## I think the price of GPUs over time will continue to go up
I was skeptical of the claim by Dwarkesh Patel that the price of [compute would continue to rise](https://www.dwarkesh.com/p/why-compute-might-get-10x-more-expensive), but now I'm starting to see it. Before GPUs had a lot of power in ML/ Science etc. but only a small circle of people in the world could actually use them effectively. And by effectively I mean getting to 70%+ FLOP utilization and using every sparsity trick and memory trick that is easily findable. 

There is tons of potential use cases for GPU's now that this skill is effectively democratized... H200's might become irrelevant for AI research but become critical for making progress in biology/ materials science/ physics etc. 

## Conclusion
Overall I feel like with around 2 weeks of work, working on this extremely part time, I was able to get to a solid result. I think that we will continue to see that a lot of incredible progress in science. Math is showing the bleeding edge of AI right now since it is fully closed loop with Lean and requires no "schlep" to get to the answer. Everything else that has any degree of "schlep" to it... I beleive the [Riemann Hypothesis moment](https://en.wikipedia.org/wiki/Alp%C3%B6ge%27s_proof_of_the_Riemann_hypothesis) is coming after several bottleknecks get chipped away at, even if the bottlekneck is as simple as "Get GPU and AI access into the hands of academics who care about these problems, have funding, and publish their work". 

I feel relatively strongly that the typical STEM academic is not sufficiently AI pilled and that is in the short term slowing down scientific progress since they are in many cases the people who have access to scarce equipment, funding, and the credentials to be respected in a given field. In some fields like mathematics this probably doesn't matter since it is largely done for the pursuit of knowledge and understanding. In other fields like medicine it would be productive to make their research more open, share more code and data, and try to use coding agents and the like more.  


## Links

- Code and proof bundles: [ianm199/photon-limits](https://github.com/ianm199/photon-limits)
- Paper: [Toward scalable computed bounds for 2D photonic design](https://doi.org/10.5281/zenodo.24599824) (Zenodo preprint)
- Data: [large inputs for the proof bundles](https://doi.org/10.5281/zenodo.24608662) (Zenodo dataset, 3.6 GB). With these, all 44 proof bundles re-check from a clone of the repository.
