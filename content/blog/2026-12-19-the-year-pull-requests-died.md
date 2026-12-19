---
title: "2027: The Year Pull Requests Died"
description: "AI agents deliver features faster than teammates can approve them. Why the pull request is losing its value, and what proof should replace it."
date: "2026-12-19"
author: "Jeroen Gordijn"
tags:
  - AI
  - Workflow
cover: /images/pull-requests-died.png
publish_status: draft
---

Last year I wrote [2026: The Year the IDE Died](/blog/the-death-of-the-ide/). The end of 2026 is near and if you are still using an IDE today then you're doing something wrong. This year I didn't open my IDE once and even the editor is becoming obsolete. But the IDE is not the only thing that is dying. The pull request is next.

Nobody likes to chase teammates to approve the PRs. This was always annoying, but with only one or two PRs per week, not so much of a problem. Now with several PRs per day this is more overhead than value.

## It's about the product

It's all about the product, not the code itself. Models got so good that they can provide good proof in screenshots and videos. That is the thing I'm using to convince myself that the change is correct and working.

Models these days are so good that the code they produce is as good as, or better than the human-written equivalent. Sifting through the code, as we used to, to review what was being produced and check for errors should no longer be our main focus. Instead, we should treat the AI as a wish machine that delivers functionality. Our job is to verify that functionality, not the code.

Many developers take pride in writing code, but writing code was never the goal. Companies don't care about the code, they care about the product. So we need to deliver.

## Slow software development

The real problem we have now is speed. Getting the change into production. Most processes are built around software change being slow and expensive. But that's no longer the case and we should adapt accordingly.

Many of the steps in our software development processes exist because software development used to be slow. Take the process of creating a pull request. Building, testing again on CI and then waiting for a human to approve. It's all about preventing errors from ending up on the main branch. That's because once an error is on the main branch, it's a pain to fix and takes a long time. Nowadays, however, we can respond quickly and push a fix back onto main. Issues are resolved in minutes, not hours. Last month I broke main twice in one day. Both times it was fixed before anybody noticed. So I'd rather get my change onto main as fast as possible and occasionally need to fix something than try to prevent errors from ending up on main.

## Compliance theater

Many companies require pull requests. These companies need to reconsider what they are trying to achieve with the pull request process. AI doesn't make small changes. It solves complete features in one go. Forcing AI to split work into small PRs only makes the AI slower, just to make it easier to review. Who's reviewing a 2000 line change with full attention? Nobody. Reviewing becomes a chore. It's scroll to the bottom, type *"LGTM"* and approve. We're performing compliance theater. Compliance doesn't ask for a pull request. It asks for control.

## Show me proof

The question we should ask ourselves: "If I'm not looking at the code, how do I know the feature works as intended? What proof do I need?" Let the model make proof. It can create instructive videos, screenshots, or a test report. Whatever you need to be sure that the feature works. Try to make a video with a voice-over, or visible pointers in the video that indicate what the video is trying to prove. This improves the quality of the videos and makes them much more useful. For back-end changes, I like to see the actual request and response, or created data.

The thread with the AI to implement the feature is the PR. That's where the proof should be so you can check it.

**Disclaimer**: How much risk you're willing to take depends on the kind of products you're making. If you work in healthcare, I fully understand that you want to vet your product thoroughly before it is deployed to production. In that case, the process of getting changes in is much stricter than when you're building a business application. But most software developers are building business applications.

As developers, we're slowly becoming product owners. We're no longer in the business of writing software. We are, however, still in the business of creating it.
