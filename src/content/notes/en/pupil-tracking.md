---
title: DeepRN
date: 2021-10-20
summary: A convolutional neural network for pupil detection and tracking in newborn pupillometry videos. With transfer learning and heavy data augmentation it reached 84% accuracy, against 37% and 18% for the state-of-the-art classic trackers.
---

For my [master’s thesis](/en/work/puprn) I needed one number from every frame of a video: the radius of the baby’s pupil. Pupil trackers have existed for years, and they work well on adults sitting still in front of a fixed camera. Newborns don’t sit still. The camera is handheld, the baby moves, the eye closes, and the light stimuli bounce off the cornea.

In the 4,400 frames I annotated by hand, 1,000 had motion blur, 201 had the pupil occluded, 200 had a corneal reflection with the same round shape as a pupil and 160 had almost no contrast between pupil and iris. Two state-of-the-art classic algorithms, ElSe and ExCuSe, found the center within 10 pixels in only 37% and 18% of the frames.

## Three iterations

1. PPL, classic computer vision only: histogram equalization, Gaussian and median filtering, morphological opening, binarization and ellipse fitting over the contours. 38% accuracy.
2. CenterPupil, a hybrid: the DeepEye network, a residual CNN with atrous spatial pyramid pooling (ASPP), proposes the center, and a contour search from that point finds the pupil’s edges. 57%.
3. DeepRN, end-to-end deep learning. 84%.

## The network

DeepRN is a convolutional neural network built from Inception-v4 blocks, three A blocks and four B blocks with half the filters, with ideas from YOLO and Network in Network. It takes a 192×192 grayscale frame and solves a regression problem: four outputs, the top, bottom, left and right extremes of the pupil, from which the center and the radius follow directly. Global average pooling replaces dense layers at the end, with dropout before it, batch normalization on every convolution, Xavier initialization and L2 weight decay. It is trained with the Huber loss, which is less sensitive to the outliers that noisy labels produce, and the Adam optimizer with gradient clipping.

I used transfer learning, starting from weights pretrained on large adult datasets such as LPW, ElSe, ExCuSe and Świrski, and fine-tuned on 70% of my annotated frames with a 90/10 train and validation split, on an NVIDIA Titan Xp.

Most of the gain came from the data, not the architecture. The data augmentation pipeline reproduces the real failure modes of the exams: random blur, downscaling, cropping, flips, exposure changes, synthetic occlusions and synthetic reflections, each with its own probability.

## Correcting the radius

A good radius in pixels still isn’t a good measurement. When the hand holding the camera moves closer, the pupil looks bigger even if it didn’t change. So the radius is normalized against the eye in the same frame, a reference that moves with the camera. Then the time series is cleaned: outliers beyond three standard deviations are replaced by the mean of their 20 neighbors, a moving average smooths the curve between stimuli, and the second of each light stimulus is removed. What is left is the pupillary light reflex, the curve the classifier learns from.

Stack: Python, TensorFlow, OpenCV, NumPy, CNN, Inception, transfer learning, data augmentation, computer vision, image processing, object detection, CUDA.
