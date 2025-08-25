"use client"
import MDEditor from '@uiw/react-md-editor';
import { useState } from 'react';

export default function BigComponent() {
  const [value, setValue] = useState("**Hello world!!!**");
  return (
    <div className="container">
      <MDEditor
        value={value}
        onChange={(value) => setValue(value || "")}
      />
      <MDEditor.Markdown source={value} style={{ whiteSpace: 'pre-wrap' }} />
    </div>
  );
}