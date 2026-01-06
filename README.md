# 🌐 Online / Offline Status Tracker

## 📌 Description

This is a small React practice project that detects the user's real-time internet connection status.

The application listens to the browser’s online and offline events and updates the UI instantly based on the network state.
The main goal of this project is to understand how useEffect works with browser APIs and how to properly clean up side effects in React.

## 🎯 Purpose of the Project

This project was built as a learning exercise to:

Work with real browser events

Understand side effects in React

Practice proper use of useEffect and cleanup functions

This is not a UI-focused project. The focus is on logic and correct React behavior.

## 📚 What I Learned

Through this project, I learned:

How useEffect is used to handle side effects in React

How to interact with browser APIs using window.addEventListener

Why cleanup functions are necessary to prevent memory leaks

How React state stays in sync with external events like network changes

## ✨ Features

Detects real-time online and offline network status

Updates the UI instantly when the network changes

Uses browser online and offline events

Implements proper cleanup of event listeners

Simple and clear UI focused on functionality

## ⚙️ How useEffect is Used

useEffect is used to attach online and offline event listeners when the component mounts.

A cleanup function is returned from useEffect to remove these event listeners when the component unmounts.
This prevents unnecessary listeners from staying active and avoids potential memory leaks.

## 🛠 Tech Stack

React

JavaScript

Vite

HTML

CSS
