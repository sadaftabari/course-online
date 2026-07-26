import Editor from "@monaco-editor/react";

const CodeEditor = ({ language, value, onChange }) => {

    return (
       <Editor
    height="400px"
    width="100%"
    language={language}
    value={value}
    theme="vs-dark"
    options={{
        readOnly: false,
        domReadOnly: false,
        minimap: {
            enabled:false
        },
        fontSize:14,
        automaticLayout:true,
    }}
/>
    );
};

export default CodeEditor;