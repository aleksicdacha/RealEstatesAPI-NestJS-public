# Chatbot Feature - Quick Start Guide

## 🎉 What Has Been Implemented?

A fully functional AI chatbot with the following capabilities:

### ✨ Key Features

1. **AI Responses (Google Gemini)**
   - Uses the latest Gemini Pro model
   - Answers ONLY questions about real estate
   - Automatically rejects off-topic questions
   - **MULTILINGUAL**: Automatically detects and uses Serbian or English

2. **Fallback System**
   - Predefined responses for common questions
   - Works EVEN WITHOUT an API key!
   - Covers basic scenarios
   - Available in both languages (SR/EN)

3. **Live Agent Contact**
   - "Talk to agent" / "Razgovaraj sa agentom" button
   - Direct contact form
   - Ready for email/CRM integration

4. **Chat Persistence**
   - Stored in localStorage
   - Button to clear history
   - Displays the time of each message

5. **UI/UX**
   - Modern design with animations
   - Responsive (works on mobile/desktop)
   - Orange branding matching the site
   - Typing indicator while awaiting a response
   - **Full translations** - everything adapted to the selected language

6. **Automatic Language Detection**
   - The bot automatically uses the language the user selected on the site
   - All responses adapted to the current language
   - System prompt adapted to the language
   - Fallback responses in the correct language

---

## 🚀 How to Run

### Option 1: With Google Gemini AI (Recommended)

```bash
# 1. Get a free API key
# https://makersuite.google.com/app/apikey

# 2. Add it to apps/api/.env
echo "GEMINI_API_KEY=your_key_here" >> apps/api/.env

# 3. Start the backend
cd apps/api
npm run start:dev

# 4. Start the frontend
cd apps/user-web
npm run dev

# 5. Open http://localhost:3002
# You will see an orange button in the bottom-right corner! 🎉
```

### Option 2: Without AI (Fallback Responses Only)

If you do not want to use the Gemini API, **the chatbot will work automatically** with predefined responses. Nothing needs to be added - just start the application!

```bash
# Start as usual
npm run dev
```

---

## 📋 Testing

### Test Questions (with AI)

Try these questions in the chatbot:

**Serbian:**
1. ✅ "Kako mogu da prodam stan?"
2. ✅ "Pomažete li sa stambenim kreditom?"
3. ✅ "Kolika je vaša provizija?"
4. ✅ "Želim da kupim stan u Beogradu"
5. ❌ "Koji je najjači Pokemon?" → Answer is rejected

**English:**
1. ✅ "How can I sell my apartment?"
2. ✅ "Do you help with housing loans?"
3. ✅ "What is your commission?"
4. ✅ "I want to buy an apartment in Belgrade"
5. ❌ "What is the strongest Pokemon?" → Answer is rejected

### Test Questions (without AI - fallback mode)

**Serbian:**
1. "prodajem stan"
2. "kupujem kuću"
3. "kredit"
4. "provizija"
5. "kontakt"

**English:**
1. "selling apartment"
2. "buying house"
3. "loan"
4. "commission"
5. "contact"

---

## 🎨 Customization

### Change the Chatbot Color

In `apps/user-web/app/components/Chatbot.tsx`:

```tsx
// Replace all `orange` with your color
orange-500 → blue-500
orange-600 → blue-600
from-orange-500 → from-blue-500
```

### Add More Predefined Responses

In `apps/api/src/entities/chatbot/chatbot.service.ts`, add to `getFallbackResponse()`:

```typescript
if (lowerMessage.includes('new construction')) {
  return {
    reply: 'We have an excellent selection of new developments! Check out our offer...',
    timestamp: new Date().toISOString(),
  };
}
```

### Change the System Prompt (AI Behavior)

In `chatbot.service.ts`, edit the `systemPrompt` string:

```typescript
const systemPrompt = `You are an assistant for XYZ agency...
// Define how the AI should behave here
`;
```

---

## 🔌 Integrations

### Email Notifications (when a user requests an agent)

In `chatbot.service.ts` → `connectToAgent()`:

```typescript
// Instead of console.log, add:
await this.emailService.send({
  to: 'agent@olymp.rs',
  subject: 'New request from chat',
  body: `${data.name} (${data.email}) wants to talk`
});
```

### CRM Integration

```typescript
// Add to connectToAgent():
await this.crmService.createLead({
  name: data.name,
  email: data.email,
  source: 'chatbot',
  message: data.message
});
```

---

## 📊 Statistics and Analytics

You can add tracking:

```typescript
// In chatbot.service.ts
async processMessage() {
  // Log the question for analytics
  await this.analytics.trackChatMessage({
    question: userMessage,
    timestamp: new Date(),
    answered: true
  });
  
  // Returns the response...
}
```

---

## ⚙️ Configuration

### Environment Variables

```bash
# apps/api/.env

# Required for AI mode
GEMINI_API_KEY=your_key

# Optional
GEMINI_MODEL=gemini-pro  # or gemini-pro-vision
CHATBOT_MAX_HISTORY=20   # max messages in history
```

### Gemini API Limits (Free Tier)

- **60 requests/minute** - More than enough!
- **1500 requests/day** - Perfect for a small/medium site
- **1 million tokens/minute** - Huge

For most websites, **the free tier is more than enough**!

---

## 🐛 Troubleshooting

### Chatbot is not displayed

**Problem:** I don't see the button  
**Solution:**
```bash
# Check whether <Chatbot /> is added in layout.tsx
grep -r "Chatbot" apps/user-web/app/[locale]/layout.tsx
```

### API Error

**Problem:** "Gemini API Error"  
**Solution:**
1. Check the API key in .env
2. Restart the backend: `npm run start:dev`
3. Check the console for details

### CORS Error

**Problem:** "CORS policy"  
**Solution:** The backend already has CORS enabled. Check that the backend is running on port 3000.

### Fallback Mode Always Active

**Problem:** The chatbot uses only predefined responses  
**Solution:** The API key is probably not set or is invalid.

---

## 💡 Alternative LLM Services (if you don't want Gemini)

### 1. OpenAI GPT-3.5 Turbo
- **Price:** $5 free credits
- **Pros:** Best quality
- **Cons:** Requires a credit card

### 2. Hugging Face (Open Source)
- **Price:** Free
- **Pros:** Fully open source
- **Cons:** Slower responses

### 3. Ollama (Local)
- **Price:** Free
- **Pros:** Full control, privacy
- **Cons:** Requires a powerful server

### 4. Together.ai
- **Price:** $25 free credits
- **Pros:** Fast, good quality
- **Cons:** Limited free tier

**My recommendation:** Stay with **Gemini** - the best price-to-quality ratio! 🏆

---

## 📈 Metrics & Analytics

You can track:

- **Number of conversations per day**
- **Most frequent questions**
- **Conversion rate (chatbot → agent contact)**
- **Average response time**

Implementation:

```typescript
// Add middleware in chatbot.controller.ts
@Post('message')
@UseInterceptors(AnalyticsInterceptor)
async sendMessage() { ... }
```

---

## ✅ Pre-Production Checklist

- [ ] Added Gemini API key
- [ ] Tested all types of questions
- [ ] Verified fallback mode
- [ ] Configured system prompt
- [ ] Added email notifications for agent requests
- [ ] Tested on mobile devices
- [ ] Added analytics tracking
- [ ] Configured rate limiting (already enabled)

---

## 🎯 Next Steps (Optional)

1. **Voice Input** - Add speech recognition
2. **Multilingual** - Automatic language detection
3. **Rich Responses** - Images, video, property cards directly in chat
4. **Chatbot Analytics Dashboard** - View conversation statistics
5. **A/B Testing** - Test different system prompts

---

**Cost:** 0 RSD 🎉  
**Setup time:** 5 minutes ⏱️  
**Result:** A professional AI chatbot! 🚀

Enjoy!
