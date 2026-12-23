---
title: "Level 7: The Product Owner"
description: "A team of AI agents made me an HR manager. So I'm redefining level 7. Feed the wish machine, and check the proof."
date: "2026-12-24"
author: "Jeroen Gordijn"
tags:
  - AI
  - Workflow
  - Tools
cover: /images/ai-wish-machine.png
publish_status: draft
---

In August I wrote [Level 7: The Team Captain](/blog/level-7-the-team-captain/). I had a team of AI agents with their own names, roles and memory. It was a fun experiment, but it was a pain to maintain and the further I got with it, the more apparent it became that this should not be the next step on [the ladder](/blog/the-ai-coding-ladder/).

## I became an HR manager

Ada, Athena, Merlin, Tyto and Iris were supposed to take work off my hands. At first it seemed like they were collaborating nicely and delivering features as a team. However, as time progressed I was busy keeping them in line. Ada (the coordinator) started implementing the feature and I needed to correct it. Tyto (the reviewer) did the review, but also started making small changes. I wanted a highly productive team to work on my product, but ended up running the HR department. The team captain is an HR manager.

Another challenge was picking up several tasks at once. When I gave the team a second assignment while they were still working on the first, the two got mixed up.

## Describe what you want

The new level 7 is **The Product Owner**.

At level 6, The Architect, I was still close to the technology. Writing specs and designing the feature was a big part of the work. The models have improved so much that I no longer think that is necessary. As a product owner I describe what I want (either putting that in a ticket system, or directly in the prompt) and let the agent implement it. Small features are just a few sentences. This really feels like a "wish machine". When it is done, I'm presented with the result in the form of images or a video and I either accept, or give some instructions to steer it in another direction.

That last part is essential. Reading the code is a thing of the past. We need proof, so that I can really act as a product owner and steer the product, not the code. I wrote more about that in [2027: The Year Pull Requests Died](/blog/the-year-pull-requests-died/).

## One thread per feature

With this new setup, it is a lot easier to work on multiple features at the same time. Each feature is a thread in [T3 Code](https://t3.codes) and has its own context. When a thread is done, I look at the proof and if I'm happy with it, I let it merge to main. T3 Code helps me here, as it gives me a good overview of the threads that are running. When it is completed, I settle the thread and then it is out of my active view.

## Make ambitious wishes

With the improvements of the models, the things I ask for have changed too:

> "Make sure the answer is there within 1 second."

> "Make the app at least twice as fast."

I don't look at the code and don't assume where the slowness is coming from or how it can be solved. I just set the bar and the agent will figure out how to achieve it. Just make sure you raise the bar high enough. You will be surprised by what it will be able to achieve.

## Technical knowledge still helps

I do find that my background in IT still helps me make decisions on how to build systems. To deliver your system you need to have a server, or other means to store data and run backend logic. Your agent will probably help you and set something up, but without any background this can be challenging and hard to understand.

Recently I started experimenting with building the backend with [Cloudflare Durable Objects](https://developers.cloudflare.com/durable-objects/). Without a technical background it would be difficult to understand what it is and use it to develop a system. I still don't know the finer details or exactly how to build on top of it, but that part is handled by the agent.

## Level 7 on the ladder

* **Control**: Full++. The agent has more control than in level 6. Less specification input, so more control for the agent.
* **Context**: The project + the tools + the wish. Each feature has its own thread.
* **The Good Part**: Product thinking. You take a step back compared to level 6. Features are all that matter. Technical details move even further into the background. Give more control to the agent. Exactly like product owners work with software developers.
* **The Bad Part**: No idea how it is implemented. As a proud software engineer you no longer deliver software. You deliver features. If the agent makes a bad design decision, you have no clue.

## What's next

The Product Owner feels better and more productive than the Team Captain. I get more done and have a lot of fun improving the products I'm working on. The biggest gain is to work on multiple features at the same time.

Will there be a next level? Probably, and I will write about it when I find it.
