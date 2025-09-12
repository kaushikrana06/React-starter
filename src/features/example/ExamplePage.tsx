import React from "react";

import Button from "@/components/Button/Button";

export default function ExamplePage() {
  return (
    <section style={{ padding: 24 }}>
      <h2>Example Feature</h2>
      <Button onClick={() => alert("Hello!")}>Click me</Button>
    </section>
  );
}
