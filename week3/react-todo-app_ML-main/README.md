# Todo ML Recommender

A production-ready React + Vite application with Redux Toolkit state management, AI-powered recommendations, and TailwindCSS styling.

## Features

- ✅ **Full CRUD Todo Operations**: Add, edit, delete, and toggle completion
- 🎯 **Priority & Category Management**: Organize todos with priorities and categories
- 📅 **Due Date Tracking**: Track overdue items and due dates
- 🤖 **AI Recommendations**: Hybrid rule-based + ML scoring for smart suggestions
- 💾 **Local Persistence**: All data synced to localStorage automatically
- 🎨 **Modern UI**: Built with TailwindCSS
- ⚡ **Fast & Performant**: React + Vite for blazing fast development
- 🧪 **Fully Tested**: Jest + React Testing Library setup
- 🚀 **Vercel Ready**: Zero-config Vercel deployment

## Tech Stack

- **React 18** - UI library
- **Vite 5** - Build tool
- **Redux Toolkit** - State management
- **TailwindCSS** - Styling
- **Jest** - Testing

## Quick Start

### Installation

\`\`\`bash
npm install
\`\`\`

### Development

\`\`\`bash
npm run dev
\`\`\`

The app will be available at `http://localhost:5173`

### Build

\`\`\`bash
npm run build
npm run preview
\`\`\`

### Testing

\`\`\`bash
npm test
npm run test:watch
npm run test:coverage
\`\`\`

### Linting & Formatting

\`\`\`bash
npm run lint
npm run lint:fix
npm run format
\`\`\`

## Project Structure

\`\`\`
src/
  ├── api/
  │   └── recommend.js           # Recommendation API handler
  ├── components/
  │   ├── TodoList.jsx           # Todo list component
  │   ├── TodoItem.jsx           # Individual todo item
  │   └── RecommendationCard.jsx # AI recommendations
  ├── features/
  │   ├── todos/
  │   │   ├── todoSlice.js       # Redux todo logic
  │   │   └── todoSelectors.js   # Redux selectors
  │   └── counter/
  │       └── counterSlice.js    # Counter slice
  ├── lib/
  │   └── recommender.js         # Hybrid recommendation engine
  ├── store/
  │   ├── index.js               # Redux store config
  │   └── persistence.js         # localStorage sync
  ├── tests/
  │   ├── setup.js               # Test setup
  │   ├── todoSlice.test.js      # Redux tests
  │   └── recommendation.test.js # Recommender tests
  ├── App.jsx                    # Main app component
  ├── main.jsx                   # Entry point
  └── index.css                  # Global styles

index.html                        # HTML entry point
vite.config.js                    # Vite configuration
tailwind.config.js                # Tailwind configuration
jest.config.js                    # Jest configuration
.eslintrc.json                    # ESLint configuration
.prettierrc                        # Prettier configuration
\`\`\`

## Redux Store Architecture

### State Shape

\`\`\`javascript
{
  todos: {
    items: [
      {
        id: "123",
        title: "Buy groceries",
        category: "shopping",
        priority: "high",
        completed: false,
        dueDate: "2024-12-15",
        createdAt: "2024-12-01T10:00:00Z"
      }
    ],
    loading: false,
    error: null
  },
  counter: {
    value: 0
  }
}
\`\`\`

### Slices

- **todoSlice**: Manages all todo operations (add, edit, delete, toggle, loading, errors)
- **counterSlice**: Simple counter for demo purposes

## Recommendation Engine

The recommendation system uses a hybrid approach combining rule-based logic with ML-like scoring:

### Scoring Factors

1. **Priority Score** (30%): High priority todos score higher
2. **Overdue Factor** (40%): Overdue todos get the highest boost
3. **Due Soon Factor** (25%): Items due within 3 days get a boost
4. **Recency Score** (15%): Recently created items score slightly higher
5. **Completion Boost** (15%): Incomplete todos are preferred

### API Contract

#### POST /api/recommend

Generates AI-powered recommendations based on your todos.

**Request:**
\`\`\`json
{
  "todos": [
    {
      "id": "1",
      "title": "Buy groceries",
      "category": "shopping",
      "priority": "high",
      "completed": false,
      "dueDate": "2024-12-15",
      "createdAt": "2024-12-01T10:00:00Z"
    }
  ]
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "recommendations": [
    {
      "id": "1",
      "title": "Buy groceries",
      "category": "shopping",
      "priority": "high",
      "score": 0.85,
      "reason": "Overdue, high priority"
    }
  ],
  "timestamp": "2024-12-07T10:30:00Z"
}
\`\`\`

## Local Storage

All todos and counter state are automatically persisted to localStorage. The app loads data on startup and saves after every state change.

Storage key: `app_state`

## Testing

Run tests with:

\`\`\`bash
npm test
npm run test:watch
npm run test:coverage
\`\`\`

Tests include:
- Redux slice reducers
- Recommendation engine logic
- Edge cases and error handling

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repo to Vercel
3. Vercel will automatically detect Vite and deploy

Or use Vercel CLI:

\`\`\`bash
npm i -g vercel
vercel
\`\`\`

### Other Platforms

The project builds to static files in `dist/` with:

\`\`\`bash
npm run build
\`\`\`

Deploy the `dist/` folder to any static hosting service.

## Environment Variables

No environment variables required for local development or basic deployment.

## Customization

### Adding a New Todo Category

Edit `src/components/TodoList.jsx`:

\`\`\`jsx
<option value="health">Health</option>
\`\`\`

And update category colors in `src/components/TodoItem.jsx`:

\`\`\`js
const categoryColors = {
  health: "bg-green-100 text-green-800",
  // ... other colors
}
\`\`\`

### Adjusting Recommendation Scoring

Edit `src/lib/recommender.js` to modify the scoring weights and factors.

### Styling

Modify colors and styles in `tailwind.config.js` and `src/index.css`.

## Performance Tips

- Recommendations are debounced by 500ms to avoid excessive re-renders
- Redux selectors help minimize unnecessary component updates
- localStorage is throttled to prevent excessive writes

## Troubleshooting

### Port 5173 already in use

\`\`\`bash
npm run dev -- --port 3000
\`\`\`

### localStorage not persisting

Check your browser's privacy settings. localStorage is disabled in private/incognito mode.

### Tests failing

Clear jest cache:

\`\`\`bash
npm test -- --clearCache
\`\`\`

## License

MIT

## Support

For issues or questions, please create an issue on GitHub.
\`\`\`

\`\`\`jsx file="" isHidden
