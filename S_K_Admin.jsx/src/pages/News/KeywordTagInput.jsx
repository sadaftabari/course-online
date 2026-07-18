import React, { useState } from "react";
import { Input } from "reactstrap";
import { X } from "react-feather";

const KeywordTagInput = ({ value = [], setFieldValue }) => {
  const [inputValue, setInputValue] = useState("");

  const addTag = (tag) => {
    if (!tag.trim()) return;

    if (!value.includes(tag)) {
      setFieldValue("Keyword", [...value, tag]);
    }

    setInputValue("");
  };

  const removeTag = (tag) => {
    setFieldValue(
      "Keyword",
      value.filter((t) => t !== tag)
    );
  };

  return (
    <div>
      <Input
        value={inputValue}
        placeholder="مثلاً: react + Enter"
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            addTag(inputValue);
          }
        }}
      />

      <div className="d-flex flex-wrap gap-1 mt-2">
        {value.map((tag) => (
          <span
            key={tag}
            className="badge bg-primary d-flex align-items-center gap-1"
            style={{ padding: "6px 8px" }}
          >
            {tag}
            <X
              size={14}
              style={{ cursor: "pointer" }}
              onClick={() => removeTag(tag)}
            />
          </span>
        ))}
      </div>
    </div>
  );
};

export default KeywordTagInput;