import { Book } from './types';

export const BOOKS: Book[] = [
  {
    id: 'softly-strong',
    title: 'Becoming Softly Strong',
    author: 'Lilies Guide',
    category: 'Self-Discovery',
    coverImage: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=800&q=80',
    description: 'A journey into finding power in vulnerability and quiet resilience.',
    moods: ['lost', 'overwhelmed'],
    chapters: [
      {
        id: 'ss-1',
        title: 'The Power of Stillness',
        openingThought: 'Growth doesn\'t always scream. Sometimes, it whispers in the quietest moments.',
        insight: 'Stillness is not the absence of movement, but the presence of focus.',
        realExample: 'Think of a lily in a pond. It doesn\'t fight the water; it finds its place and blooms.',
        growthStep: 'Find 5 minutes today to sit in total silence. No phone, no music, just you.',
        reflectionPrompt: 'What did you hear in the silence that you usually drown out?',
        closingLine: 'You are allowed to be quiet and still. That is where your strength begins.',
        content: `
# The Art of Being Still

In a world that demands constant noise, choosing silence is a radical act of self-love. We often confuse busyness with progress, but true growth happens when we pause to listen to our inner voice.

### Why Stillness Matters
When we are constantly moving, we are reacting. When we are still, we are observing. Observation leads to understanding, and understanding leads to intentional action.

*   **Clarity:** Silence clears the mental fog.
*   **Rest:** Your mind needs downtime to process emotions.
*   **Connection:** You reconnect with your core values.
        `
      },
      {
        id: 'ss-2',
        title: 'Gentle Discipline',
        openingThought: 'Discipline is not a whip; it is a warm hand guiding you home.',
        insight: 'Consistency is more powerful than intensity.',
        realExample: 'A small stream carves a canyon not through force, but through persistence.',
        growthStep: 'Pick one small habit you\'ve been avoiding and do it for just 2 minutes.',
        reflectionPrompt: 'Why does "small" feel harder than "big" sometimes?',
        closingLine: 'Be gentle with your progress. Every small step is a victory.',
        content: `
# Redefining Discipline

We often view discipline as a harsh punishment, but in the garden of Lilies, discipline is the trellis that helps the flower reach the sun. It is the structure that supports your freedom.

### The 2-Minute Rule
If a task takes less than two minutes, do it now. If it takes longer, commit to just the first two minutes. The hardest part is starting; the rest is just momentum.
        `
      }
    ]
  },
  {
    id: 'burnout-healing',
    title: 'Healing from Burnout',
    author: 'Lilies Guide',
    category: 'Mental Peace',
    coverImage: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80',
    description: 'Recover your spark by learning to rest without guilt.',
    moods: ['overwhelmed', 'unmotivated'],
    chapters: [
      {
        id: 'bh-1',
        title: 'The Permission to Rest',
        openingThought: 'You cannot pour from an empty cup, nor can a wilted lily grow.',
        insight: 'Rest is a productive activity.',
        realExample: 'Even the most fertile soil needs a season of fallow to remain productive.',
        growthStep: 'Cancel one non-essential commitment this week and use that time for pure rest.',
        reflectionPrompt: 'What part of you feels most tired right now?',
        closingLine: 'Rest is your birthright, not a reward for exhaustion.',
        content: `
# The Myth of Constant Productivity

We are conditioned to believe that our value is tied to our output. This is the root of burnout. To heal, we must unlearn the idea that rest is "lazy."

### Types of Rest
Rest isn't just sleep. You might need:
1.  **Mental Rest:** Unplugging from screens.
2.  **Emotional Rest:** Being authentic about your feelings.
3.  **Social Rest:** Spending time alone or with "easy" people.
        `
      }
    ]
  }
];

export const DAILY_QUOTES = [
  "A small step today can change everything 🌸",
  "Growth is quiet. Trust the process 🌱",
  "You are blooming at your own pace ✨",
  "Inner strength is built in the moments you choose to keep going softly.",
  "Be patient with yourself. Nothing in nature blooms all year."
];
