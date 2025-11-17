
---

# 📈 FinanceBuddy – AI-Powered Investment & Portfolio Assistant

FinanceBuddy is an AI-powered financial assistant designed to simplify stock analysis, portfolio tracking, and investment decision-making. Using real-time market data, intelligent recommendations, and financial learning modules, it provides a complete platform for both beginner and experienced investors.

---

## 🚀 Features

### 🤖 **AI Chat Assistant (Freddy)**

* Ask investment questions in natural language
* Get AI-generated suggestions, insights, and explanations
* Understand trends, risks, and market behavior instantly

### 📊 **Stock Research & Insights**

* Real-time stock price updates
* Technical and fundamental indicators
* Target price, upside potential, and analyst-style scoring
* Buy/Sell/Hold recommendations

### 💼 **Portfolio Management**

* Add, remove, and track stocks
* View total investment, current value, and returns
* Visual performance charts
* Automatic gain/loss calculations

### 📚 **Financial Literacy Module**

* Tutorials on investing fundamentals
* Beginner to advanced learning content
* Goal-based investment planning
* Projection calculator with AI advice

### 📈 **Market Dashboard**

* Live indices (S&P 500, NASDAQ, DOW, etc.)
* Sector-wise performance chart
* Daily market movement overview

---

## 🛠️ Tech Stack

**Frontend:**

* Next.js (React + TypeScript)
* Tailwind CSS
* Recharts / Chart.js

**Backend:**

* Next.js API Routes / FastAPI
* MongoDB (Mongoose)
* REST APIs for portfolio, chat, stocks, and learning modules

**AI Integration:**

* Gemini / OpenAI API
* Custom rule-based financial models
* Optional ML models (LSTM, sentiment analysis)

---

## 📁 Project Structure

```
/app
  /dashboard
  /portfolio
  /analysis
  /learn
  /api
/components
/models
/lib
/public
```

---

## 🔧 Installation & Setup

```bash
git clone https://github.com/yourusername/financebuddy.git
cd financebuddy
npm install
npm run dev
```

Create a `.env.local` file:

```
MONGODB_URI=your_mongo_uri
AI_API_KEY=your_api_key
NEXT_PUBLIC_API_URL=http://localhost:3000

