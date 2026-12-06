---
title: PupRN, my master’s thesis
date: 2021-09-29
summary: A machine learning pipeline that screens newborns for eye abnormalities from pupillometry videos. Deep learning extracts the pupil’s response to light, feature engineering turns it into a dataset, and a decision tree separates normal from altered exams with about 81% accuracy.
---

The World Health Organization expects the number of children with eye abnormalities to grow by about 200 million between 2000 and 2050. Many of these conditions can be treated if they are found early, and in newborns early means days. My master’s thesis in Computer Science at UFG asked whether the pupillary light reflex, the way a baby’s pupil reacts to light, could support that screening.

The exam is dynamic pupillometry. A camera films the eye while red, green, blue and white lights flash, and the pupil contracts and relaxes involuntarily, without the baby having to cooperate. The videos came from the Fundação Banco de Olhos de Goiás, recorded with a low-cost handheld pupillometer with a 3D-printed body, a 3 megapixel camera and a smartphone app to control it.

## The pipeline

I called the method PupRN, from pupil and RN, the Portuguese abbreviation for newborn. It follows the KDD process, knowledge discovery in databases:

1. Data selection: from 97 videos of 40 newborns I kept 75 videos of 34, using explicit inclusion criteria such as age under 30 days, the eye visible in at least 30% of the frames and at least 8 seconds between stimuli.
2. Processing: a deep learning model detects the pupil and measures its radius in every frame. That model is [DeepRN](/en/work/pupil-tracking), and it has its own note.
3. Transformation: outlier removal, moving-average smoothing and normalization of the radius time series.
4. Feature engineering: for each light stimulus, its color plus 14 features describe the pupil size from 3 seconds before to 15 seconds after it and the largest variation in each interval.
5. Modeling and evaluation: binary classification with decision trees, evaluated with 10-fold cross-validation.

The dataset was small and imbalanced. Term births made up 77% of it, with prematurity, toxoplasmosis and cataract sharing the rest, too few to tell apart. I merged them into one altered class and used oversampling to reach a 60/40 balance. A J48 decision tree, Weka’s C4.5, classified exams as normal or altered with about 81% accuracy.

I also published a benchmark of 4,400 frames with the pupil’s edges annotated by hand, so other researchers can evaluate pupil tracking on real newborn exams. All data was anonymized and approved by a research ethics committee.

I defended the thesis in September 2021, advised by Prof. Celso Camilo. The full text, in Portuguese, is [available here](https://files.cercomp.ufg.br/weby/up/1289/o/Dissertacao_Marcos-Vinicius-Ribeiro-Silva.pdf).

Stack: Python, TensorFlow, OpenCV, Weka, machine learning, deep learning, computer vision, feature engineering, time series, decision trees, cross-validation, imbalanced data, healthcare AI.
