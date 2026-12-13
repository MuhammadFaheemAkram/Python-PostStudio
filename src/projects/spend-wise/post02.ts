import { definePost } from '../../lib/factories';

// 2 — Money: NUMERIC ↔ Decimal ↔ a JSON string, and never adding currencies.
export default definePost({
  title: '0.1 + 0.2 is not money',
  highlightWord: 'not money',
  subtitle: 'Exact from the column to the JSON. A float never touches it.',
  layout: 'code',
  quote: 'A float is already wrong before your code sees it.',
  layoutData: {
    language: 'python',
    filename: 'app/schemas/common.py · simplified',
    code: [
      '# PostgreSQL: NUMERIC(12, 2). Python: Decimal.',
      'Money = Annotated[Decimal, Field(max_digits=12, decimal_places=2)]',
      '',
      '0.1 + 0.2                # 0.30000000000000004',
      'Decimal("0.10")          # exactly 0.10',
      'Decimal(0.1)             # 0.1000000000000000055511…',
      '',
      '# JSON: a string, so no client parses it into a Double',
      '{"amount": "3700.00"}',
    ].join('\n'),
    highlightLines: [2, 6, 9],
    notes: [
      'The column, the schema and the check agree: 12 digits, 2 decimals.',
      'Build a Decimal from a string. From a float, the error comes along.',
      'A JSON number becomes a Double on the phone. A string stays exact.',
    ],
  },
  linkedInCaption: `Project 03 • Post 2/8 — SpendWise API (Python)

Every mobile developer has seen 0.1 + 0.2 = 0.30000000000000004.

In a finance app, that's not a curiosity. It's a balance that's off by a cent, a budget that's "over" by nothing, a report that doesn't match the bank.

So in SpendWise, money is exact at every step:

💾 The database: NUMERIC(12, 2). Not REAL, not DOUBLE PRECISION.
🐍 Python: Decimal, with one reusable Pydantic type that matches the column: at most 12 digits, 2 decimals.
📦 The JSON: a string. "3700.00", not 3700.0.

Why a string? A JSON number gets parsed into a Double on Android and iOS before your code can stop it. A string arrives exactly as the server wrote it, and the app turns it into BigDecimal or Decimal itself.

Two traps I met on the way:

1️⃣ Decimal(0.1) is not 0.1. The float is already inexact, and Decimal faithfully keeps every wrong digit. Always build Decimals from strings: Decimal("0.10").

2️⃣ A budget came back as "200" instead of "200.00". After commit, the follow-up query returned SQLAlchemy's cached object, still holding the Decimal("200") the client sent. One db.refresh() after commit fixed it.

And one rule that isn't about digits at all: never add amounts in different currencies. 40 EUR + 100 USD is not 140 of anything. A budget has a currency, and only spending in that currency counts towards it.

Next post: sign-in errors that tell an attacker nothing.

How does your app send money amounts: numbers or strings? 👇

#Python #FastAPI #PostgreSQL #Fintech #BackendDevelopment #Pydantic #SoftwareEngineering #MobileDevelopment #LearningInPublic`,
});
