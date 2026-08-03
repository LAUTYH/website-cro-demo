# Website CRO Demo

This is a demo website for Conversion Rate Optimization (CRO). It features:

- A homepage with a clear call to action (CTA)
- A simulated checkout process
- Integration with analytics and A/B testing tools

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/lautarofelipolmos/website-cro-demo
   cd website-cro-demo
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally

Start the development server:

```bash
npm run dev
```

The website will be available at `http://localhost:3000`.

### A/B Testing Setup

To enable A/B testing, you need to set up your analytics/experimentation tool. 

1. Add your API key to `.env` (if applicable):
   ```bash
   ANALYTICS_API_KEY=your_api_key_here
   ```

2. Configure experiments in the admin panel (accessible via `/admin` if enabled).

## 🛠️ Building for Production

```bash
npm run build
```

## 🧪 Testing

Run the test suite:

```bash
npm test
```

## 🏗️ Project Structure

```
website-cro-demo/
├── src/
│   ├── components/          # React components
│   ├── pages/              # Page components
│   ├── services/           # API integrations
│   └── utils/              # Utility functions
├── public/                 # Static assets
└── .env                    # Environment variables
```

## 📝 Customization

### Adding Experiments

1. Create a new experiment in the admin panel or via API
2. Define variations and targeting rules
3. Track conversions in `src/services/analytics.js`

### Modifying Pages

Edit the files in `src/pages/` to update page content, layouts, and CTAs.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.