---
title: "Level 7: The Product Owner"
description: "My team of AI agents turned me into an HR manager. So I'm overwriting Level 7: describe what you want, let the wish machine build it, and check the proof."
date: "2026-12-23"
author: "Jeroen Gordijn"
tags:
  - AI
  - Workflow
  - Tools
publish_status: draft
---

In August I wrote [Level 7: The Team Captain](/blog/level-7-the-team-captain/). I had a team of AI agents with their own names, roles and memory. It was a fun experiment, but I no longer think it's the next step on [the ladder](/blog/the-ai-coding-ladder/). So I'm overwriting it.

## I became the HR manager

Ada, Athena, Merlin, Tyto and Iris were supposed to take work off my hands. Instead, I was busy keeping them in line. I wanted to work on my product and ended up running the HR department.

Picking up several tasks at once was a challenge too. When I gave the team a second assignment while they were still working on the first, the two got mixed up.

## Describe what you want

The new Level 7 is **The Product Owner**.

At Level 6, The Architect, I was still close to the technology. I wrote the spec and thought about how the system should be built. A product owner takes a step back from that and focuses on the product. I describe what I want and the wish machine gets to work. When it's done, it shows me the result.

That last part is essential. I don't read the code, so I need another way to know that it works. I ask for proof: screenshots, or a video of the feature in action. I wrote more about that in [2027: The Year Pull Requests Died](/blog/the-year-pull-requests-died/).

## One thread per feature

I still want to work on several features at the same time. Now every feature gets its own thread, with its own context. One thread knows nothing about the assignment in the other, so there is nothing to mix up.

I start a thread, describe the feature and move on to the next one. When a thread is done, I look at the proof. Is this what I wanted? Then it's finished. If not, I say what should be different.

## Goodbye TUI

Last year I wrote in [2026: The Year the IDE Died](/blog/the-death-of-the-ide/) that we would trade the CLI for "nice pleasant dashboards with good overview and easy to switch between agents". For me that has now happened. I no longer use a TUI, but a graphical UI. In my case that's [T3 Code](https://t3.codes).

The biggest advantage? It works from my phone. I can give new instructions from anywhere. And when an agent has a question, it pops up and I answer it. The work doesn't have to wait until I'm back at my desk.

## Make ambitious wishes

The things I ask for have changed as well:

> "Make sure the answer is there within 1 second."

> "Make the app at least twice as fast."

I don't say which query is slow or where a cache should go. I don't dive into the code to find out either. That's up to the wish machine. My job is to set the bar, and to set it high.

Wishes like these are also easy to check. There is a number in them. Measure before, measure after, and show me both.

## Technical knowledge still helps

So can anybody do this? You don't need to write the code, but it helps to understand the technology.

Say the agent proposes [Cloudflare Durable Objects](https://developers.cloudflare.com/durable-objects/). It's useful to understand why that's a good option when many users work on the same live document. For another product you may want a regular service with a [Supabase](https://supabase.com) backend. Or [PocketBase](https://pocketbase.io), because one small server is all you need.

These choices affect what your product can do, what it costs and how you run it. That makes them product decisions too.

## Level 7 on the ladder

* **Control**: Full+. The agent has the same control as in level 6. I let go of more.
* **Context**: The project + the tools + the wish. Each feature has its own thread.
* **The Good Part**: Thinking about the product. You decide what it should do and how good it should be, and you work on several features at once.
* **The Bad Part**: Vague wish, wrong product. The wish machine builds what you ask for, also when you ask for the wrong thing. And without proof, you're just hoping that it works.

The Team Captain lasted four months. Let's see how long the Product Owner gets to keep the job.
