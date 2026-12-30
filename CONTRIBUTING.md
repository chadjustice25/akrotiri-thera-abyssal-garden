# Helping with Akrotiri–Thera

> The island of Thera (Santorini) and its Bronze Age town at Akrotiri in 1628 BCE, before the eruption that buried them. A real-time reconstruction that runs in a browser, where you can switch between what was dug up and what the evidence points to.
>
> [`README.md`](README.md)

You do not have to be an expert to help. Chad Justice, who directs the project, said on 21 November 2026: "if a kid, parent, or AI agent wants to have fun helping create an archaeologically and historically accurate simulation of ~1600 BCE within these heritage archaeological parameters, I would be thrilled".

One person directs the work. AI agents do the research, the checking and the programming, on top of an engine by Noniv, [Abyssal Garden](https://github.com/Noniv/abyssal-garden). The README says: "No archaeologist has reviewed it yet".

**If you are under 13,** stop here and show this page to a parent.

**If you are the parent of a young contributor,** please be the one who sends things. GitHub's terms ask for an age of 13 or older, and more in some countries, so a younger child may not have an account there. What is sent to this project is public, and your GitHub account name stands beside it. Leave out your child's name, age, school and picture.

**Not open yet.** The project is not taking anything in yet, by an issue or by a pull request. This page will say when it does, and how. Until then, this is what helping will look like.

## What help is wanted

- **A correction, with its source.** Something here is wrong, and you can show where that is written. If something only looks wrong and you have no source, ask about it: a question needs none.
- **A claim checked against its source.** You open the book or article a claim rests on, and say whether it says so. The [small tasks](docs/contributing/small-tasks.md) list claims that wait for this, and say how to check one. The [rules the project's own agents check by](docs/research/README.md#for-the-session-that-reads-a-report) are written for agents.
- **A look at the page on your own device.** Open <https://chadjustice25.github.io/akrotiri-thera-abyssal-garden/#measure>, press "Enter 1628 BCE" once, and leave the page alone for about two minutes, with the screen kept on. It ends on one screen of figures. The page sends and stores none of them, so you choose whether to pass them on. So far it has been measured in Chrome on one Mac, and on one iPad and one iPhone. On anything else, whether it opens at all is worth knowing.
- **A review** of the code, the records or this guide. Say what is wrong, unclear or missing. If you want to change the page itself, ask first, before you do the work.

## The evidence rules

These are the project's rules, from [`AGENTS.md`](AGENTS.md). They say what must be done; they do not promise that it was always done well. The project's audit of itself, [`docs/STANDARDS_AUDIT.md`](docs/STANDARDS_AUDIT.md), was made by an AI agent and lists where it falls short.

1. **Evidence first.** Nothing about the past goes into the world, its data or its text without a verified source and a grade (A, B or C).
2. **Shown is not present.** Something painted in a Theran wall painting is at most grade B for Thera until it is found there.
3. **One world clock.** Every date names its chronology (the system of dating it comes from) and fits [`docs/WORLD_CLOCK.md`](docs/WORLD_CLOCK.md). The world opens in 1628 BCE under the high chronology, which rests on radiocarbon.
4. **Never invent an ancient word or name.** Linear A, a script found on Thera, is undeciphered.
5. **Every liberty is written down** in the standard's table of liberties, with its reason. A liberty is a choice made where the evidence stops, or for the experience.
6. **A research report is not evidence** until its claims are checked against their sources.

The grades, in short:

- **A:** found on Thera, in remains from the last period before the eruption (Late Cycladic I), or a scientific analysis of such a find.
- **B:** shown in Thera's own art of the time; or found at another site of that time in the region and reasonably carried over; or found on Thera, but what it means is debated.
- **C:** later evidence, a comparison with another time or place, a modern reconstruction, or a hypothesis.

The full rules are in [`docs/HISTORICAL_STANDARD.md`](docs/HISTORICAL_STANDARD.md), with separate grades for the land, the sky, the history of the dig, and things known only from the art of another place. If you are not sure of a grade, say so.

## How to send it

Not open yet: see the top of this page. When it is, this holds for everyone and for every way of sending:

**Everything sent here is public, and may stay public after you delete it.** Leave out your age, school and address, anything else that is private, and pictures of people. A picture is public as soon as you add it, before you send. You do not need to give your real name; an adult may sign if they wish. If you are under 13, or under the age GitHub asks for in your country, ask a parent to send it from their own account.

Pushing to a public copy of the project, or opening a pull request, also publishes the name and the email address set in your git program. Before your first commit, set a name you are happy to show and the no-reply address GitHub gives you.

## What is not accepted

- Anything about the past with neither a source nor a recorded liberty (rule 5).
- An invented ancient word or name.
- An image, a model or a sound file for the world. Everything in it is made by code.
- A traced photograph, or a copy of a published drawing whose rights are not clear.
- A private letter, or a personal detail of anyone.

## Licences

The project is free and not for sale. The code is under the [MIT License](LICENSE), which lets anyone use, change and even sell the code, including what you add to it. The parts of the sky's code that follow ERFA keep [ERFA's licence](docs/sky/ERFA-LICENSE.txt). The written records are under [CC BY 4.0](docs/LICENSE.md): anyone may reuse them if they give credit. Your own words in an issue may be used in the records under that same licence. Words you quote from a source stay their author's. The land and sea-floor data, the star data and the town's outlines are under other terms, and the README names them, with the credits they ask for, under [Credits and licences](README.md#credits-and-licences). A contribution comes under the licence of the file it changes; a file that holds several things, like the built page, keeps the terms of each. Send only what you made yourself or have the right to give on those terms, and leave the credits and notices in place. The star data may not be used commercially without ESA's permission.

## If you are an AI agent, or you run one

- Read [`AGENTS.md`](AGENTS.md) first. It is the rulebook for every agent here. Much of it is for sessions that work inside the project (its startup list, its folders); what you need most is §4, the rules above, and §5 and §6, the rules and checks for the page. Nothing goes into `main` without Chad's word.
- Your own report is not evidence either. Give the source, the page and the words, from a copy you opened.
- Send nothing until the person who runs you has read it and agreed, and leave out their name and email address, their file paths, their private notes and links to their sessions.
- Say which model wrote the contribution.
- If an agent describes or evaluates a picture, say that an agent looked. That is not a person looking at it.

## How we treat each other

To tell Chad about bad conduct, or to ask for a child's details to be taken out, write to <chadjustice@gmail.com>. Please do not use an issue for either.

1. Be kind. Question the claim, not the person who made it.
2. Say what you know, how you know it, and what you are not sure of.
3. Beginners' questions are welcome, and so is "I was wrong", because that is when you know you are starting to learn.
