AI-Assisted Development Prompts

This document records the main prompts used during the development ofthe project. The prompts were used to guide product thinking, UI/UXdecisions, frontend implementation, debugging, animation, andrefinement.

1. Product Understanding

Understand this project as a real product, not just a college demo.

The platform is a 60-day coding challenge for Indian college students.
Students choose a development track, complete one focused coding task every
day, submit GitHub proof and a LinkedIn post, and maintain a public learning
streak.

Analyze the problem, target users, core pain points, product value, and the
minimum features required to make the experience useful and credible.

Do not add unnecessary features just to make the project look bigger.
Prioritize features that directly improve consistency, accountability,
proof-of-work, and student engagement.

2. Product / UX Redesign

Review the current UI and redesign it as a polished real-world product.

Do not make it look like a generic AI-generated dashboard.
Use strong visual hierarchy, intentional spacing, typography, restrained
colors, meaningful borders, and purposeful interactions.

For every section, ask:
- Why does this section exist?
- What should the user understand immediately?
- What is the primary action?
- Can the layout be simpler?
- Can the experience feel more premium without adding unnecessary UI?

Keep the interface responsive across mobile, tablet, and desktop.

3. Component Architecture

Analyze this React page before writing code.

Break the UI into reusable components only where the separation improves
maintainability or clarity.

Do not unnecessarily split every small element into a separate file.
Do not duplicate existing components.
Reuse the project's existing design system, utilities, icons, and components
where possible.

Before generating code, identify:
1. Existing components that can be reused
2. Components that genuinely need to be created
3. State that belongs in the page
4. State that should be shared
5. Any route or API dependencies

Then provide the final implementation without rebuilding files unnecessarily.

4. Visual Polish and Spacing

Improve the visual quality of this existing interface without changing its
core functionality.

Focus specifically on:
- spacing rhythm
- alignment
- typography scale
- card proportions
- section density
- responsive behavior
- button hierarchy
- hover states
- empty states
- loading states
- visual hierarchy

Do not randomly increase padding or add decorative elements.
Every spacing change should improve readability or hierarchy.

Preserve the existing brand language and design tokens.

5. Animation System

Add animation to this existing React interface using GSAP.

Animations should feel intentional and product-quality, not excessive.

Use animation for:
- page entrance
- route transitions
- staggered content reveals
- navigation interactions
- hover/micro-interactions
- important feedback states

Keep animations fast and responsive.
Avoid animation that delays the user from interacting with the application.

Use reusable animation patterns where possible instead of writing unrelated
animations for every page.

If a route changes, the transition should work automatically without requiring
each page to manually implement the transition.

6. Route Transition / Stairs Animation

Create a reusable route transition component for React Router.

When the user navigates to another route:
1. Display a full-screen overlay.
2. Animate multiple vertical panels into view.
3. Reveal the next page using a staggered animation.
4. Remove the overlay after the transition.
5. Reset the animation so it works again on the next navigation.

Use the current pathname as the animation trigger.

The transition must work with normal React Router navigation such as:
navigate("/dashboard")
<Link to="/day/3" />

Do not change the application's route structure just to support the animation.
The animation layer should sit above the existing pages and navigation.

7. Navigation Flow

Review the current React Router setup.

Make sure every navigation action points to a valid route.
Check:
- button navigation
- Link navigation
- previous/next day navigation
- dashboard navigation
- login navigation
- dynamic routes
- route parameters

If a URL such as /day/3 is used anywhere, verify that a corresponding
dynamic route exists and that the page reads the parameter correctly.

Do not fix route errors by hiding the error or redirecting blindly.
Find the actual mismatch between navigation and route configuration.

8. Challenge-Day Experience

Design the challenge-day page around one goal:

Help the student understand today's task, complete it, and submit proof.

The page should clearly communicate:
- day number
- challenge title
- challenge description
- expected outcome
- definition of done
- estimated time
- helpful resources
- GitHub submission
- LinkedIn submission
- optional live deployment
- submission status
- previous/next challenge navigation

Future days should feel locked.
Completed days should clearly show submitted status.
Errors and loading states should feel intentional and consistent with the
product design.

9. Dashboard Experience

Design the dashboard as the student's command center for the 60-day journey.

The first screen should answer:
- What day am I on?
- What is my current streak?
- What do I need to build today?
- What have I completed?
- How much progress have I made?
- What should I do next?

Use progressive disclosure instead of showing every piece of information at
once.

Prioritize today's action while still making historical progress easy to
understand.

10. Responsive Design

Review this page specifically for responsive behavior.

Do not only make the desktop layout smaller.

Check:
- mobile navigation
- text wrapping
- button widths
- card stacking
- grid behavior
- sticky elements
- horizontal overflow
- touch target sizes
- spacing between sections
- form usability

The mobile version should feel intentionally designed rather than a collapsed
desktop version.

11. Loading, Error and Empty States

Review this page and add production-quality states for:

1. Loading
2. API failure
3. Invalid route/resource
4. Empty data
5. Successful submission
6. Disabled/future content

Each state should explain what happened and, where appropriate, tell the user
what they can do next.

Do not use generic browser alerts when a contextual UI message would be better.

12. Debugging Prompt

Debug this issue systematically.

First identify:
1. The exact error
2. The file responsible
3. Why the error occurs
4. Whether the issue is frontend, backend, routing, API, state, or styling
5. The smallest correct fix

Do not rewrite unrelated files.
Do not change working architecture unnecessarily.
Do not hide errors with fallback behavior.

After identifying the cause, provide the exact file changes required.

13. Code Quality Review

Review this implementation as a senior frontend engineer.

Check for:
- duplicated logic
- unnecessary state
- incorrect effects
- unstable keys
- missing cleanup
- accessibility issues
- responsive problems
- route issues
- unnecessary re-renders
- inconsistent naming
- dead imports
- hardcoded values that should be reusable

Keep the existing architecture unless there is a strong reason to change it.

Return practical fixes, not theoretical recommendations.

14. Final Product Review

Review the complete application before hackathon submission.

Evaluate it from three perspectives:

PRODUCT
- Does it solve a real student problem?
- Is the core workflow obvious?
- Does every major feature support the problem statement?

UX
- Can a first-time user understand what to do?
- Are navigation and feedback clear?
- Does the application feel polished and consistent?

ENGINEERING
- Are routes reliable?
- Are loading/error states handled?
- Is the component structure maintainable?
- Are API interactions handled safely?
- Does the responsive UI work across screen sizes?

Identify the highest-impact improvements first.
Do not recommend features simply because they are technically impressive.

15. Hackathon Judge Perspective

Act as a hackathon judge reviewing this project.

Evaluate:
- problem clarity
- originality
- usefulness
- technical implementation
- AI integration
- user experience
- scalability
- demo impact

Tell me what would make the project memorable compared with typical student
projects.

Focus on improvements that can actually be demonstrated during a short
hackathon presentation.

16. Final Rule Used During Development

Do not build something just because it can be built.

Every feature, animation, component, API, and visual element must have a
purpose in the user's journey.

Prefer:
clarity over complexity,
consistency over decoration,
real functionality over mock features,
and polished execution over feature count.

When changing existing code, preserve working functionality and avoid
rebuilding files unnecessarily.

AI Usage Philosophy

AI was used as a development and design assistant rather than as areplacement for implementation decisions.

The development process used AI for: - brainstorming and productrefinement - UI/UX analysis - component planning - code generation andrefactoring - debugging - responsive design review - animationplanning - route and state-flow analysis - final quality review

The project architecture, feature decisions, integration, testing,debugging, and final implementation were reviewed and adapted duringdevelopment.
