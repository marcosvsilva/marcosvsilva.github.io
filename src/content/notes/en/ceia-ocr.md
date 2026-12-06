---
title: Document AI with OCR at CEIA
date: 2023-03-01
summary: Two machine learning and computer vision projects at UFG’s Centre of Excellence in AI that extracted structured information from scanned documents, with OpenCV preprocessing and Tesseract OCR in Python.
---

From 2020 to 2023 I was a researcher and engineer at CEIA, the Centre of Excellence in Artificial Intelligence at UFG, first on a FAPEG research grant while I finished my master’s and then full time. I worked on two projects with the same core problem, what the industry now calls intelligent document processing: a lot of important information lives in documents that were printed, signed, stamped and scanned, and someone has to type it back into a system by hand.

## The pipeline

Both projects turned document images into structured data in three stages.

1. Image preprocessing with OpenCV: deskewing tilted pages, denoising, contrast correction and binarization, and segmenting the page into the regions that matter, so the OCR gets one clean piece at a time.
2. OCR with Tesseract, the open source engine originally from HP and later maintained by Google, used through its Python bindings and tuned for each kind of region.
3. Information extraction: machine learning and rules to find fields such as names, dates and document numbers in the recognized text, validate them and return them as structured records.

Tesseract reads clean text very well, and real scans are never clean: shadows, low resolution, stamps over the text and tables full of lines. Most of the accuracy came from the computer vision before the OCR and the validation after it, not from the OCR itself.

It was the first time I took machine learning out of research and into something people would depend on every day, and it is a big part of why I care so much about validating what a model returns instead of trusting it.

Stack: Python, OpenCV, Tesseract OCR, computer vision, image processing, machine learning, information extraction, document AI, intelligent document processing.
