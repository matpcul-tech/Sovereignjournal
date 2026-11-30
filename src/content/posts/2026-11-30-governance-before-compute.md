---
title: "The University of Utah got the ARPA-H award. Who owns the room?"
description: "ARPA-H just funded a national health platform. The governance question that funding never answers is the one that breaks these things."
date: 2026-11-30
theme: "Governance Before Compute"
tags: ["sovereignai", "governance", "ailt", "tribalhealth", "infrastructure"]
---

The University of Utah just received an ARPA-H award to build a secure national health platform. That is real money for real infrastructure, and I am not arguing against it.

But here is the question ARPA-H funding never answers: who owns the room where the rules get made?

Not the servers. The room.

## The layer nobody draws first

Every architecture diagram I have ever seen puts compute at the bottom and governance at the top, like governance is the last thing you add after the hard work is done. A ribbon on a rack.

At Sovereign Shield, we flipped it. Governance is Layer 1. Infrastructure sits on top of it. Products sit on top of that.

That is not a philosophical preference. It is an engineering decision.

Here is why. If you build infrastructure first and governance second, the infrastructure encodes the assumptions of whoever built it. By the time the governance layer arrives, the decisions are already baked in. The data flows are established. The access controls follow the vendor's defaults. The community the platform was built to serve is a customer, not an architect.

I watched this happen in rural health for a decade before I started building. A system arrives. It is HIPAA-aligned, certified, well-intentioned. The clinic staff adapts to it. The community adapts to it. The sovereignty of the people it serves is never on the requirements list because nobody in the original room thought to ask.

## What AILT actually does in this architecture

Adaptive Inclusive Leadership Theory has four core constructs. Inclusive Adaptive Capacity. Participatory Sensemaking. Equity-Centered Flexibility. And Psychological Safety as the channel the other three travel through.

In a leadership classroom, those sound like principles. In a sovereign AI architecture, they are specifications.

Inclusive Adaptive Capacity means the architecture cannot adapt faster than the community can participate in directing the adaptation. A model that retrains on new data without community review is not adaptive. It is autonomous. Those are different things.

Participatory Sensemaking means the community is not a data source. It is a decision-maker. When the Sovereign Health LLM, trained on 41,000+ training pairs, surfaces a clinical insight at a node, the protocol for what happens next was written with the community, not for it.

Equity-Centered Flexibility is the one that most platforms miss entirely. Flexibility that does not center equity redistributes advantage to whoever was already ahead. A national health platform that is flexible enough to serve large academic medical centers and rural FQHCs equally on paper will serve the academic medical centers better in practice, every time, unless equity is a constraint in the design, not an aspiration in the press release.

And Psychological Safety, in this context, means something specific. The community has to believe the system will not be used against it before the community will give the system honest data. A node in an FQHC that serves Chickasaw citizens does not get honest input from patients who have a hundred and fifty years of reasons to distrust federal data collection. Safety is not a user experience feature. It is a data quality problem.

## Why governance has to come before compute

When we deploy a node, the community holds the keys. Not metaphorically. The encryption keys. Raw PHI never leaves the local infrastructure. The audit log is append-only. The community can see every query, every inference, every data movement.

That architecture is only possible because we decided on the governance model before we specified the hardware.

If we had bought the rack first, we would have bought a rack that connects to a central cloud. Because that is what racks do when nobody has told them otherwise yet. And once the data is flowing to a central cloud, telling it not to is a legal and contractual problem, not a technical one.

The University of Utah is going to build something real. ARPA-H money is serious. I hope the platform serves the communities that need it most.

But a secure national health platform is only as sovereign as the governance layer underneath it. And that layer does not get built by the team that builds the platform. It gets built by the people the platform is meant to serve, before the first line of infrastructure code is written.

That is what we are doing in Ada, one node at a time.

Pick up enough crumbs, you get a loaf of bread.
