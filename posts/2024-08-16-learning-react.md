---
title: "My Journey Learning React"
excerpt: "Reflecting on my experience diving into React, the challenges I faced, and the 'aha' moments that made everything click."
date: "2024-08-16"
category: "Programming"
published: true
---

# My Journey Learning React

Learning React has been one of the most rewarding experiences in my programming journey. Coming from a background of writing vanilla JavaScript, the component-based thinking required a complete shift in how I approach building user interfaces.

## The Initial Confusion

When I first looked at React code, everything seemed backwards. JSX looked like HTML mixed with JavaScript in the strangest way. The concept of "components" felt abstract, and I couldn't understand why I needed to learn a whole new way of thinking just to build web pages.

## The Breakthrough Moments

### Understanding Components

The first breakthrough came when I realized that components are just functions that return UI. Once I understood that a component like `<Button />` is really just calling a function called `Button()`, everything started making sense.

### Props Are Just Function Parameters

The second major realization was that props are just function parameters. When you write:

```jsx
<Button color="blue" size="large" onClick={handleClick} />
```

You're really just calling:

```javascript
Button({ color: "blue", size: "large", onClick: handleClick })
```

### State Makes Things Interactive

Learning about state was the third piece of the puzzle. State is what makes your components remember things and respond to user interactions.

## What I Wish I Knew Earlier

**Start with Function Components**: Don't get distracted by class components if you're learning now. Function components with hooks are the modern way.

**Think in Components**: Break your UI into small, reusable pieces. Each component should have one clear purpose.

**Props Flow Down**: Data flows from parent to child components through props. If you need to share data between siblings, lift it up to their common parent.

**Use the Developer Tools**: The React Developer Tools browser extension is incredibly helpful for understanding component structure and debugging.

## Current Projects

I'm now using React to build this blog's frontend! It's been great practice to implement features like:
- Routing between pages
- Fetching and displaying blog posts
- Responsive design with Tailwind CSS

## Next Steps

I'm excited to dive deeper into:
- React performance optimization
- Advanced patterns like compound components
- Testing React applications
- Building more complex state management

The learning never stops, and that's what I love about development!