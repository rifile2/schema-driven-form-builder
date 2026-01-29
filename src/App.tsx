import { FormRenderer } from "../../core/FormRenderer";
import { demoSchema } from "../../tests/exampleSchema";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Schema Driven Form Builder</h2>
      <FormRenderer schema={demoSchema} />
    </div>
  );
}
