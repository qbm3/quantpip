/**
 * Everything about the company that more than one page uses.
 * Prices, terms and company details are samples. Replace them here before launch.
 */
export const company = {
  name: "Quantpip",
  legalName: "Quantpip Markets Ltd",
  address: "1 Sample Street, Sample City",
  email: "help@example.com",
  phone: "+1 (555) 010-0142",
  hours: "Monday to Friday, all day and night",
  sampleNote: "Preview site. Prices, terms, client quotes and company details are samples.",
};

export const riskLine =
  "Trading carries risk. Prices can move against you quickly, and with leverage you can lose money faster. Only trade with money you can afford to lose.";

export const nav = [
  { href: "/markets", label: "Markets" },
  { href: "/platform", label: "Platform" },
  { href: "/accounts", label: "Accounts" },
  { href: "/learn", label: "Learn" },
  { href: "/about", label: "About" },
  { href: "/help", label: "Help" },
];

export const footerLinks = [
  { title: "Trade", links: [["Forex", "/markets/forex"], ["Shares", "/markets/shares"], ["Indices", "/markets/indices"], ["Commodities", "/markets/commodities"], ["Crypto", "/markets/crypto"]] },
  { title: "Accounts", links: [["Compare accounts", "/accounts"], ["Trading platform", "/platform"], ["Open an account", "/open-account"], ["Log in", "/log-in"]] },
  { title: "Company", links: [["About us", "/about"], ["Learn to trade", "/learn"], ["Help", "/help"], ["Contact us", "/contact"]] },
  { title: "Legal", links: [["Risk warning", "/legal/risk"], ["Terms of use", "/legal/terms"], ["Privacy", "/legal/privacy"]] },
] as const;

export type MarketId = "forex" | "shares" | "indices" | "commodities" | "crypto";

export type Market = {
  id: MarketId;
  name: string;
  /** One line for cards and lists. */
  short: string;
  /** The opening of the market's own page. */
  intro: string;
  hours: string;
  spread: string;
  leverage: string;
  /** What moves the price, in plain words. */
  moves: { title: string; text: string }[];
  /** Symbol, name, typical spread. */
  instruments: [symbol: string, name: string, spread: string][];
};

export const markets: Market[] = [
  {
    id: "forex",
    name: "Forex",
    short: "Major, minor and exotic currency pairs, open day and night through the week.",
    intro: "Buy one currency and sell another in a single trade. Forex is the busiest market in the world, so prices are tight and you can trade at almost any hour of the week.",
    hours: "Sunday 22:00 to Friday 22:00 GMT",
    spread: "From 0.1 pips",
    leverage: "Up to 1:30",
    moves: [
      { title: "Interest rates", text: "Money tends to flow to currencies that pay more. Central bank meetings are the biggest dates in the calendar." },
      { title: "Economic data", text: "Jobs, inflation and growth figures change what traders expect next." },
      { title: "World events", text: "Elections and conflicts push money towards currencies seen as safe." },
    ],
    instruments: [["EUR/USD", "Euro / US dollar", "1.0 pips"], ["GBP/USD", "British pound / US dollar", "1.4 pips"], ["USD/JPY", "US dollar / Japanese yen", "1.2 pips"], ["AUD/USD", "Australian dollar / US dollar", "1.3 pips"], ["USD/CHF", "US dollar / Swiss franc", "1.5 pips"], ["EUR/GBP", "Euro / British pound", "1.6 pips"]],
  },
  {
    id: "shares",
    name: "Shares",
    short: "Trade price moves in companies you already know, from Apple to Nvidia.",
    intro: "Take a position on large listed companies without buying the whole share. You can trade a price that is rising or one that is falling.",
    hours: "Exchange hours, 14:30 to 21:00 GMT for the US",
    spread: "From $0.02",
    leverage: "Up to 1:5",
    moves: [
      { title: "Results", text: "Companies report every three months. Prices often move most in the hours after." },
      { title: "Industry news", text: "One company's results can move everyone else in the same business." },
      { title: "Interest rates", text: "Higher rates usually weigh on growing companies the most." },
    ],
    instruments: [["AAPL", "Apple", "$0.02"], ["MSFT", "Microsoft", "$0.04"], ["NVDA", "Nvidia", "$0.03"], ["AMZN", "Amazon", "$0.03"], ["TSLA", "Tesla", "$0.05"], ["GOOGL", "Alphabet", "$0.03"]],
  },
  {
    id: "indices",
    name: "Indices",
    short: "Follow a whole stock market, such as the US 500, with one position.",
    intro: "An index tracks a group of companies as one price. It is a simple way to trade your view of a whole economy instead of picking single shares.",
    hours: "Nearly 24 hours, Monday to Friday",
    spread: "From 0.4 points",
    leverage: "Up to 1:20",
    moves: [
      { title: "The biggest members", text: "A few very large companies can move an entire index." },
      { title: "Economic outlook", text: "Good growth figures usually lift indices. Recession worries pull them down." },
      { title: "Central banks", text: "Rate decisions move every company in the index at the same time." },
    ],
    instruments: [["US500", "US 500", "0.4 points"], ["US100", "US Tech 100", "0.9 points"], ["US30", "US 30", "1.6 points"], ["GER40", "Germany 40", "1.2 points"], ["UK100", "UK 100", "1.0 points"], ["JPN225", "Japan 225", "6.0 points"]],
  },
  {
    id: "commodities",
    name: "Commodities",
    short: "Gold, silver, oil and natural gas, priced in US dollars.",
    intro: "Trade the raw materials the world runs on. Many traders turn to gold when shares are falling, and to oil when supply is in the news.",
    hours: "Sunday 23:00 to Friday 22:00 GMT, with a daily break",
    spread: "From $0.15",
    leverage: "Up to 1:20",
    moves: [
      { title: "Supply", text: "A closed pipeline or a poor harvest can move a price within minutes." },
      { title: "The US dollar", text: "Commodities are priced in dollars, so a stronger dollar often pushes them down." },
      { title: "Uncertainty", text: "Gold tends to rise when people are worried about everything else." },
    ],
    instruments: [["XAU/USD", "Gold", "$0.15"], ["XAG/USD", "Silver", "$0.02"], ["WTI", "US crude oil", "$0.03"], ["BRENT", "Brent crude oil", "$0.03"], ["NATGAS", "Natural gas", "$0.004"], ["COPPER", "Copper", "$0.003"]],
  },
  {
    id: "crypto",
    name: "Crypto",
    short: "Bitcoin, Ethereum and other large coins, open every day of the week.",
    intro: "Trade the largest cryptocurrencies against the US dollar. You trade the price, so there is no wallet to set up and no keys to look after.",
    hours: "24 hours, 7 days a week",
    spread: "From 0.05%",
    leverage: "Up to 1:2",
    moves: [
      { title: "Demand", text: "Supply is limited for many coins, so new buyers move the price quickly." },
      { title: "Rules", text: "New laws and approvals can change the whole market in a day." },
      { title: "Mood", text: "Crypto swings more than most markets. Keep positions small while you learn." },
    ],
    instruments: [["BTC/USD", "Bitcoin", "0.05%"], ["ETH/USD", "Ethereum", "0.07%"], ["SOL/USD", "Solana", "0.12%"], ["XRP/USD", "XRP", "0.14%"], ["LTC/USD", "Litecoin", "0.15%"], ["ADA/USD", "Cardano", "0.18%"]],
  },
];

export const accounts = [
  { id: "demo", name: "Demo", line: "Learn the platform with practice money.", deposit: "Free", spread: "From 1.0 pips", commission: "None", funds: "$10,000 practice balance", action: "Try the demo" },
  { id: "standard", name: "Standard", line: "The cost is in the spread, with nothing added on top.", deposit: "$50", spread: "From 1.0 pips", commission: "None", funds: "Card, bank or e-wallet", action: "Open Standard" },
  { id: "raw", name: "Raw", line: "Tighter spreads and a fixed commission, for people who trade often.", deposit: "$500", spread: "From 0.1 pips", commission: "$3 per lot, each way", funds: "Card, bank or e-wallet", action: "Open Raw" },
];

export const steps = [
  { title: "Sign up", text: "Tell us your name and email, and choose an account." },
  { title: "Confirm who you are", text: "Upload a photo of your ID and a recent bill with your address." },
  { title: "Add money", text: "Pay in from $50 by card, bank transfer or e-wallet." },
  { title: "Place a trade", text: "Pick a market, choose your size and set your stop loss." },
];

export const faqs = [
  { group: "Getting started", q: "How do I open an account?", a: "Fill in the short form, upload your ID and proof of address, then add money. You can use the demo account while we check your documents." },
  { group: "Getting started", q: "How much do I need to start?", a: "The Standard account opens with $50 and the Raw account with $500. The demo account is free and comes with a $10,000 practice balance." },
  { group: "Getting started", q: "Can I practise first?", a: "Yes. The demo account uses the same platform and the same prices as a real account. Switch to a real account when you feel ready." },
  { group: "Costs", q: "What does a trade cost?", a: "On a Standard account you pay the spread, which is the gap between the buy and sell price. On a Raw account the spread is smaller and you pay a commission of $3 per lot each way." },
  { group: "Costs", q: "Do you charge for deposits or withdrawals?", a: "We don't add a fee to either. Your bank or card company may charge its own." },
  { group: "Costs", q: "What is an overnight fee?", a: "If you use leverage and keep a position open past 22:00 GMT, a small financing charge or credit is applied. You can see the amount before you place the trade." },
  { group: "Your money", q: "How do I withdraw?", a: "Open Wallet in the platform, choose Withdraw and enter an amount. Money goes back to the card or account you paid in from." },
  { group: "Your money", q: "Can I lose more than I deposit?", a: "No. If a fast market takes your balance below zero, we set it back to zero. You can still lose everything you have deposited, so use a stop loss." },
  { group: "Trading", q: "What is leverage?", a: "Leverage lets you open a larger position with a smaller deposit. At 1:30, $100 controls a $3,000 position. It makes gains and losses bigger by the same amount." },
  { group: "Trading", q: "Which devices can I trade on?", a: "Any modern web browser, plus iPhone and Android. Your watchlist, orders and charts stay the same on all of them." },
];

export type Article = { slug: string; title: string; summary: string; minutes: number; body: { heading: string; text: string[] }[] };

export const articles: Article[] = [
  {
    slug: "first-trade", title: "Your first trade, step by step", minutes: 5,
    summary: "What to check before you press Buy, and what happens after.",
    body: [
      { heading: "Start with one market", text: ["Pick something you already follow. If you read about Apple every week, start there. Knowing why a price might move matters more than having many markets open.", "Watch it on the demo account for a few days. Note when it is busy and how far it usually moves in a day."] },
      { heading: "Decide your size before your direction", text: ["Choose how much you are willing to lose on this one trade. Many people keep it to 1% of their balance or less. On a $500 account, that is $5.", "Your position size follows from that number and from where you place your stop loss."] },
      { heading: "Set your stop loss with the order", text: ["A stop loss closes the trade for you at a price you chose while you were calm. Set it in the order ticket, before you confirm.", "In a very fast market the closing price can be a little worse than the one you set."] },
      { heading: "Write down what happened", text: ["Note why you opened the trade and why you closed it. After twenty trades you will see your own habits, and that is worth more than any single result."] },
    ],
  },
  {
    slug: "what-is-a-pip", title: "What a pip is and what it is worth", minutes: 4,
    summary: "The smallest usual move in a currency price, with a worked example.",
    body: [
      { heading: "The fourth decimal place", text: ["For most currency pairs a pip is 0.0001. If EUR/USD goes from 1.0850 to 1.0851, it has moved one pip.", "Pairs with the Japanese yen are quoted to fewer decimals, so there a pip is 0.01."] },
      { heading: "What one pip is worth", text: ["Multiply the pip by the size of your trade. For 10,000 euros of EUR/USD, one pip is 10,000 × 0.0001, which is $1.", "If the price then moves 25 pips in your favour, you make $25. If it moves 25 pips against you, you lose $25."] },
      { heading: "Pips and the spread", text: ["Spreads are quoted in pips too. With a spread of 1.0 pips on that same trade, opening it costs you $1. The price has to move one pip before you break even."] },
    ],
  },
  {
    slug: "using-a-stop-loss", title: "How to use a stop loss", minutes: 4,
    summary: "Where to place it, when to move it and when to leave it alone.",
    body: [
      { heading: "Place it where your idea is wrong", text: ["Ask which price would show that your reason for trading no longer holds. Put your stop there, not at a round number that feels comfortable.", "If that price is too far away for your budget, trade a smaller size."] },
      { heading: "Leave some room", text: ["Every market moves up and down through the day. A stop inside that normal range will often close a trade that would have worked."] },
      { heading: "Move it one way only", text: ["You can move a stop loss closer as a trade goes well. Moving it further away means risking more than you planned."] },
    ],
  },
  {
    slug: "reading-a-chart", title: "Reading a price chart", minutes: 6,
    summary: "Candles, time frames and the two or three things worth looking for.",
    body: [
      { heading: "What a candle shows", text: ["Each candle covers one slice of time. The thick part runs from the opening price to the closing price. The thin lines show the highest and lowest prices reached.", "A green candle closed higher than it opened. A red one closed lower."] },
      { heading: "Look at the long view first", text: ["Open the daily chart before the five-minute chart. It tells you whether you are trading with the wider move or against it."] },
      { heading: "Mark prices that keep coming back", text: ["Some prices turn the market around again and again. Mark them. They are useful places to plan an entry, a target or a stop loss.", "No chart pattern works every time. Use them to plan, not to predict."] },
    ],
  },
];

export const legal: Record<"risk" | "terms" | "privacy", { title: string; intro: string; body: { heading: string; text: string }[] }> = {
  risk: {
    title: "Risk warning", intro: "Please read this before you open an account. It explains how you can lose money.",
    body: [
      { heading: "You can lose money", text: "Prices go down as well as up. You can lose some or all of the money you deposit, and past results don't tell you what will happen next." },
      { heading: "Leverage makes moves bigger", text: "With leverage, a small change in price has a larger effect on your balance. This works in both directions." },
      { heading: "Prices can jump", text: "Markets sometimes open at a very different price from where they closed. A stop loss may then close at a worse price than the one you set." },
      { heading: "Trade within your means", text: "Don't trade with borrowed money or money you need for bills. If you are unsure whether trading suits you, speak to an independent adviser." },
    ],
  },
  terms: {
    title: "Terms of use", intro: "Draft text. The final terms need to come from the company's lawyer.",
    body: [
      { heading: "Using this website", text: "The information here is general. It is not personal advice and does not take your situation into account." },
      { heading: "Who can open an account", text: "You must be at least 18 and live in a country where we are allowed to offer our services." },
      { heading: "Prices and terms", text: "Spreads, commissions and leverage can change. The platform always shows the terms that apply before you place an order." },
      { heading: "Your login", text: "Keep your password private and tell us straight away if you think someone else has used your account." },
    ],
  },
  privacy: {
    title: "Privacy", intro: "Draft text. The final policy needs to come from the company's lawyer.",
    body: [
      { heading: "What we collect", text: "We ask for your name, contact details, proof of identity and proof of address when you open an account." },
      { heading: "Why we need it", text: "We use it to run your account, to meet legal checks and to answer you when you contact us." },
      { heading: "Who sees it", text: "We share it only with companies that help us run the service, and with authorities when the law requires it." },
      { heading: "Your choices", text: "You can ask to see, correct or delete your information. Some records have to be kept for a set time by law." },
    ],
  },
};

export type FaqItem = { q: string; a: string };
export const pickFaqs = (...questions: number[]): FaqItem[] => questions.map((i) => faqs[i]);

/** Sample client quotes. Replace them with real ones, with permission, before launch. */
export const quotes = [
  { text: "I could see what the trade cost before I pressed Buy. My last broker made me work it out afterwards.", name: "Daniel M.", detail: "Standard account" },
  { text: "I stayed on the demo for a month. When I switched, everything was where I left it.", name: "Amara O.", detail: "Started on the demo" },
  { text: "I asked a question late on a Wednesday and a person answered it.", name: "Lukas B.", detail: "Raw account" },
  { text: "Gold, Apple and the euro on one screen. That is all I wanted.", name: "Priya S.", detail: "Standard account" },
  { text: "The guides are short enough to finish. The one on stop losses changed how I trade.", name: "Tom H.", detail: "Standard account" },
  { text: "I check my positions on the train and close them from my phone if I need to.", name: "Sofia R.", detail: "Raw account" },
];

/** The markets in the account table: what they are quoted on, and the sample spread on each account. */
export const accountTabs = [
  { id: "forex", name: "Forex", line: "Currency pairs", example: "EUR/USD", standard: "1.0 pips", raw: "0.1 pips", leverage: 30 },
  { id: "shares", name: "Shares", line: "Large companies", example: "Apple", standard: "$0.02", raw: "$0.01", leverage: 5 },
  { id: "indices", name: "Indices", line: "Whole markets", example: "US 500", standard: "0.4 points", raw: "0.2 points", leverage: 20 },
  { id: "commodities", name: "Commodities", line: "Gold, oil and gas", example: "gold", standard: "$0.15", raw: "$0.08", leverage: 20 },
  { id: "crypto", name: "Crypto", line: "Bitcoin and more", example: "Bitcoin", standard: "0.05%", raw: "0.03%", leverage: 2 },
];
export const accountSizes = [50, 500, 1000, 5000, 10000];
