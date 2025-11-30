import { useState } from "react";
import { longestCommonPrefix } from "./utils/lcp.jsx";
import './index.css'  ;

export default function LCPChecker() {
  const [input, setInput] = useState("");
  const [prefix, setPrefix] = useState("");

  const handleCheck = () => {
    const lines = input
      .split("\n")
      .map(line => line.trim())
      .filter(Boolean);
    setPrefix(longestCommonPrefix(lines));
    console.log(longestCommonPrefix(lines));
  };

  return (
    <div className="card">

  <div className="container">
    <h2 className="title">Enter words to find the Longest Common Prefix in string</h2>
    <p className="text">Type each word on a new line. The algorithm will compute the prefix shared by all words</p>
  </div>
    
      <textarea
      style={{ width: "100%", padding: "15px", fontSize: "16px", borderRadius: "5px", border: "1px solid #ccccccff", boxSizing: "border-box" }} 
        rows={5}
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="Enter words, one per line"
      />

      <button onClick={handleCheck}>Check LCP</button>
      <div>Longest Common Prefix: {prefix}</div>
    </div>
  );
}

