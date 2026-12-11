# Interactive Calculator — React + Vite (Student Starter)

This is a **starter structure**, not a completed assignment. Your assignment sheet says:
- write and understand every line yourself;
- do not submit AI-generated code;
- keep calculation logic in `src/utils/calculator.js`;
- do not use `eval()`, Tailwind, Bootstrap, CSS variables, pseudo-selectors, or attribute selectors.

## 1. Open in VS Code
1. Extract this ZIP.
2. In VS Code choose **File → Open Folder**.
3. Select the extracted `interactive-calculator-react-vite-starter` folder.
4. Open **Terminal → New Terminal**.

## 2. Install and run
Run these commands one at a time:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173/`).

## 3. Complete the assignment
Search for `TODO` in the project. Complete each marked section yourself, using your class notes and the assignment sheet.

Required behavior checklist:
- [ ] Two-line display: history on top and current value below.
- [ ] After `=`, typing a digit starts a new number.
- [ ] After `=`, pressing an operator continues from the result.
- [ ] Chained operations work.
- [ ] Decimal point cannot be entered more than once in a number.
- [ ] `C` clears the calculator.
- [ ] `DEL` removes the last digit or operator.
- [ ] Division by zero displays exactly `Cannot divide by 0`.
- [ ] `computeResult` is a pure helper in `src/utils/calculator.js`.
- [ ] No `eval()` anywhere.

## 4. Test before GitHub
Run:

```bash
npm run build
```

Only continue to GitHub if the build finishes without errors. Upload the project files and folders, but do **not** upload `node_modules` or `dist`.

## Folder structure

```text
interactive-calculator-react-vite-starter/
├── index.html
├── package.json
├── .gitignore
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── components/
    │   ├── Display.jsx
    │   ├── Display.css
    │   ├── Keypad.jsx
    │   ├── Keypad.css
    │   ├── Button.jsx
    │   └── Button.css
    └── utils/
        └── calculator.js
```

If you get an error, copy the complete terminal error and share it. Do not randomly rename files or folders.
