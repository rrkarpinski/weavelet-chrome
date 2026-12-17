---
title: Weavelet Privacy Policy
layout: default
---

# Weavelet Privacy Policy

*Last updated: 2026-11-29*

Weavelet is an independently developed Chrome extension that weaves target-language vocabulary into pages you browse to help with language learning.

## How Weavelet works

Weavelet reads the text of pages you visit locally on your device to find words to replace and to calculate the sentence-coverage statistics shown in the Analytics tab. Page text itself is not stored; only the aggregate statistics described below are saved. Page text is processed localy in memory and not sent to the developer or the processing service.

On muted sites, Weavelet does not read or process the page.

## What is stored locally

Weavelet stores the following data locally on your device:

- Your vocabulary lists;
- Profile settings, including your profile name, languages, weaving rate, muted sites, and, if used, your enrichment API key;
- Aggregated weaving analytics, updated when you open the extension popup on a page: running totals only (number of analysed pages, summed coverage percentages, and a count of high-coverage sentences) and a frequency table of up to 200 words found on pages that are not in your vocabulary. No page addresses, hostnames, or timestamps are stored.

Except for the data sent by the optional enrichment feature described below, this locally stored data is not transmitted to the developer or processing service during normal use.

## Vocabulary enrichment (optional)

Weavelet includes an optional "Enrich vocabulary" feature. This feature is not required for the core functionality of the extension.

When you explicitly use the enrichment feature and confirm an on-screen prompt, the extension sends your vocabulary CSV to a processing service operated for the Weavelet project. The request also includes your profile name, an automatically generated profile ID, your selected language pair, and an API key used to authorize access to the service.

The processing service processes the vocabulary to obtain translations and generate additional word forms. If a word in your vocabulary has no translation in the dictionary used by the service, that word alone (without your translation, profile name, API key, profile ID, or any other information linking it to you) may be added to the service's shared dictionary so that future enrichment can cover it.

After processing, the resulting file is made available for the extension to download. The service temporarily stores the input and resulting files while processing and until the result is retrieved. Files associated with a job are deleted after processing and are automatically removed after 24 hours at the latest. Shared dictionary and words added to it are kept separately and are not deleted with job files.


## API keys

An API key is required only to use the optional enrichment service. Keys are provided separately to individual users and are not included in the extension or its source code.

When you enter an API key into Weavelet, it is stored locally with your profile and reused for subsequent enrichment requests. The key can be removed by deleting or changing the profile, and access can also be revoked by invalidating the key on the processing service.

## Processing service

The enrichment service is a Python application hosted on Render. Render provides the infrastructure on which the service runs.

The service keeps operational logs containing information such as the API key, profile name, profile ID, timestamps, processing progress, file sizes, and success/failure statistics. The contents of uploaded vocabulary files are not logged.

Render infrastructure retains logs for 7 days.

## Duolingo word-list export (optional)

On duolingo.com/practice-hub/words, Weavelet can read the word list shown on the page and save it as a CSV file on your device. This starts only after you confirm a prompt and runs locally; nothing is sent to the developer or the processing service.

## Your controls

You can delete any profile and its locally stored data from the Weavelet dashboard at any time. Uninstalling the extension also removes its locally stored data.

## Support and Debugging

If you report a problem, the developer may ask you to share your vocabulary file for debugging. The file is read only if you explicitly agree, is used only to diagnose that problem, and is deleted afterwards.

## Limited Use

Weavelet's use of user data complies with the Chrome Web Store User Data Policy, including its Limited Use requirements. Data is used only to provide and improve Weavelet's single purpose and is never sold or used for advertising. It is not transferred to third parties other than the hosting provider that runs the optional enrichment service. Humans do not read user data except with your explicit agreement (for example, a vocabulary file you choose to share for debugging), where necessary for security purposes or to comply with law, or when the data is aggregated and anonymized (such as the shared dictionary).

## Changes

If this policy changes, the date above will be updated.

## Contact

Weavelet is an independently developed project.

**Contact:** karpinski.rr@gmail.com