# Fake News Detection System (Updated & Enhanced)
## Enhanced LLM-Generated & Manual Fake News Detection

### Key Improvements in this Update:
1. **Accurate Detection of LLM-Generated Content (ChatGPT, Copilot, Claude)**:
   - Identifies synthetic stylistic markers and transitional cliches.
   - Detects low burstiness / uniform sentence length distributions.
   - Cross-checks extraordinary claims against verified knowledge registries.
2. **Accurate Detection of Manual Disinformation**:
   - Detects fabricated leaked memos, secret orders, and uncorroborated panics.
3. **Fixed Online Verification Bug**:
   - Fixed the previous flaw where entity keyword matching on Wikipedia erroneously marked fake stories as real.
4. **Google Gemini 3.8 Flash Hybrid Engine**:
   - Seamless integration with real-time fact-checking and fallback offline forensics.

### How to Run in Visual Studio Code:
1. Extract all files into your chosen project folder.
2. Open the folder in VS Code.
3. Open a terminal (Ctrl + ` or Cmd + `) and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open your browser and navigate to:
   `http://localhost:3000`
