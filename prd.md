# PRD: Kindergarten Math Game

**Status:** Draft PRD  
**Project visibility:** Public  
**Core constraint:** Keep the project simple. Do not use external APIs. Stub or hardcode any data that would otherwise require API access.

## Product Requirements Document

## 1. Overview

Build a simple, public math practice game for a 5-year-old who is preparing for Kindergarten and needs extra confidence with addition and subtraction.

The product should feel playful, encouraging, and low-pressure. It should focus on short practice rounds, clear visual feedback, and simple problems using small numbers.

## 2. Problem Statement

The learner is struggling with early addition and subtraction concepts. Existing learning apps may be too broad, distracting, account-based, or dependent on online services.

This project should provide a focused, lightweight game that can be opened quickly and used without sign-in, external services, or private data collection.

## 3. Goals

- Help the learner practice simple addition and subtraction facts.
- Make practice feel like a game rather than a worksheet.
- Keep each round short enough for a young child to complete without frustration.
- Provide immediate, positive feedback after each answer.
- Keep the project public, simple, and easy to run locally or deploy as a static app.

## 4. Non-Goals

- No external APIs, AI services, authentication, analytics, payments, or account system.
- No adaptive learning engine that requires remote data storage.
- No multiplayer, leaderboards, chat, or social features.
- No collection of personal data from the child or parent.
- No complex curriculum management system.

## 5. Target Users

**Primary user:** A 5-year-old learner practicing early math skills.

**Secondary user:** A parent or caregiver who starts the game, helps when needed, and reviews progress informally.

## 6. User Experience Principles

- Use large controls, readable text, and simple interactions.
- Prefer visual choices and tap/click targets over typing where possible.
- Keep language supportive and age appropriate.
- Celebrate effort, not just correctness.
- Avoid failure states that feel punitive.

## 7. Core Gameplay

1. The learner starts a practice round from the home screen.
2. The game presents one addition or subtraction problem at a time.
3. The learner selects an answer from a small set of choices.
4. The game immediately shows friendly feedback.
5. The learner continues until the round is complete.
6. A simple summary screen shows how many problems were answered correctly and offers another round.

## 8. Functional Requirements

### 8.1 Home Screen

- Show a simple title and friendly prompt.
- Provide a single primary action to start playing.
- Optionally allow the caregiver to choose Addition, Subtraction, or Mixed Practice.

### 8.2 Problem Generation

- Generate or use stubbed problems locally in the app.
- Use numbers appropriate for Kindergarten readiness.
- Addition problems should initially stay within sums up to 10.
- Subtraction problems should avoid negative answers.
- Problems should be represented with simple text and optional visual objects.

### 8.3 Answer Interaction

- Present 3 answer choices per problem.
- Include one correct answer and two plausible incorrect answers.
- Make answer buttons large and easy to click or tap.
- Prevent accidental double-answering after a choice is selected.

### 8.4 Feedback

- Show positive feedback for correct answers.
- Show gentle correction for incorrect answers.
- Reveal the correct answer when the learner chooses incorrectly.
- Keep feedback short and encouraging.

### 8.5 Round Summary

- Show total correct answers out of total questions.
- Include a simple celebratory message.
- Provide a Play Again button.
- Do not store progress remotely.

## 9. Data Requirements

All data must be local, static, or generated in the app.

Stubbed data may include:

- A local list of sample addition problems.
- A local list of sample subtraction problems.
- Static encouragement messages.
- Static character or theme names.

The project must not depend on external APIs for problem generation, scoring, progress, images, sounds, or personalization.

## 10. Public Project Requirements

- The repository or deployed project should be public.
- Do not include private credentials, API keys, environment secrets, personal data, or private child information.
- If sample data is needed, use generic placeholder data only.
- Include a short README explaining that the project uses local stubbed data and no external APIs.

## 11. Accessibility and Child Safety Requirements

- Use high-contrast text and buttons.
- Keep instructions short and readable.
- Avoid ads, outbound links, tracking, or embedded third-party content.
- Do not request the child's name, age, school, location, or any personal information.
- Make the game usable with mouse, touch, or keyboard where practical.

## 12. Success Metrics

Because the project should not use analytics or external services, success should be evaluated manually:

- The learner can complete a round with minimal help.
- The learner understands whether an answer was correct.
- The learner is willing to play another round.
- The caregiver can run the project without setup complexity.

## 13. Suggested MVP Scope

### Must Have

- Home screen.
- Addition and subtraction practice.
- Multiple-choice answers.
- Immediate feedback.
- Round summary.
- Local or generated problem data only.

### Nice to Have

- Simple theme or character.
- Visual counting aids such as dots, stars, apples, or blocks.
- Mixed practice mode.
- Basic sound effects using local assets only.

## 14. Acceptance Criteria

- A user can start a practice round from the home screen.
- A round contains a fixed number of locally generated or stubbed math problems.
- Each problem has exactly one correct answer.
- The app gives immediate feedback after each answer.
- The app shows a final score or summary at the end of the round.
- The app requires no sign-in, no external APIs, and no network-backed data.
- The project can be shared publicly without exposing private information or secrets.

## 15. Open Questions

- Should the MVP use only addition first, or include subtraction from day one?
- Should answers be selected from buttons only, or should typing also be supported?
- What visual theme would be most motivating for the learner?
- Should the first version include sound, or stay silent and visual only?
