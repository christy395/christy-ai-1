# Christy AI Research — Infrastructure Collaboration Brief

**Prepared for:** A potential infrastructure partner  
**Project:** Christy AI 1  
**Status:** Exploratory discussion draft — no partnership or endorsement is currently in place.

## 1. Overview

Christy AI Research is an independent project building a web-based AI assistant and experimenting with its own small language model, **Christy AI 1 Nano**. The goal is to develop the product, model-serving stack, and developer experience as one coherent project.

The product identity remains independent. Any infrastructure provider would be acknowledged only through mutually agreed wording; the assistant, website, and model would not be renamed or presented as the provider's product.

## 2. What exists today

- A responsive web chat interface for Christy AI 1.
- Account registration and sign-in backed by a database.
- Browser-based speech input and read-aloud controls where supported.
- A FastAPI inference service designed to load the project's own Nano checkpoint.
- A reproducible CPU training workflow and a VPS deployment workflow.
- A health endpoint and a planned end-to-end inference test before public launch.

## 3. Current limitations — stated openly

Christy AI 1 Nano is an experimental, sub-million-parameter byte-level Transformer. It is a research prototype, not a ChatGPT-scale model. Output quality, latency, memory use, and reliability must be measured before any public performance claims are made.

The model-serving deployment is not yet verified as live. The project will be presented as an early-stage research preview until a completed checkpoint is deployed and the website returns a real response from that checkpoint.

## 4. What we would like to discuss

A small, clearly scoped infrastructure pilot, subject to the partner's availability and technical review:

- A suitable Linux compute environment for the inference API.
- A stable HTTPS route to the API and basic uptime visibility.
- Agreed resource, bandwidth, and usage limits.
- A technical contact for initial deployment issues.
- A review point to decide whether the pilot should continue or scale.

The exact resource allocation and pilot duration would be agreed together after measuring the model's actual requirements. No unlimited capacity or guaranteed traffic is assumed.

## 5. What Christy AI Research contributes

- Product direction, interface, and user experience.
- The model-training and inference code maintained in the project repository.
- Integration, testing, documentation, and a clear deployment checklist.
- Product demonstrations and progress updates during an agreed pilot.
- Appropriate acknowledgement of infrastructure support, if both parties approve the wording and placement.

## 6. Suggested pilot milestones

1. **Technical review:** confirm the model artifact, operating limits, deployment method, and ownership boundaries.
2. **Proof of concept:** deploy the inference API and verify health checks plus a real model response.
3. **Controlled demonstration:** show the website and model to a small invited audience, with clear research-preview labeling.
4. **Review:** inspect uptime, response times, resource use, and support needs before discussing a larger arrangement.
5. **Written agreement:** publish any partnership announcement only after both parties approve the terms and public wording.

## 7. Working principles

- Christy AI Research retains ownership and control of its project code, product identity, and model work unless a separate written agreement says otherwise.
- Infrastructure access is limited to what is required to run and support the pilot.
- No public claim of sponsorship, partnership, certification, or endorsement is made before written approval.
- Any discounts, credits, support commitments, branding, exclusivity, or commercial terms must be agreed explicitly by both parties.
- Project limitations and measured results will be represented honestly.

## 8. Discussion request

We would appreciate a short technical and commercial discussion to determine whether a limited infrastructure pilot is practical, what resources could be made available, and what each side would expect in return.

**Contact:** Christy AI Research  
**Project repository:** https://github.com/christy395/christy-ai-1  
**Live research preview:** https://christy-ai-1.christygijo82.workers.dev/
