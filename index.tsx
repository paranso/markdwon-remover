// FIX: Replaced UMD global usage with module imports for React and ReactDOM.
import React, { useState, useCallback } from 'react';
import ReactDOM from 'react-dom/client';

// --- Inlined Components ---

const CopyIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </svg>
);

const CheckIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const MagicIcon = ({ className }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        className={className}
    >
        <path d="M12 2L9 9l-7 3 7 3 3 7 3-7 7-3-7-3z" />
        <path d="M22 12L19 5" />
        <path d="M12 22l-3-7" />
    </svg>
);


const App = () => {
  const [markdownText, setMarkdownText] = useState('');
  const [plainText, setPlainText] = useState('');
  const [isCopied, setIsCopied] = useState(false);

  const removeMarkdown = useCallback((text) => {
    let newText = text;
    newText = newText.replace(/^#{1,6}\s+/gm, '');
    newText = newText.replace(/(\*\*|__|\*|_|~~)(.*?)\1/g, '$2');
    newText = newText.replace(/^>\s+/gm, '');
    newText = newText.replace(/^\s*([-*+]|\d+\.)\s+/gm, '');
    newText = newText.replace(/\[(.*?)\]\(.*?\)/g, '$1');
    newText = newText.replace(/!\[(.*?)\]\(.*?\)/g, '$1');
    newText = newText.replace(/`(.*?)`/g, '$1');
    newText = newText.replace(/```[\s\S]*?```/g, '');
    newText = newText.replace(/^(---|\*\*\*|___)\s*$/gm, '');
    newText = newText.replace(/\n{3,}/g, '\n\n');
    return newText.trim();
  }, []);

  const handleConvertClick = () => {
    const result = removeMarkdown(markdownText);
    setPlainText(result);
  };

  const handleCopyClick = () => {
    if (plainText) {
      navigator.clipboard.writeText(plainText).then(() => {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      });
    }
  };
  
  const exampleMarkdown = `
# 제목 1
## 제목 2
이것은 **굵은** 텍스트이고, *이탤릭체* 텍스트입니다.
또한 ~~취소선~~ 텍스트도 있습니다.

> 이것은 인용문입니다.

- 항목 1
- 항목 2
  - 하위 항목

1. 첫 번째 항목
2. 두 번째 항목

이것은 [링크](https://example.com)입니다.
이것은 이미지입니다: ![대체 텍스트](https://picsum.photos/200)

\`인라인 코드\`

\`\`\`json
{
  "key": "value"
}
\`\`\`
---
`;

  const handleExampleClick = () => {
    setMarkdownText(exampleMarkdown);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 font-sans text-text-primary">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-text-primary">Markdown 서식 제거기</h1>
          <p className="mt-3 text-lg text-text-secondary">마크다운 텍스트를 붙여넣고 일반 텍스트로 변환하세요.</p>
        </header>

        <main className="bg-surface rounded-2xl shadow-lg p-6 md:p-10">
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-start">
            
            {/* Input Section */}
            <div className="flex flex-col h-full">
              <label htmlFor="markdown-input" className="text-lg font-bold mb-3 text-text-primary">마크다운 입력</label>
              <textarea
                id="markdown-input"
                value={markdownText}
                onChange={(e) => setMarkdownText(e.target.value)}
                placeholder="여기에 마크다운을 붙여넣으세요..."
                className="flex-grow w-full p-4 border border-border rounded-xl bg-input-bg text-text-primary focus:ring-2 focus:ring-primary/50 focus:border-primary transition duration-200 resize-none"
                rows={12}
              ></textarea>
              <button
                onClick={handleExampleClick}
                className="mt-2 text-sm text-text-secondary hover:text-primary self-start font-semibold"
              >
                예제 텍스트 불러오기
              </button>
            </div>

            {/* Output Section */}
            <div className="flex flex-col h-full">
              <div className="flex justify-between items-center mb-3">
                <label htmlFor="plaintext-output" className="text-lg font-bold text-text-primary">결과 (일반 텍스트)</label>
              </div>
              <div
                id="plaintext-output"
                className="flex-grow w-full p-4 border border-border rounded-xl bg-input-bg whitespace-pre-wrap break-words min-h-[290px] text-text-primary"
              >
                {plainText || <span className="text-text-secondary">결과가 여기에 표시됩니다...</span>}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
            <button
              onClick={handleConvertClick}
              className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-4 bg-primary text-text-on-primary font-bold text-lg rounded-xl shadow-md hover:bg-primary-hover focus:outline-none focus:ring-4 focus:ring-primary/30 transition-all duration-200"
            >
              <MagicIcon className="w-6 h-6 mr-3" />
              변경
            </button>
             <button
                onClick={handleCopyClick}
                disabled={!plainText}
                className={`w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 font-bold text-lg rounded-xl shadow-md transition duration-200 ${
                  isCopied
                    ? 'bg-primary text-text-on-primary'
                    : 'bg-secondary text-text-primary hover:bg-secondary-hover'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {isCopied ? <CheckIcon className="w-6 h-6 mr-2" /> : <CopyIcon className="w-6 h-6 mr-2" />}
                {isCopied ? '복사됨!' : '복사하기'}
              </button>
          </div>
        </main>
      </div>
    </div>
  );
};


// --- React Root Rendering ---

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);