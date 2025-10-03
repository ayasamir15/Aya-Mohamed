
import React from 'react';
import type { PortfolioData } from './types';

// ===================================================================================
//
// WELCOME AYA SAMIR!
//
// This is the ONLY file you need to edit to change your portfolio content.
//
// How to Edit:
// 1.  Change the text inside the quotes ("...").
// 2.  For projects, you can add or remove items from the `projects` list.
//     - `title`: The project name.
//     - `description`: A short description.
//     - `imageUrl`: A link to an image for your project. You can use an image hosting service like Imgur.
//     - `projectUrl`: The link to your project (e.g., on Behance, Vimeo, or YouTube).
// 3.  The same applies to `skills` and `socials`.
//
// ===================================================================================

const BehanceIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19.957 6.449c-1.246 0-2.32.515-3.111 1.402h-.033c.099-1.579.099-2.738 0-3.856h-5.068c0 3.037 1.81 5.346 4.704 5.346 1.213 0 2.048-.68 2.048-1.747 0-1.214-1.05-1.148-2.048-1.148h-1.546c-.562 0-1.017-.456-1.017-1.017s.455-1.017 1.017-1.017h2.983c1.948 0 3.593 1.517 3.593 3.465 0 2.215-1.915 3.562-4.256 3.562-2.838 0-4.936-2.28-4.936-5.146 0-2.734 2.065-5.247 5.247-5.247 2.197 0 3.659 1.116 4.387 2.214h3.333v-1.68h-2.28zM9.471 16.5h-5.471v-9h5.471c2.522 0 4.209 1.383 4.209 4.5s-1.687 4.5-4.209 4.5zm-.033-1.68c1.546 0 2.521-.845 2.521-2.82s-.975-2.82-2.521-2.82h-3.758v5.64h3.758zM14.002 11.5h2.521v1.68h-2.521z"></path></svg>
);

const LinkedInIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.7c-.966 0-1.75-.783-1.75-1.75s.784-1.75 1.75-1.75 1.75.783 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.7h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
);

const InstagramIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.585-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.585-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.585.069-4.85c.149-3.225 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.85-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98-1.281-.058-1.689-.072-4.948-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44c0-.795-.645-1.44-1.441-1.44z"></path></svg>
);

const AfterEffectsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M7.483 17.518l3.037-8.53h1.874l3.037 8.53h-1.926l-.683-2.048h-2.77l-.683 2.048h-1.926zm2.345-3.34h2.214l-1.116-3.235-1.098 3.235zm12.172-8.178v12h-22v-12h22zm2-2h-26v16h26v-16z"></path></svg>
);

const ToonBoomIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15.5v-2.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5V17c0 .28-.22.5-.5.5h-2c-.28 0-.5-.22-.5-.5zm5.5-2.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5V17c0 .28-.22.5-.5.5h-2c-.28 0-.5-.22-.5-.5v-2.5zm-8-3C8.67 12 8 11.33 8 10.5v-2c0-.28.22-.5.5-.5h2c.28 0 .5.22.5.5v2.5c0 .83-.67 1.5-1.5 1.5S8.5 12.33 8.5 11.5zM6 9.5c.83 0 1.5-.67 1.5-1.5S6.83 6.5 6 6.5 4.5 7.17 4.5 8s.67 1.5 1.5 1.5z"></path></svg>
);

const StoryboardIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM8 4h8v4H8V4zm0 6h8v4H8v-4zm0 6h8v4H8v-4zM4 4h2v16H4V4zm14 16V4h2v16h-2z"></path></svg>
);

const CharacterDesignIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM12 14c-1.93 0-3.5 1.57-3.5 3.5v.5h7v-.5c0-1.93-1.57-3.5-3.5-3.5zM19 12h-1.1c-.2-1.3-1.1-2.4-2.3-2.9l.6-2.2H18v-2h-2.1l-.8 2.8c-1.1.1-2.1.6-2.9 1.4-.8-.8-1.8-1.3-2.9-1.4L8.1 5H6v2h1.8l.6 2.2c-1.2.5-2.1 1.6-2.3 2.9H5c-1.1 0-2 .9-2 2v5h2v-2h14v2h2v-5c0-1.1-.9-2-2-2z"></path></svg>
);

export const PORTFOLIO_DATA: PortfolioData = {
  name: "Aya Samir",
  title: "2D Animator & Motion Designer",
  email: "ayasamir@aya2danimator.com",
  bio: "I am a passionate 2D Animator with a knack for bringing stories to life through compelling characters and fluid motion. With a strong foundation in traditional animation principles and expertise in modern digital tools, I create visually stunning animations that resonate with audiences. From character design and storyboarding to final production, I love every step of the creative process.",
  
  projects: [
    {
      id: 1,
      title: "Magical Forest - Short Film",
      description: "A short animated film about a lost firefly navigating a mystical forest. Responsible for character animation and background art.",
      imageUrl: "https://picsum.photos/seed/magicalforest/600/400",
      projectUrl: "#",
    },
    {
      id: 2,
      title: "Cyber Runner - Game Animation",
      description: "Created all player character animations, including run cycles, jumps, and special attacks for a fast-paced mobile game.",
      imageUrl: "https://picsum.photos/seed/cyberrunner/600/400",
      projectUrl: "#",
    },
    {
      id: 3,
      title: "Explainer Video Series",
      description: "Designed and animated a series of explainer videos for a tech startup, simplifying complex concepts with engaging visuals.",
      imageUrl: "https://picsum.photos/seed/explainer/600/400",
      projectUrl: "#",
    },
     {
      id: 4,
      title: "Music Video Animation",
      description: "Collaborated with a musician to create a fully animated music video, developing a unique visual style from scratch.",
      imageUrl: "https://picsum.photos/seed/musicvideo/600/400",
      projectUrl: "#",
    },
  ],

  skills: [
    { name: "After Effects", icon: <AfterEffectsIcon /> },
    { name: "Toon Boom Harmony", icon: <ToonBoomIcon /> },
    { name: "Storyboarding", icon: <StoryboardIcon /> },
    { name: "Character Design", icon: <CharacterDesignIcon /> },
    { name: "Motion Graphics", icon: <AfterEffectsIcon /> },
    { name: "Frame-by-Frame", icon: <ToonBoomIcon /> },
  ],

  socials: [
    { name: "Behance", url: "#", icon: <BehanceIcon /> },
    { name: "LinkedIn", url: "#", icon: <LinkedInIcon /> },
    { name: "Instagram", url: "#", icon: <InstagramIcon /> },
  ],
};
