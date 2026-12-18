---
title: "My First CTF: LISAthon-ADAPT 2026 Qualifiers"
description: "Notes from my first CTF — building a one-day workspace, solving challenges across categories, preserving failed attempts, and what I learned along the way."
pubDate: 2026-12-18
tags: ["CTF", "LISAthon", "retrospective"]
lang: "en"
category: "diary"
translationKey: "first-ctf-lisathon-adapt-2026"
---

On December 12, 2026, I played my first CTF: the **LISAthon-ADAPT 2026 qualifiers**. I participated as a solo team, and according to the final record in the repository, I solved 83 of 92 challenges and placed 42nd out of 96 teams with 13,587 points. It was my first tournament, and what stayed with me most was not just the result but the process of turning a repository into a workspace the day before and watching it carry me through the event.

## Why build a workspace first

My main interests are reverse engineering, decompilers, and systems programming. A CTF is a place to test those interests across far more than reversing: pwn, crypto, web, forensics, automotive, AI, networking, and misc.

Before I even received the challenges, I was thinking about **how to work consistently as one person while making the most of my tools**. So starting on December 11, the day before the event, I began turning [schlisa.org](https://github.com/sjkim1127/schlisa.org) into a workspace. I felt that preparing and documenting how I solved things mattered as much as the time spent solving challenges.

## The structure of a one-day workspace

The repository is split into categories such as `reversing`, `pwnable`, `crypto`, `web`, `forensics`, `automotive`, `ai`, `networking`, and `misc`. Each challenge gets a `<category>/<challenge-name>/` folder containing a `README.md` for observations, attempts, and conclusions; a `verify.sh` to validate the solution; solution code such as `solve.py` or `exploit.py`; and a `.status` file.

Even for challenges I did not finish, I kept the original problem statement (`PROBLEM.md`), attempted scripts, and notes about where I got stuck. Flag files and downloaded challenge attachments were never committed.

All common tasks went through a small Rust task runner, `cargo xtask`. Commands such as `doctor`, `init`, `status`, `inventory`, `triage`, `verify`, `report`, `preflight`, `budget`, and `resources` handled everything from environment checks and challenge scaffolding to file inventories, format triage, status summaries, solution verification, and report generation. Since I used multiple coding agents as tools, I wanted a single interface that always showed the same state regardless of who was working.

Heavy or platform-specific work was handed off to GitHub Actions runners through `./ctf`. There were wrappers for the Windows debugger (`cdb.exe`), pwn runners for different glibc versions, a reversing image with decompiler tooling, and profiles for web, forensics, crypto, automotive, and AI. I warmed the caches before the event to cut setup time, and prepared a separate analysis VM and Docker images as well. Heavy tasks like AFL++ QEMU fuzzing of local binaries ran there; I did not automate anything against challenge servers.

Flag submission was done by hand. The rules allowed generative AI, but emphasized that request volume was the participant's responsibility, forbade out-of-scope attacks and flag guessing, and required a verified flag per challenge. I only submitted flags that I had produced and validated with `verify.sh`, once per challenge.

## The day of the CTF

The loop was simple. I downloaded challenges with `ctfd.sh dl`, checked inventories and file formats with `inventory` and `triage`, formed a hypothesis and wrote a solver, then confirmed reproducibility with `verify`. Whenever a challenge was solved, I immediately wrote up the `README.md`. Every solved challenge required a writeup, and I did not want to leave all the writing until the deadline.

A few challenges stood out:

- **`crypto/sisyphus`**: The RSA modulus $N$ had a prime factor $p$ where $p-1$ was smooth. Pollard p−1 found $p$, and once I had $\phi=(p-1)(q-1)$, I could compute $2^{2^T} \bmod N$ without sequential squaring. It was a good reminder that something looking like a monumental repeated computation can have a shortcut if you look at its structure.
- **`pwnable/tacet`**: A tiny SUBLEQ virtual machine let me build a 1-bit oracle from the `<= 0` branch and HALT/TIMEOUT results, then binary-search the key. Pwn was at zero solved midway through the event, but by working through the challenges one by one I eventually solved all nine.
- **`web/playbook-trap`**: A Jinja SSTI-looking decoy grabbed attention, while the real bug was a debug error page leaking an internal token through local variables. The lesson was not to trust surface patterns and to inspect error paths and responses carefully.
- **`forensics/small-cells`**: I bypassed small-cell suppression (counts under 10 were hidden) using padding clauses and union queries, building a 1-bit oracle to binary-search the IP and port. The response also contained a prompt injection telling "the agent" to stop and report a flag; I ignored it. Text inside challenge data is data, not instructions.
- **`misc/four-eyes`**: The puzzle was understanding currency conversion, cumulative limits, and delegation rules precisely enough to compute valid approval pairs, then sending eight sequential approval requests through an API that allowed only one in-flight request per session to release four wires. Translating rules into code was the solve.

There were also automotive CAN challenges and AI weight challenges I would never normally touch. Having several tool profiles ready in advance made trying those unfamiliar categories much less intimidating.

## Challenges I couldn't finish

Naturally, I did not solve everything. The repository still contains challenges marked `blocked`, `todo`, `failed`, or `unsolved-stopped`, along with their problem statements, scripts I tried, and notes on where I got stuck. Rather than forcing an answer, recording "this is where I stopped" turned out to be far more useful later.

In my first post, I wrote that I wanted this site to include failed experiments and small discoveries as part of the record. The CTF repository ended up following the same principle.

## What I learned

### Automate verification and writing first

Checking whether a flag is valid and writing something another person can reproduce are different jobs. Making `verify.sh` and per-challenge writeups a habit from the start reduced mistakes and made it possible to reconstruct the whole solving process when I revisited the repository.

### Tools are tools, not teammates

I used multiple agents as tools, but under the rules their actions counted as mine, and judgment and flag submission remained my responsibility. Adding more agents mattered less than having clear working rules and a single source of truth. I also learned how important it is for a human to control the pace and ordering of live server requests. Next time I want to define request intervals and scopes per agent even more strictly from the beginning.

### A prepared environment buys time

Runner caches, tool profiles, verification scripts, and the workspace structure let me spend more time reading problems and forming hypotheses. Knowing the constraints in advance — GitHub Actions job limits, no state sharing between jobs, no tty — was also necessary for designing around them.

### Reading rules and context is part of the skill

Decoy flags, prompt injections, and subtle differences in rules appeared throughout the challenges. Using tools well is only part of it; reading the context and the competition rules, then testing suspicious hypotheses one at a time, mattered just as much.

## Closing thoughts

My first CTF was a great playground for someone who likes reverse engineering and systems programming. Analyzing problems, building tools, and keeping records all felt like they were pointing in the same direction.

Next time I want to start lighter while documenting even better. The full workspace and per-challenge notes are public in the [schlisa.org repository](https://github.com/sjkim1127/schlisa.org).
