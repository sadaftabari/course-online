import Editor from "@monaco-editor/react";

export default function CodeEditor2() {
  return (
    <Editor
      height="500px"
      defaultLanguage="javascript"
      defaultValue={`function hello() {
  console.log("Hello World");
}

hello();`}
      theme="vs-dark"
    />
  );
}