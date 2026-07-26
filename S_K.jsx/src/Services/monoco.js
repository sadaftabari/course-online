// src/monacoSetup.js
//
// Vite به‌صورت پیش‌فرض نمی‌دونه Web Worker های Monaco رو چطور باندل کنه.
// این فایل صراحتاً به Monaco می‌گه هر worker رو از کجا لود کنه، با استفاده از
// syntax مخصوص Vite برای import کردن worker ها: `?worker`
//
// این فایل باید فقط یک‌بار، در نقطه‌ی ورود اپلیکیشن (مثلاً main.jsx) ایمپورت بشه:
//   import './monacoSetup';

import { loader } from '@monaco-editor/react';
import * as monaco from 'monaco-editor';

import editorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker';
import jsonWorker from 'monaco-editor/esm/vs/language/json/json.worker?worker';
import cssWorker from 'monaco-editor/esm/vs/language/css/css.worker?worker';
import htmlWorker from 'monaco-editor/esm/vs/language/html/html.worker?worker';
import tsWorker from 'monaco-editor/esm/vs/language/typescript/ts.worker?worker';

self.MonacoEnvironment = {
    getWorker(_moduleId, label) {
        if (label === 'json') return new jsonWorker();
        if (label === 'css' || label === 'scss' || label === 'less') return new cssWorker();
        if (label === 'html' || label === 'handlebars' || label === 'razor') return new htmlWorker();
        if (label === 'typescript' || label === 'javascript') return new tsWorker();
        return new editorWorker();
    },
};

// از پکیج لوکال (نه CDN) استفاده کن
loader.config({ monaco });