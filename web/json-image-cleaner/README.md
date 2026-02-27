# JSON Image Cleaner

A single-page Next.js application that validates image URLs in JSON files. Runs entirely in the browser with no backend or external APIs.

## Features

- **JSON Upload**: Drag & drop or click to upload JSON files
- **Automatic Image Detection**: Recursively finds all image URLs in JSON objects
- **Image Validation**: Client-side validation with timeout handling
- **Visual Cards**: Each JSON object displayed as a card with image previews
- **Status Indicators**: Valid (green), Broken (red), Loading (yellow)
- **Filtering Tabs**: Filter by status (All Valid, Any Valid, Broken, No Images, Selected)
- **Bulk Selection**: Select all, select by status, invert selection
- **Export**: Download filtered JSON with selected items

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

### Testing

```bash
npm test
```

## Usage

1. Upload a JSON file (drag & drop or click)
2. Wait for image validation to complete
3. Use tabs to filter by image status
4. Select items to export
5. Click "Export Selected" to download

## Project Structure

```
src/
├── app/              # Next.js App Router
│   ├── layout.tsx    # Root layout
│   ├── page.tsx      # Main page
│   └── globals.css   # Global styles
├── components/       # React components
│   ├── ActionBar.tsx
│   ├── CardItem.tsx
│   ├── CardsGrid.tsx
│   ├── MetricsPanel.tsx
│   ├── TabsBar.tsx
│   ├── UploadPanel.tsx
│   └── ValidationProgress.tsx
├── lib/              # Utility functions
│   └── utils.ts
├── store/            # Zustand store
│   └── index.ts
└── types/            # TypeScript types
    └── index.ts
```

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State**: Zustand
- **File Upload**: react-dropzone
- **Virtualization**: react-window
- **Date Formatting**: date-fns

## Sample Files

Sample JSON files are provided in `public/samples/`:

- `sample.json` - Array of products with various image states
- `nested.json` - JSON with nested array structure

## License

MIT
