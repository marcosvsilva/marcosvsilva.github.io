---
title: +Postos, my undergraduate final project
date: 2016-07-22
summary: A native Android app in Java to find the cheapest fuel nearby, built with a classmate on the Google Maps Android API and Firebase Realtime Database, with prices crowdsourced by its users.
---

In 2016, for my undergraduate final project at UFG, a classmate and I built +Postos, a native Android app for a very Brazilian question: where is fuel cheapest right now? Prices change from one street to the next, and there was no simple way to compare them before leaving home.

The app opens on a map of the city with the gas stations around you. Tap a station and you get the prices for gasoline, ethanol and diesel, the brand, a rating from other drivers and the time of the last update. Long-press an empty spot on the map to register a new station, or use the search bar to find one by name.

## How it was built

It is written in Java with the Android SDK and Gradle, with the code split into model, data access and controller layers. The map is a Google Maps Android API fragment, with a marker and an info window for each station and a long-press listener that opens the registration form at that latitude and longitude. The search uses Android’s SearchView, and the screens follow Material Design with the support library.

The data is crowdsourced. Any driver can update a price or rate a station, and the change reaches every other user right away, because all stations live in a Firebase Realtime Database instead of on a server of our own. For two students with no budget for hosting, a serverless backend was what made a usable product possible. Firebase also handled sign-up and authentication.

Looking back, it is the code of someone learning, but it was the first time I took a product from an idea to a phone, with a real database and real users in mind. Only part of it made it to GitHub, but the core is there: the map, the station screens and the Firebase integration, at [github.com/marcosvsilva/MaisPostos](https://github.com/marcosvsilva/MaisPostos).

Stack: Java, Android, Android Studio, Gradle, Google Maps API, Firebase Realtime Database, Firebase Authentication, Google Play Services, Material Design, Git.
