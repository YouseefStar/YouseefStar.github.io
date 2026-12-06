---
title: "Software You Can't Reboot by Hand"
description: "A satellite can't be power-cycled by a technician. How time-tagged commands, telemetry and careful in-orbit updates shape space software."
date: 2026-12-03
tag: "Systems"
cover: "1446776811953-b23d57bd21aa"
coverAlt: "Earth with a satellite in orbit"
---

Nobody can walk up to a satellite and turn it off and on again. Once it is launched, every fix, every change of plan and every apology has to travel as radio — and the radio link is only open for a few minutes per pass.

That single constraint explains most of how space software is written.

## Commands that wait

Because contact is brief, operators don't fly a satellite by joystick. They upload **time-tagged commands**: instructions that sit in onboard memory and execute at a chosen moment, long after the link has closed. The spacecraft spends most of its life following a schedule it was handed earlier.

## Telemetry is the only window

You can't look at a satellite, so you read it. Housekeeping telemetry — temperatures, battery voltage, attitude, error counters — comes down during each pass, and engineers judge the health of a machine hundreds of kilometres away from a few dozen numbers. Choosing *which* numbers to report is a design decision as important as any feature.

## Updating something 500 km away

Patching software in orbit is possible, but it's the riskiest thing you can do. The usual shape is conservative: stage the new image next to the old one, verify its checksum, boot into it, and keep the old image around as a fall-back if anything looks wrong.

## The lesson I take from it

Design the update and recovery path before the first feature. For ordinary products the question translates well:

> How would I fix this if I could only send one small message a day?

If the answer is "I couldn't", the design isn't finished.
