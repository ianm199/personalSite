---
title: "There is a compute overhang that is about to ripple out across society"
description: "AI agents plus cheap GPUs can now attack problems nobody had the time to compute. I tried it on four photonics problems."
pubDate: 2026-12-28
tags: ["ai-agents", "compute", "photonics", "research"]
draft: false
---
## Computing Overhangs

There is an idea that there is a massive [algorithmic overhang](https://www.lesswrong.com/w/computing-overhang) where as we get smarter and smarter AI, those AIs will be able to keep tackling "low hanging fruit" in computing to make similarly smart AIs that run much more efficiently or AIs that use the same amount of compute for much better results. 

<figure style="margin: 32px 0;">
<svg viewBox="0 0 640 410" role="img" aria-label="Capability over time. A dashed line shows what the hardware could do with the best algorithm. A solid line shows what current algorithms get, well below it. The shaded gap between them is the overhang. When a better algorithm arrives, the solid line jumps up to nearly meet the dashed line." style="width: 100%; height: auto; display: block; font-family: var(--font-mono);">
<title>The overhang is the gap between possible and actual</title>
<line x1="64" y1="372" x2="609" y2="372" stroke="var(--border)" stroke-width="1.25" />
<line x1="64" y1="372" x2="64" y2="35" stroke="var(--border)" stroke-width="1.25" />
<polygon points="616,372 607,368 607,376" fill="var(--border)" />
<polygon points="64,28 60,37 68,37" fill="var(--border)" />
<polygon points="64,320.8 66.7,320.8 69.4,320.8 72,320.7 74.7,320.6 77.4,320.5 80.1,320.4 82.8,320.3 85.4,320.1 88.1,319.9 90.8,319.7 93.5,319.5 96.2,319.3 98.8,319 101.5,318.8 104.2,318.5 106.9,318.2 109.6,317.9 112.2,317.6 114.9,317.3 117.6,316.9 120.3,316.6 123,316.2 125.6,315.8 128.3,315.4 131,315 133.7,314.6 136.4,314.1 139,313.7 141.7,313.2 144.4,312.8 147.1,312.3 149.8,311.8 152.4,311.2 155.1,310.7 157.8,310.2 160.5,309.6 163.2,309 165.8,308.5 168.5,307.9 171.2,307.3 173.9,306.6 176.6,306 179.2,305.4 181.9,304.7 184.6,304.1 187.3,303.4 190,302.7 192.6,302 195.3,301.3 198,300.6 200.7,299.8 203.4,299.1 206,298.3 208.7,297.5 211.4,296.8 214.1,296 216.8,295.2 219.4,294.3 222.1,293.5 224.8,292.7 227.5,291.8 230.2,291 232.8,290.1 235.5,289.2 238.2,288.3 240.9,287.4 243.6,286.5 246.2,285.6 248.9,284.6 251.6,283.7 254.3,282.7 257,281.7 259.6,280.8 262.3,279.8 265,278.8 267.7,277.7 270.4,276.7 273,275.7 275.7,274.6 278.4,273.6 281.1,272.5 283.8,271.4 286.4,270.3 289.1,269.2 291.8,268.1 294.5,267 297.2,265.9 299.8,264.7 302.5,263.6 305.2,262.4 307.9,261.2 310.6,260.1 313.2,258.9 315.9,257.7 318.6,256.4 321.3,255.2 324,254 326.6,252.7 329.3,251.5 332,250.2 334.7,248.9 337.4,247.6 340,246.3 342.7,245 345.4,243.7 348.1,242.4 350.8,241.1 353.4,239.7 356.1,238.4 358.8,237 361.5,235.6 364.2,234.2 366.8,232.8 369.5,231.4 372.2,230 374.9,228.6 377.6,227.1 380.2,225.7 382.9,224.2 385.6,222.8 388.3,221.3 391,219.8 393.6,218.3 396.3,216.8 399,215.3 401.7,213.8 404.4,212.2 407,210.7 409.7,209.1 412.4,207.6 415.1,206 417.8,204.4 420.4,202.8 423.1,201.2 425.8,199.6 428.5,198 431.2,196.4 433.8,194.7 436.5,193.1 439.2,191.4 439.2,209 436.5,294.5 433.8,295 431.2,295.5 428.5,296 425.8,296.5 423.1,297 420.4,297.4 417.8,297.9 415.1,298.4 412.4,298.9 409.7,299.3 407,299.8 404.4,300.3 401.7,300.7 399,301.2 396.3,301.6 393.6,302.1 391,302.5 388.3,303 385.6,303.4 382.9,303.9 380.2,304.3 377.6,304.7 374.9,305.2 372.2,305.6 369.5,306 366.8,306.4 364.2,306.9 361.5,307.3 358.8,307.7 356.1,308.1 353.4,308.5 350.8,308.9 348.1,309.3 345.4,309.7 342.7,310.1 340,310.5 337.4,310.9 334.7,311.3 332,311.7 329.3,312 326.6,312.4 324,312.8 321.3,313.2 318.6,313.5 315.9,313.9 313.2,314.3 310.6,314.6 307.9,315 305.2,315.3 302.5,315.7 299.8,316 297.2,316.4 294.5,316.7 291.8,317 289.1,317.4 286.4,317.7 283.8,318 281.1,318.4 278.4,318.7 275.7,319 273,319.3 270.4,319.6 267.7,319.9 265,320.2 262.3,320.5 259.6,320.8 257,321.1 254.3,321.4 251.6,321.7 248.9,322 246.2,322.3 243.6,322.5 240.9,322.8 238.2,323.1 235.5,323.4 232.8,323.6 230.2,323.9 227.5,324.1 224.8,324.4 222.1,324.7 219.4,324.9 216.8,325.1 214.1,325.4 211.4,325.6 208.7,325.9 206,326.1 203.4,326.3 200.7,326.5 198,326.8 195.3,327 192.6,327.2 190,327.4 187.3,327.6 184.6,327.8 181.9,328 179.2,328.2 176.6,328.4 173.9,328.6 171.2,328.8 168.5,329 165.8,329.1 163.2,329.3 160.5,329.5 157.8,329.6 155.1,329.8 152.4,330 149.8,330.1 147.1,330.3 144.4,330.4 141.7,330.6 139,330.7 136.4,330.8 133.7,331 131,331.1 128.3,331.2 125.6,331.3 123,331.5 120.3,331.6 117.6,331.7 114.9,331.8 112.2,331.9 109.6,332 106.9,332.1 104.2,332.2 101.5,332.2 98.8,332.3 96.2,332.4 93.5,332.5 90.8,332.5 88.1,332.6 85.4,332.6 82.8,332.7 80.1,332.7 77.4,332.8 74.7,332.8 72,332.8 69.4,332.8 66.7,332.8 64,332.9" fill="var(--bg-elevated)" />
<polyline points="64,320.8 66.7,320.8 69.4,320.8 72,320.7 74.7,320.6 77.4,320.5 80.1,320.4 82.8,320.3 85.4,320.1 88.1,319.9 90.8,319.7 93.5,319.5 96.2,319.3 98.8,319 101.5,318.8 104.2,318.5 106.9,318.2 109.6,317.9 112.2,317.6 114.9,317.3 117.6,316.9 120.3,316.6 123,316.2 125.6,315.8 128.3,315.4 131,315 133.7,314.6 136.4,314.1 139,313.7 141.7,313.2 144.4,312.8 147.1,312.3 149.8,311.8 152.4,311.2 155.1,310.7 157.8,310.2 160.5,309.6 163.2,309 165.8,308.5 168.5,307.9 171.2,307.3 173.9,306.6 176.6,306 179.2,305.4 181.9,304.7 184.6,304.1 187.3,303.4 190,302.7 192.6,302 195.3,301.3 198,300.6 200.7,299.8 203.4,299.1 206,298.3 208.7,297.5 211.4,296.8 214.1,296 216.8,295.2 219.4,294.3 222.1,293.5 224.8,292.7 227.5,291.8 230.2,291 232.8,290.1 235.5,289.2 238.2,288.3 240.9,287.4 243.6,286.5 246.2,285.6 248.9,284.6 251.6,283.7 254.3,282.7 257,281.7 259.6,280.8 262.3,279.8 265,278.8 267.7,277.7 270.4,276.7 273,275.7 275.7,274.6 278.4,273.6 281.1,272.5 283.8,271.4 286.4,270.3 289.1,269.2 291.8,268.1 294.5,267 297.2,265.9 299.8,264.7 302.5,263.6 305.2,262.4 307.9,261.2 310.6,260.1 313.2,258.9 315.9,257.7 318.6,256.4 321.3,255.2 324,254 326.6,252.7 329.3,251.5 332,250.2 334.7,248.9 337.4,247.6 340,246.3 342.7,245 345.4,243.7 348.1,242.4 350.8,241.1 353.4,239.7 356.1,238.4 358.8,237 361.5,235.6 364.2,234.2 366.8,232.8 369.5,231.4 372.2,230 374.9,228.6 377.6,227.1 380.2,225.7 382.9,224.2 385.6,222.8 388.3,221.3 391,219.8 393.6,218.3 396.3,216.8 399,215.3 401.7,213.8 404.4,212.2 407,210.7 409.7,209.1 412.4,207.6 415.1,206 417.8,204.4 420.4,202.8 423.1,201.2 425.8,199.6 428.5,198 431.2,196.4 433.8,194.7 436.5,193.1 439.2,191.4 441.9,189.7 444.6,188.1 447.2,186.4 449.9,184.7 452.6,183 455.3,181.3 458,179.5 460.6,177.8 463.3,176 466,174.3 468.7,172.5 471.4,170.8 474,169 476.7,167.2 479.4,165.4 482.1,163.6 484.8,161.8 487.4,159.9 490.1,158.1 492.8,156.2 495.5,154.4 498.2,152.5 500.8,150.6 503.5,148.8 506.2,146.9 508.9,145 511.6,143.1 514.2,141.1 516.9,139.2 519.6,137.3 522.3,135.3 525,133.4 527.6,131.4 530.3,129.4 533,127.4 535.7,125.4 538.4,123.4 541,121.4 543.7,119.4 546.4,117.4 549.1,115.3 551.8,113.3 554.4,111.2 557.1,109.2 559.8,107.1 562.5,105 565.2,102.9 567.8,100.8 570.5,98.7 573.2,96.6 575.9,94.4 578.6,92.3 581.2,90.2 583.9,88 586.6,85.8 589.3,83.7 592,81.5 594.6,79.3 597.3,77.1 600,74.9" fill="none" stroke="var(--text-muted)" stroke-width="1.5" stroke-dasharray="7 7" />
<polyline points="64,332.9 66.7,332.8 69.4,332.8 72,332.8 74.7,332.8 77.4,332.8 80.1,332.7 82.8,332.7 85.4,332.6 88.1,332.6 90.8,332.5 93.5,332.5 96.2,332.4 98.8,332.3 101.5,332.2 104.2,332.2 106.9,332.1 109.6,332 112.2,331.9 114.9,331.8 117.6,331.7 120.3,331.6 123,331.5 125.6,331.3 128.3,331.2 131,331.1 133.7,331 136.4,330.8 139,330.7 141.7,330.6 144.4,330.4 147.1,330.3 149.8,330.1 152.4,330 155.1,329.8 157.8,329.6 160.5,329.5 163.2,329.3 165.8,329.1 168.5,329 171.2,328.8 173.9,328.6 176.6,328.4 179.2,328.2 181.9,328 184.6,327.8 187.3,327.6 190,327.4 192.6,327.2 195.3,327 198,326.8 200.7,326.5 203.4,326.3 206,326.1 208.7,325.9 211.4,325.6 214.1,325.4 216.8,325.1 219.4,324.9 222.1,324.7 224.8,324.4 227.5,324.1 230.2,323.9 232.8,323.6 235.5,323.4 238.2,323.1 240.9,322.8 243.6,322.5 246.2,322.3 248.9,322 251.6,321.7 254.3,321.4 257,321.1 259.6,320.8 262.3,320.5 265,320.2 267.7,319.9 270.4,319.6 273,319.3 275.7,319 278.4,318.7 281.1,318.4 283.8,318 286.4,317.7 289.1,317.4 291.8,317 294.5,316.7 297.2,316.4 299.8,316 302.5,315.7 305.2,315.3 307.9,315 310.6,314.6 313.2,314.3 315.9,313.9 318.6,313.5 321.3,313.2 324,312.8 326.6,312.4 329.3,312 332,311.7 334.7,311.3 337.4,310.9 340,310.5 342.7,310.1 345.4,309.7 348.1,309.3 350.8,308.9 353.4,308.5 356.1,308.1 358.8,307.7 361.5,307.3 364.2,306.9 366.8,306.4 369.5,306 372.2,305.6 374.9,305.2 377.6,304.7 380.2,304.3 382.9,303.9 385.6,303.4 388.3,303 391,302.5 393.6,302.1 396.3,301.6 399,301.2 401.7,300.7 404.4,300.3 407,299.8 409.7,299.3 412.4,298.9 415.1,298.4 417.8,297.9 420.4,297.4 423.1,297 425.8,296.5 428.5,296 431.2,295.5 433.8,295 436.5,294.5 439.2,209" fill="none" stroke="var(--text-primary)" stroke-width="2" />
<polyline points="439.2,209 441.9,207.5 444.6,206.1 447.2,204.6 449.9,203.1 452.6,201.6 455.3,200.1 458,198.5 460.6,197 463.3,195.5 466,193.9 468.7,192.4 471.4,190.8 474,189.3 476.7,187.7 479.4,186.1 482.1,184.5 484.8,182.9 487.4,181.3 490.1,179.7 492.8,178.1 495.5,176.4 498.2,174.8 500.8,173.1 503.5,171.5 506.2,169.8 508.9,168.1 511.6,166.4 514.2,164.8 516.9,163.1 519.6,161.4 522.3,159.6 525,157.9 527.6,156.2 530.3,154.4 533,152.7 535.7,150.9 538.4,149.2 541,147.4 543.7,145.6 546.4,143.8 549.1,142.1 551.8,140.2 554.4,138.4 557.1,136.6 559.8,134.8 562.5,133 565.2,131.1 567.8,129.3 570.5,127.4 573.2,125.5 575.9,123.7 578.6,121.8 581.2,119.9 583.9,118 586.6,116.1 589.3,114.2 592,112.3 594.6,110.3 597.3,108.4 600,106.5" fill="none" stroke="var(--text-primary)" stroke-width="2" />
<line x1="439.2" y1="294" x2="439.2" y2="218" stroke="var(--text-primary)" stroke-width="1.5" stroke-dasharray="2 4" />
<polygon points="439.2,210 434.7,219 443.7,219" fill="var(--text-primary)" />
<circle cx="439.2" cy="294" r="4" fill="var(--text-primary)" />
<text x="451.2" y="296" text-anchor="start" font-size="13" fill="var(--text-secondary)">the better algorithm</text>
<text x="451.2" y="313" text-anchor="start" font-size="13" fill="var(--text-secondary)">shows up</text>
<text x="364.2" y="275.5" text-anchor="middle" font-size="14" fill="var(--text-primary)">overhang</text>
<text x="85.4" y="195" text-anchor="start" font-size="13" fill="var(--text-secondary)">what this hardware could do</text>
<text x="85.4" y="212" text-anchor="start" font-size="13" fill="var(--text-secondary)">with the best possible algorithm</text>
<text x="224.8" y="346.4" text-anchor="middle" font-size="13" fill="var(--text-primary)">what we actually get with</text>
<text x="224.8" y="363.4" text-anchor="middle" font-size="13" fill="var(--text-primary)">the algorithms we have</text>
<text x="58" y="22" text-anchor="start" font-size="14" fill="var(--text-secondary)">capability</text>
<text x="340" y="398" text-anchor="middle" font-size="14" fill="var(--text-secondary)">time (hardware keeps getting cheaper)</text>
</svg>
</figure>

## Three colliding forces

**Ability to formalize problem** - Until recently it took very niche computer science / applied physics type skillset to look at a problem in the real world and formalize it so it can be computed. The problem in [AlphaFold](https://doi.org/10.1038/s41586-021-03819-2) was able to be formalized so that AI could hill climb on it. You could be an expert in some area of biology, but still not have the formal methods or computer science chops to formalize a given problem.

**Ability to write compute intensive verifiers** - When a problem is formalized it is often very computationally difficult to solve a given problem. You want to give the answer to the question - is this a valid answer? 

**Ability to divide and conquer the solution space** - The solution space or all possible answers for a given question is in practice unlimited for many problems. For a question like "What is the optimal chip design given these material constraints" there might be millions or billions of possible solutions that are at least nominally valid configurations of parameters. Now with AI agents if the problem can be broken up in such a way that a team of smart humans could work on it, so can AI agents essentially.

## Getting an optimal answer is a combination of verification and production
We recently got the [Riemann Hypothesis](https://en.wikipedia.org/wiki/Alp%C3%B6ge%27s_proof_of_the_Riemann_hypothesis) which was a combination of verification with Lean and production of proofs by AI Agents. This is kind of a new search algorithm - basically rather than something like A* search or binary search we are using super intelligent AI researchers to look over the space, report back to the swarm as it gains new info. 

Math can be solved in purely symbolic form while a lot of the real world is modeling much more complicated phenomena. So while we can solve a lot of core problems in Math with just Lean, for the real world problems we often need much more computationally intense solvers to determine whether a given solution is both correct and optimal. I recently showed that we can dramatically scale up the niche field of [2D photonics limits](/personalSite/blog/scaling-photonic-limits).

The core insight was that a lot of problem spaces in the real world can be dramatically sped up by utilizing GPU accelerated algorithms. Until recently the skills to implement these were extremely scarce, but because GPU kernels and optimization are such an important eval for AI models it is now effectively democratized. Algorithms where you can find a good way to apply GPU performance optimizations can make a huge difference. 

<div data-nbody-race></div>
<script type="module" src="/personalSite/demos/nbody-race.js"></script>

## How this affects the real world
My first foray was into a purely hypothetical space of chip research. I then decided to extend to much more practical 3D chip research, looking into 4 open problems in this space that I could scale up to real sizes and then determine if this is something that should be pursued in the real world or not. 

<figure style="margin: 32px 0;">
<svg viewBox="0 0 640 416" role="img" aria-label="Four-row Sankey diagram from one 3D photonic engine across a dashed software-to-fab wall. The top two rows (Au/p-GaN solar hydrogen and tungsten TPV) taper and stop before the physical fab wall. The bottom two rows (SOI 3x3 um WDM splitter and CMOS RGB pixel router) cross the wall into physical silicon fabrication gates." style="width: 100%; height: auto; display: block; font-family: var(--font-mono);">
<title>Triaging four 3D photonic hardware problems in software before fabrication</title>
<defs>
<linearGradient id="pk-stop1" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#e07a7a" stop-opacity="0.34" /><stop offset="100%" stop-color="#e07a7a" stop-opacity="0.14" /></linearGradient>
<linearGradient id="pk-stop2" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#d9a05b" stop-opacity="0.34" /><stop offset="100%" stop-color="#d9a05b" stop-opacity="0.14" /></linearGradient>
<linearGradient id="pk-fab1" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#60a5fa" stop-opacity="0.22" /><stop offset="100%" stop-color="#60a5fa" stop-opacity="0.40" /></linearGradient>
<linearGradient id="pk-fab2" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.24" /><stop offset="100%" stop-color="#2dd4bf" stop-opacity="0.44" /></linearGradient>
</defs>
<rect x="496" y="24" width="138" height="378" rx="6" fill="var(--bg-elevated)" opacity="0.45" />
<text x="6" y="15" font-size="9.5" font-weight="600" fill="var(--text-muted)" letter-spacing="0.05em">CLOSED-LOOP COMPUTE · DAYS · ~$2 GPU</text>
<text x="504" y="15" font-size="9.5" font-weight="600" fill="#2dd4bf" letter-spacing="0.05em">REAL SILICON</text>
<text x="6" y="36" font-size="8.5" fill="var(--text-muted)" letter-spacing="0.04em">01 ENGINE</text>
<text x="118" y="36" font-size="8.5" fill="var(--text-muted)" letter-spacing="0.04em">02 PRIOR ART → 3D RUN</text>
<text x="320" y="36" font-size="8.5" fill="var(--text-muted)" letter-spacing="0.04em">03 SOFTWARE VERDICT</text>
<text x="512" y="36" font-size="8.5" fill="var(--text-muted)" letter-spacing="0.04em">04 FAB (???)</text>
<line x1="6" y1="43" x2="634" y2="43" stroke="var(--border)" stroke-width="1" />
<line x1="496" y1="6" x2="496" y2="402" stroke="var(--text-muted)" stroke-width="1.25" stroke-dasharray="5 4" />
<line x1="118" y1="220" x2="634" y2="220" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 4" />
<rect x="6" y="92" width="82" height="254" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" stroke-width="1" />
<rect x="88" y="92" width="4" height="254" rx="2" fill="var(--text-secondary)" />
<text x="47" y="148" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--text-primary)">3D Photonic</text>
<text x="47" y="162" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--text-primary)">Engine</text>
<line x1="18" y1="174" x2="76" y2="174" stroke="var(--border)" stroke-width="1" />
<text x="47" y="196" text-anchor="middle" font-size="9.5" fill="var(--text-primary)">8,000 vx</text>
<text x="47" y="210" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">889× scale</text>
<text x="47" y="236" text-anchor="middle" font-size="9" fill="var(--text-secondary)">Ewald +</text>
<text x="47" y="250" text-anchor="middle" font-size="9" fill="var(--text-secondary)">RCWA +</text>
<text x="47" y="264" text-anchor="middle" font-size="9" fill="var(--text-secondary)">3D FDTD</text>
<text x="47" y="294" text-anchor="middle" font-size="9" fill="var(--text-muted)">GDSII out</text>
<path d="M 92,98 C 106,98 104,72 118,72 L 118,108 C 104,108 106,134 92,134 Z" fill="url(#pk-stop1)" />
<rect x="118" y="56" width="3.5" height="70" rx="1.5" fill="#e07a7a" />
<rect x="121.5" y="56" width="166.5" height="70" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" stroke-width="1" />
<text x="129" y="75" font-size="10" font-weight="600" fill="var(--text-primary)">Au/p-GaN Solar H₂</text>
<text x="129" y="92" font-size="8.8" fill="var(--text-secondary)">Prior: 9 vx, 9.7× gap</text>
<text x="129" y="108" font-size="8.8" fill="var(--text-muted)">S=10 periodic Ewald</text>
<path d="M 288,74 C 304,74 304,86 320,86 L 320,96 C 304,96 304,108 288,108 Z" fill="url(#pk-stop1)" />
<rect x="320" y="60" width="160" height="62" rx="5" fill="var(--bg)" stroke="#e07a7a" stroke-width="1.2" stroke-dasharray="4 3" />
<text x="328" y="79" font-size="9.8" font-weight="600" fill="#e07a7a">✕ STOP · 1.85–2.33%</text>
<text x="328" y="95" font-size="8.8" fill="var(--text-secondary)">Gap 9.7× → 1.40×</text>
<text x="328" y="110" font-size="8.6" fill="var(--text-muted)">Loses to 15–20% PV</text>
<line x1="487" y1="68" x2="487" y2="114" stroke="#e07a7a" stroke-width="2" stroke-linecap="round" />
<text x="512" y="88" font-size="9" fill="var(--text-muted)">— skipped fab</text>
<text x="512" y="103" font-size="8.5" fill="var(--text-muted)">(wet lab saved)</text>
<path d="M 92,142 C 106,142 104,154 118,154 L 118,190 C 104,190 106,178 92,178 Z" fill="url(#pk-stop2)" />
<rect x="118" y="138" width="3.5" height="70" rx="1.5" fill="#d9a05b" />
<rect x="121.5" y="138" width="166.5" height="70" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" stroke-width="1" />
<text x="129" y="157" font-size="10" font-weight="600" fill="var(--text-primary)">2,000 °C Tungsten TPV</text>
<text x="129" y="174" font-size="8.8" fill="var(--text-secondary)">Prior: 41.1% w/ mirror</text>
<text x="129" y="190" font-size="8.8" fill="var(--text-muted)">288-vx Bloch-Floquet</text>
<path d="M 288,156 C 304,156 304,167 320,167 L 320,179 C 304,179 304,190 288,190 Z" fill="url(#pk-stop2)" />
<rect x="320" y="142" width="160" height="62" rx="5" fill="var(--bg)" stroke="#d9a05b" stroke-width="1.2" stroke-dasharray="4 3" />
<text x="328" y="161" font-size="9.8" font-weight="600" fill="#d9a05b">✕ STOP · 45.3% ceil</text>
<text x="328" y="177" font-size="8.8" fill="var(--text-secondary)">30.5% pat · 21.2% flat</text>
<text x="328" y="192" font-size="8.6" fill="var(--text-muted)">Thin gain vs 41.1%</text>
<line x1="487" y1="150" x2="487" y2="196" stroke="#d9a05b" stroke-width="2" stroke-linecap="round" />
<text x="512" y="170" font-size="9" fill="var(--text-muted)">— skipped fab</text>
<text x="512" y="185" font-size="8.5" fill="var(--text-muted)">(low marginal gain)</text>
<path d="M 92,194 C 106,194 104,248 118,248 L 118,290 C 104,290 106,246 92,246 Z" fill="url(#pk-fab1)" />
<rect x="118" y="232" width="3.5" height="74" rx="1.5" fill="#60a5fa" />
<rect x="121.5" y="232" width="166.5" height="74" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" stroke-width="1" />
<text x="129" y="251" font-size="10" font-weight="600" fill="var(--text-primary)">SOI 3×3 µm WDM Chip</text>
<text x="129" y="268" font-size="8.8" fill="var(--text-secondary)">1310 / 1550 nm splitter</text>
<text x="129" y="284" font-size="8.8" fill="var(--text-muted)">CUDA 3D FDTD (6.8×)</text>
<path d="M 288,248 C 304,248 304,248 320,248 L 320,290 C 304,290 304,290 288,290 Z" fill="url(#pk-fab1)" />
<rect x="320" y="234" width="160" height="70" rx="5" fill="var(--bg)" stroke="#60a5fa" stroke-width="1.3" />
<text x="328" y="254" font-size="10.2" font-weight="600" fill="#60a5fa">1.40–2.11 dB (3D)</text>
<text x="328" y="271" font-size="8.8" fill="var(--text-secondary)">12–28 dB isolation</text>
<text x="328" y="287" font-size="8.6" fill="var(--text-muted)">nominal · GDSII ready</text>
<path d="M 480,250 C 496,250 496,250 512,250 L 512,288 C 496,288 496,288 480,288 Z" fill="url(#pk-fab1)" />
<rect x="512" y="234" width="120" height="70" rx="5" fill="var(--bg)" stroke="#60a5fa" stroke-width="1.3" stroke-dasharray="4 3" />
<text x="520" y="254" font-size="10" font-weight="600" fill="#60a5fa">??? SOI Fab</text>
<text x="520" y="271" font-size="8.8" fill="var(--text-secondary)">220 nm shuttle</text>
<text x="520" y="287" font-size="8.6" fill="var(--text-muted)">30–100× smaller</text>
<path d="M 92,260 C 106,260 104,332 118,332 L 118,380 C 104,380 106,338 92,338 Z" fill="url(#pk-fab2)" />
<rect x="118" y="318" width="3.5" height="76" rx="1.5" fill="#2dd4bf" />
<rect x="121.5" y="318" width="166.5" height="76" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" stroke-width="1" />
<text x="129" y="337" font-size="10" font-weight="600" fill="var(--text-primary)">CMOS RGB Router</text>
<text x="129" y="354" font-size="8.8" fill="var(--text-secondary)">Bayer 32.2% · 3L Si₃N₄</text>
<text x="129" y="370" font-size="8.8" fill="var(--text-muted)">GPU RCWA + 25nm FDTD</text>
<path d="M 288,334 C 304,334 304,332 320,332 L 320,382 C 304,382 304,380 288,380 Z" fill="url(#pk-fab2)" />
<rect x="320" y="320" width="160" height="72" rx="5" fill="var(--bg)" stroke="#2dd4bf" stroke-width="1.35" />
<text x="328" y="340" font-size="10.2" font-weight="600" fill="#2dd4bf">50.6% (0.07% Δ)</text>
<text x="328" y="357" font-size="8.8" fill="var(--text-secondary)">RCWA 50.63 · FDTD 50.56</text>
<text x="328" y="373" font-size="8.6" fill="var(--text-muted)">±20 nm · 3L GDSII</text>
<path d="M 480,334 C 496,334 496,334 512,334 L 512,380 C 496,380 496,380 480,380 Z" fill="url(#pk-fab2)" />
<rect x="512" y="320" width="120" height="72" rx="5" fill="var(--bg)" stroke="#2dd4bf" stroke-width="1.35" stroke-dasharray="4 3" />
<text x="520" y="340" font-size="10" font-weight="600" fill="#2dd4bf">??? CMOS Fab</text>
<text x="520" y="357" font-size="8.8" fill="var(--text-secondary)">3×500nm Si₃N₄</text>
<text x="520" y="373" font-size="8.6" fill="var(--text-muted)">+60% more light</text>
</svg>
</figure>

What I found on the four areas:

### 1. Solar hydrogen with gold nanostructures (Au/p-GaN)
- **What it is:** Patterning tiny gold structures on a semiconductor wafer to absorb sunlight and split water directly into hydrogen fuel in one step.
- **Previous state of the field:** Published 3D bounds ([Lee, 2026](https://arxiv.org/abs/2608.08492)) stopped at a toy 9-voxel model with a 9.7× gap between the best design and the theoretical ceiling.
- **How far I extended it:** Scaled to a realistic repeating 3D sheet on a real wafer, shrinking the gap from 9.7× down to 1.40× and proving a hard efficiency ceiling of 1.85%–2.33% (5.0% for a thicker 80 nm gold layer).
- **Outcome:** **Stopped in software.** Ordinary 15%–20% solar panels hooked up to an electrolyzer beat that physical ceiling outright.
- **Why it matters:** A few dollars of GPU time killed a dead-end hardware direction in days, saving months of wet-lab fabrication and testing.

### 2. 2,000 °C tungsten thermal-battery emitter (TPV)
- **What it is:** Thermal batteries store grid power as white-hot blocks glowing at 2,000 °C and convert that glow back into electricity with specialized photovoltaic cells. Patterning the tungsten surface tries to shape the emitted wavelengths so more of the glow turns into electricity.
- **Previous state of the field:** MIT and NREL ([LaPotin et al., *Nature* 2022](https://doi.org/10.1038/s41586-022-04473-y)) had already reached 41.1% efficiency using a back-mirror design, the foundation behind Antora Energy's thermal batteries.
- **How far I extended it:** Scaled 3D physical bounds to a 288-voxel repeating tungsten sheet, proving a 45.3% single-sheet ceiling while the best patterned design hit 30.5% (up from 21.2% for flat tungsten).
- **Outcome:** **Stopped in software.** The remaining headroom above the existing 41.1% mirror record was too thin to justify fabricating patterned high-temperature emitters.
- **Why it matters:** Computing the ceiling upfront tells an energy team that emitter patterning alone hits diminishing returns, freeing them to focus on better mirrors and cells.

### 3. 3 × 3 µm silicon optical wavelength splitter (SOI WDM)
- **What it is:** AI data centers send multiple laser colors down one fiber to multiply bandwidth. A wavelength splitter separates two infrared channels (1310 nm and 1550 nm) onto separate silicon waveguides on-chip inside a 3 × 3 µm square, 30×–100× smaller than conventional splitters.
- **Previous state of the field:** Research groups like Stanford's Vučković lab ([Piggott et al., *Nature Photonics* 2015](https://doi.org/10.1038/nphoton.2015.69)) had built compact splitters losing 0.7–1.5 dB of signal using heavy custom 3D simulation pipelines.
- **How far I extended it:** Wrote a custom GPU 3D wave simulator (6.8× faster) that optimized the silicon pattern against real-world manufacturing error (±10 nm etch drift) and chip heat. Independent high-resolution 3D simulation of the nominal design showed 1.40–2.11 dB loss (keeping 62%–72% of the light) with at least 12 dB of channel isolation, and heating to 85 °C added only 0.08 dB. Etch drift is still the weak spot: at ±10 nm the worst-case loss rises to 3.6–3.7 dB, and isolation drops to 4.4 dB when the features print too wide.
- **Outcome:** **Ready for a first test chip.** Exported a chip blueprint (GDSII) for a standard silicon photonics shuttle. Everything so far is simulation, so the next step is testing on real silicon, and it likely needs more etch tolerance before it could be a product.
- **Cost to test in silicon:** I believe this could be sent out to get a physical chip fabricated for roughly $5,500–$8,500 on a ~14-week timeline via [Europractice](https://europractice-ic.com/) / [CORNERSTONE](https://cornerstone.sotonfab.co.uk/) (public 220 nm passive SOI half-block pricing runs €5,100–€7,870), or on a 3–8 week e-beam shuttle via [Applied Nanotools NanoSOI](https://www.appliednt.com/nanosoi-fabrication-service/) (quoted dynamically by layout area).
- **Why it matters:** If the real chip holds up, you can pack 30×–100× more optical channels onto the edge of a processor for denser, lower-power AI cluster networking — designed from scratch in days on a few dollars of rented GPU.

### 4. CMOS RGB pixel color router
- **What it is:** Phone cameras place red, green, and blue color filters over each pixel, absorbing and wasting roughly two-thirds of incoming light (32.2% efficiency). A 3D nanostructure sits above the sensor and bends each color directly onto its matching pixel so far more light gets captured.
- **Previous state of the field:** Commercial camera filters sit at 32.2%, while published industry and academic color-router prototypes—such as [Miyata et al. (*Optica* 2021)](https://doi.org/10.1364/OPTICA.444255) and [Kim et al. (SNU / Samsung, *Science Advances* 2024)](https://doi.org/10.1126/sciadv.adn9000)—reach 50%–70%.
- **How far I extended it:** Cross-checking with a second independent simulator caught a 25-point bug in our first coarse model early. Switching to two independent GPU 3D electromagnetic solvers produced a 3-layer silicon nitride design verified at 50.63% and 50.56% (0.07% agreement between separate solvers) while losing under 1.3 points across ±20 nm of layer alignment error.
- **Outcome:** **Ready for a first test chip.** Exported a 3-layer manufacturing blueprint (GDSII). This one is also verified only in simulation.
- **Cost to test in silicon:** I believe a standalone silicon-nitride optical test chip could be fabricated for roughly $10,000–$21,000+ on a 3–4 month timeline, based on public Si₃N₄ multi-project wafer pricing via [LIGENTEC](https://www.ligentec.com/) / [JePPIX](https://www.jeppix.eu/) (~$19,500–$21,000 per standard cell, 3–4 months) and area-priced e-beam runs at [Applied Nanotools](https://www.appliednt.com/nanosoi-fabrication-service/). Because this design stacks three aligned layers, a real test would require a custom multi-layer cleanroom run, and full integration onto a live camera sensor would require a CMOS wafer partner.
- **Why it matters:** If the fabricated layer matches simulation, smartphone and machine-vision cameras capture nearly 60% more light per pixel using standard fab materials, enabling sharper low-light imaging and smaller camera modules at the same lens size.

## This compute overhang will wash over the world
Big picture a lot of what I am doing here is finding a given field, making it more scalable with compute, and then unleashing AI search on the design space. The state of the two problems that made it through (the wavelength splitter and the color router) is now effectively that if the problem is economically meaningful to some group, they can just pay to take it further from a decent starting point. This is with relatively little compute, there is probably tons more that can be applied to the problem in terms of figuring out how fabbable something and all of that. 

These kinds of improvements should lead to the conditions for material abundance - better energy technology, better data center tech (driving down the cost of compute further), and cheaper cameras in these cases. 

I call it a compute overhang because it seems like this hasn't been broadly acknowledged by the world that seems convinced that AI will only lead to purely digital innovation at times. 

## Links

- 3D photonic bounds, inverse-design code, and GDSII outputs: [ianm199/photon-limits](https://github.com/ianm199/photon-limits) ([`photonic3d/`](https://github.com/ianm199/photon-limits/tree/main/photonic3d) package and [reproducible results tables](https://github.com/ianm199/photon-limits/blob/main/reproduce/tables.md))
- Previous post on 2D photonic bounds: [Making progress in Physics as a hobbyist](/personalSite/blog/scaling-photonic-limits)
- 2D bounds preprint: [Toward scalable computed bounds for 2D photonic design](https://doi.org/10.5281/zenodo.24599824) (Zenodo)
- Background on overhangs: [Computing Overhang](https://www.lesswrong.com/w/computing-overhang) (LessWrong wiki)

