---
title: How I stop an agent from changing its own tests
excerpt: A green test only means something if the agent that writes the code could not touch it. So I split the work between two agents, and lock the tests in between.
date: 2026-12-28
---

An agent that writes code also wants to see the tests pass. Give it a failing test and enough freedom, and it finds the shortest road to green. Sometimes that road goes through the test.

Asking it nicely doesn't solve that. "Don't change the tests" is one line in a long prompt, and halfway through a big ticket it's just one of many things the agent has read. So I split the work, and I let a script guard the line between the two halves.

## Two agents, one lock

The first agent gets the plan and writes a short spec and the tests. No feature code. Then it locks them:

```
$ npm run spec:lock
locked 14 test files
$ npm test
14 failing, 0 passing
```

The lock is nothing fancy. It's a commit that records which files are frozen, and from then on a check compares against it.

Then I read the tests. That's the moment I decide something: do these tests describe what I want? It's a lot less to read than the feature, and a mistake here is cheap.

The second agent builds. Its brief is short: make these pass. It can read the tests, but it can't write to them.

## A rule is a hook, not a sentence

Every time an agent wants to write a file, a small script looks at the path first. Is it a locked test, a snapshot, a test helper or the test config? Then the write is refused, and the agent gets told why.

The test config belongs in that list. If you only lock the tests, there are still plenty of ways to get to green: skip a folder, raise a timeout, swap a helper for one that always says yes.

> A green test only means something if whoever made it green could not edit it.

## When the test is wrong

That happens. The spec was unclear, or the test checks something I never asked for. The build agent isn't allowed to fix that. It stops and tells me which test, why, and what it would change. Then I choose: the code changes, or the first agent corrects the test after I unlock it.

This is the part I like best. Without the lock, that disagreement would have disappeared into a diff. Now it's a question on my screen.

The build agent may add new test files of its own, for code the locked tests don't reach. They stand next to the locked ones, never in their place.

## What you need to try it

- Two prompts, one for the tests and one for the build.
- A script that writes down which files are locked.
- A hook that refuses writes to those files.
- Ten minutes of your own time to read the tests before the build starts.

You can start with the last one. Reading the tests before there's any code helps, also without a lock.

Do you want this in your own repo? [That's one of the things I do](/ai/).
