// Buyer guides: evergreen pages that answer the questions buyers ask.
// These are separate from the daily journal. The daily writer, LinkedIn and email steps never touch them.
// To add a guide, add an object here. The page, the index and the sitemap pick it up on the next build.

const CAREIQ = "https://www.sovereignshieldtechnologies.com/careiq";
const CARECIRCLE = "https://www.sovereignshieldtechnologies.com/carecircle";
const COMPANY = "https://www.sovereignshieldtechnologies.com/";

export const guides = [
  {
    slug: "tribal-health-data-sovereignty-vendor-questions",
    title: "Seven questions to ask an AI vendor about tribal health data sovereignty",
    description:
      "What a tribal health program should ask before any AI vendor touches citizen data: who owns the model, the database, the keys and the hardware, and what happens when you leave.",
    updated: "2026-12-02",
    lede: "A vendor can say sovereign on every slide and still hold everything that matters. These seven questions separate ownership from branding. Ask them in writing. Keep the answers.",
    sections: [
      {
        h: "1. Who owns the model weights after it is trained on our data?",
        p: [
          "This is the question most contracts skip. If a model is trained on your people's language or clinical data and the vendor owns the result, your data left. It left as parameters.",
          "A good answer: the nation owns the weights of any model trained on its data, in writing, with no license back to the vendor for other customers.",
        ],
      },
      {
        h: "2. Where does the database live, and who can log in to it?",
        p: [
          "Ask for the physical location, the hosting company and the list of people with administrator access. A vendor who cannot name all three does not control the answer.",
          "A good answer names a location you can visit or a host you chose, and a short list of named roles.",
        ],
      },
      {
        h: "3. Who holds the encryption keys?",
        p: [
          "Encryption protects you only from people who do not have the key. If the vendor holds it, the vendor can read the data, and so can anyone who compels the vendor.",
          "A good answer: the nation holds its own keys, no other customer shares them, and the vendor cannot decrypt without the nation.",
        ],
      },
      {
        h: "4. Does our data ever train a model that serves someone else?",
        p: [
          "Pooled training is how one community's data ends up improving a product sold to another. Consent to care is not consent to train.",
          "A good answer: data never leaves the instance it was collected in, and any secondary use needs its own consent line.",
        ],
      },
      {
        h: "5. What reaches the outside AI model, exactly?",
        p: [
          "Many health tools send prompts to a commercial model. Ask what is removed first, where that removal happens, and what still gets through. Ask to see it run on a made-up patient.",
          "A good answer is specific about limits. A vendor who says nothing ever gets through has not tested it.",
        ],
      },
      {
        h: "6. Who owns the hardware?",
        p: [
          "Software running on rented servers can be switched off by the landlord. Ownership of the machine is what makes the other answers enforceable over time.",
          "A good answer gives a path to nation-owned hardware, even if the first phase is hosted.",
        ],
      },
      {
        h: "7. What happens when we leave?",
        p: [
          "Ask for the export format, the timeline and the cost. Ask what is deleted and how you will know.",
          "A good answer: full export in an open format, your weights and database go with you, and deletion is confirmed in writing.",
        ],
      },
      {
        h: "How Sovereign Shield answers these",
        p: [
          `I built <a href="${COMPANY}">Sovereign Shield Technologies</a> around these questions, so here are my own answers. The design is that the nation owns the model weights, the database, the hash code, the corpus and the hardware. Sovereign Shield owns the platform and services it. Data never leaves the instance it was collected in, and our models are never trained on a customer's instance data.`,
          "The honest part: no nation runs this today. The platforms are built and deployed. They have not yet run with live patient data, and the nation-owned hardware is a design, not an installed machine. Sovereign Shield is an independent, citizen-founded company. It does not represent the Chickasaw Nation or any tribal nation.",
          "The standard these questions come from is not mine. The CARE Principles for Indigenous Data Governance put authority to control at the center. The questions are that principle turned into things you can check.",
        ],
      },
    ],
    faq: [
      ["What is tribal health data sovereignty?", "It is a tribal nation's authority to govern how health data about its citizens is collected, stored, used and shared. In practice it means the nation, not a vendor, controls the model weights, the database, the encryption keys and the hardware."],
      ["What should a tribe ask an AI health vendor?", "Who owns the model weights after training, where the database lives and who can log in, who holds the encryption keys, whether the data ever trains a model that serves someone else, what reaches any outside AI model, who owns the hardware, and what happens on exit."],
      ["Does encryption make a health AI vendor sovereign?", "No. Encryption protects data only from people who do not hold the key. If the vendor holds the key, the vendor can read the data."],
    ],
    related: [
      ["Sovereign Shield CareIQ facts page", CAREIQ],
      ["CareCircle facts page", CARECIRCLE],
    ],
  },
  {
    slug: "ai-for-fqhcs-what-to-check-before-a-pilot",
    title: "AI tools for FQHCs: what to check before you pilot one",
    description:
      "A plain checklist for community health centers and rural clinics weighing an AI tool: the BAA, where patient data lives, EHR fit, who pays, and how to measure it against UDS.",
    updated: "2026-12-02",
    lede: "A community health center does not have a spare budget line or a spare nurse hour. An AI pilot has to clear five checks before it earns either.",
    sections: [
      {
        h: "1. Is there a signed BAA before any patient data moves?",
        p: [
          "A vendor that handles patient information for a health center is a business associate under HIPAA. That takes a signed Business Associate Agreement. It also takes agreements with the vendor's own hosting and AI providers if patient data reaches them.",
          "There is no official HIPAA certification. A vendor who claims one is being careless with words. Ask for the BAA, the security documentation and who has reviewed it.",
        ],
      },
      {
        h: "2. Where does patient data live?",
        p: [
          "Ask for the host, the location and whether your patients' data is ever mixed with another customer's or used to train a shared model. Ask whether the AI features can be turned off and what still works when they are.",
        ],
      },
      {
        h: "3. What does it do to the EHR?",
        p: [
          "The safest first pilot reads and never writes. A tool that sits beside the record and flags care gaps can be removed in a day. A tool that writes to the chart cannot.",
          "Ask whether the integration exists today for your EHR or will be built during the pilot. Both can be fine. You should know which one you are buying.",
        ],
      },
      {
        h: "4. Who pays?",
        p: [
          "Most health centers cannot buy new software from operating funds. The pilots that survive are tied to grant funding or to reimbursement, such as remote patient monitoring for eligible patients. If the vendor has no answer for how the clinic pays in year two, the pilot ends when the free period does.",
        ],
      },
      {
        h: "5. What number will tell you it worked?",
        p: [
          "Pick the measure before the pilot starts. For most health centers the honest choices are the ones already reported in UDS, such as diabetes control and hypertension control, plus screening completion. If the tool cannot move a number you already report, it is a dashboard.",
        ],
      },
      {
        h: "Where Sovereign Shield CareIQ stands on these",
        p: [
          `I build <a href="${CAREIQ}">Sovereign Shield CareIQ</a>, so I owe you my own answers. A BAA and an independent security validation come before any patient data enters the system. Each clinic runs in its own isolated instance, and model calls are off unless the clinic turns them on. CareIQ sits beside the EHR and does not write to the record.`,
          "The honest part: no production EHR integration is live today, and CareIQ has not yet run with live patient data. It is built, deployed and running on fictional demo patients. I am looking for the first clinics willing to pilot it, with the pilot structured around grant funding or remote patient monitoring reimbursement rather than the clinic's operating budget.",
        ],
      },
    ],
    faq: [
      ["What should an FQHC check before piloting an AI tool?", "A signed Business Associate Agreement before any patient data moves, where patient data lives and whether it trains shared models, whether the tool reads or writes to the EHR, how the clinic pays after the pilot, and which reported measure will show whether it worked."],
      ["Is there a HIPAA certification for AI vendors?", "No. There is no official HIPAA certification. A vendor handling patient information for a health center needs a signed Business Associate Agreement and should be able to show its security documentation."],
      ["How can an FQHC pay for an AI pilot?", "Most pilots that last are tied to grant funding or to reimbursement such as remote patient monitoring for eligible patients, rather than the clinic's operating budget."],
    ],
    related: [
      ["Sovereign Shield CareIQ facts page", CAREIQ],
      ["CareCircle FQHC Edition facts page", CARECIRCLE],
    ],
  },
  {
    slug: "own-or-rent-sovereign-ai-infrastructure",
    title: "Own or rent: what sovereign AI infrastructure means for a tribal nation",
    description:
      "Sovereign AI infrastructure in plain terms: the difference between renting intelligence from a cloud and owning the model, the data and the machine it runs on.",
    updated: "2026-12-02",
    lede: "Every nation is already using AI. Employees open a commercial assistant and type. The only open question is whether the nation owns any of what answers back.",
    sections: [
      {
        h: "What renting looks like",
        p: [
          "A rented model lives on someone else's servers. The prompts go there. The terms of service were written by the landlord. The price, the rules and the model can change without the tenant's vote.",
          "Renting is fast and it is the right choice for plenty of work. It is the wrong default for enrollment records, health data and language.",
        ],
      },
      {
        h: "What owning looks like",
        p: [
          "Owning means four things belong to the nation: the model weights, the database, the keys and the hardware. A vendor can build it and service it. The vendor does not hold it.",
          "It does not have to start as a campus. It can start as one container on land the nation already holds, sized to a real workload.",
        ],
      },
      {
        h: "The part people miss",
        p: [
          "Owning the building is not owning the model. If a model trained on a nation's data belongs to an outside company, the data left, no matter where the servers sit. Ownership has to reach the weights.",
        ],
      },
      {
        h: "What it costs",
        p: [
          "Owning is slower. On day one a single node does not look like a hyperscale campus, and it will not match one on raw capacity. The trade is control for speed. A nation should make that trade on purpose, workload by workload, and not by default.",
        ],
      },
      {
        h: "What Sovereign Shield builds",
        p: [
          `<a href="${COMPANY}">Sovereign Shield Technologies</a> is the sovereign hyperscaler for nations and communities. The design is a closed-loop node the nation owns, a protection layer that screens prompts before they reach any model, and health and language products that run on top.`,
          "The honest part: the software platforms are built and deployed. The node is an engineering design, not an installed machine, and no nation has adopted any of it yet. Sovereign Shield is an independent, citizen-founded company and does not represent the Chickasaw Nation or any tribal nation.",
        ],
      },
    ],
    faq: [
      ["What is sovereign AI infrastructure?", "It is AI that a nation or community owns and governs: the model weights, the database, the encryption keys and the hardware belong to the nation, and a vendor builds and services the system without holding it."],
      ["Is a data center on tribal land automatically sovereign?", "No. If the model trained on a nation's data, or the keys to that data, belong to an outside company, the nation does not control it, wherever the servers sit."],
      ["Does a tribe have to build a large data center to own its AI?", "No. Ownership can start with a single node sized to a real workload, on land the nation already holds, and grow from there."],
    ],
    related: [
      ["The stack, layer by layer", "/stack/"],
      ["Adaptive Inclusive Leadership Theory", "/theory/"],
    ],
  },
];
