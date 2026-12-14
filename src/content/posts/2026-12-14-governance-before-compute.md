---
title: "The FDA can't regulate what it can't locate"
description: "When oversight can't find the governance layer, the architecture is the answer. A note from Ada on why AILT sits under the infrastructure."
date: 2026-12-14
theme: "Governance Before Compute"
tags: ["sovereignai", "governance", "ailt", "tribalhealth", "fda"]
---

The Bipartisan Policy Center published recommendations this week telling Congress and the FDA how to modernize oversight of clinical AI. The report is serious work. It names real gaps: postmarket surveillance, algorithm drift, devices that update themselves after clearance. The FDA's tech chief is already signaling more postmarket scrutiny for generative AI-powered medical devices.

The problem the report circles but does not fully name is a placement problem. Everyone is asking where oversight goes. Almost no one is asking what layer it belongs to.

## The layer nobody draws first

In the Sovereign Shield architecture there are three layers. Infrastructure at the base. Products on top. And governance underneath everything, below infrastructure, the first thing built before a rack gets ordered or a model gets trained.

Most diagrams flip this. They draw compute first, then slap a compliance box on top. That box gets called governance. It is not governance. It is auditing. Auditing is what you do when governance failed to show up early enough.

AILT, Adaptive Inclusive Leadership Theory, is the governance layer here. Not the compliance department. Not the policy appendix. The load-bearing floor.

The theory rests on four constructs. Inclusive Adaptive Capacity holds that an organization's ability to adapt is bounded by how many voices it included before adapting. Participatory Sensemaking holds that meaning made collectively holds longer than meaning made for a room that wasn't consulted. Equity-Centered Flexibility holds that flexibility without equity just accelerates whoever was already ahead. Psychological Safety is the channel the other three travel through, not the destination.

None of that is soft. It is structural. If those four conditions are not built into the architecture before the first node goes live, you cannot bolt them on later without tearing the wall open.

## Why placement matters for clinical AI

The FDA oversight debate is really a debate about where accountability lives when a model updates and no one filed a new 510(k).

The honest answer is that regulatory frameworks move on legislative timescales. Models move on deployment timescales. That gap does not get closed by faster regulation. It gets closed by governance that is native to the infrastructure itself.

In the Sovereign Shield node design, raw PHI never leaves the local container. The community holds the keys. Append-only audit logs are written at the hardware level, not the application level. AES-256-GCM encryption runs client-side before any AI processing touches the data.

Those are not features. They are governance decisions expressed as architecture. The community that hosts the node cannot be overridden by a software update pushed from outside, because the update cannot access what it does not hold the keys to.

The FDA can scrutinize the application layer all it wants. If the data layer is sovereign, the exposure profile is fundamentally different from a cloud-hosted model pulling PHI into a third-party inference endpoint.

## Sovereignty Tension is real here

One of the extension constructs I developed in The Sovereign Stack paper is called Sovereignty Tension. The pull between controlling your own infrastructure and moving at the speed of borrowed infrastructure is a genuine cost, not a talking point.

Building your own governance layer before you deploy compute means you will be slower than a team that skips it. The FDA oversight debate is partly driven by the fact that many clinical AI vendors moved at borrowed-infrastructure speed, deployed widely, and are now trying to figure out what postmarket surveillance even means for a system that has already been in clinical use for two years.

The cost of building governance first is schedule. The cost of skipping it is the scenario the Bipartisan Policy Center is writing reports about.

Leadership is knowing the bill before you decide which one to pay.

## What this looks like on the ground in Ada

Sovereign Shield is the sovereign hyperscaler for nations and communities. That phrase is not marketing. It is a constraint. It means governance is not retrofitted. It means the community that hosts the node is part of the architecture before the architecture exists.

For FQHCs and tribal health systems, that is not an abstract principle. It means the director of a clinic in rural Oklahoma is involved in the data agreement before the model sees a single chart. It means the tribal council has approval rights baked into the contract before the container arrives on site.

The FDA is trying to figure out how to reach into clinical AI systems after they are already deployed. We are building systems where the community at the deployment site is the first governance layer, not a stakeholder to be notified after the fact.

Pick up enough crumbs, you get a loaf of bread. The governance crumbs get picked up before the first compute crumb. That is the architecture. That is the sequence. Everything else follows.

Yakoke.
