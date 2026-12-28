# Prototype of an internal Domain-Specific-Language for the behaviour of Invoices

Small prototype with React + ProseMirror that uses the DSL result.

## Start standard example model

```bash
npm install
npm run dev
```

- Standard example is the model from `src/semantic/doc/basic-example/stateMachine-implementationExample.ts` with the invoice in `src/exampleJSON/exampleDocument.json`

### Other example models

- There are other examples you can try by changing the sources of `exampleDocument` and `exampleDoc` in `src/App.tsx`
  - `exampleDocument` from `src/tests/rechnung08/Rechnung8Document.json` and `exampleDoc` from `src/tests/rechnung08/rechnung08.ts`
  - `exampleDocument` from `src/tests/rechnung07/Rechnung7Document.json` and `exampleDoc` from `src/tests/rechnung07/rechnung07.ts`
  - `exampleDocument` from `src/tests/rechnungMwSt/RechnungMwstDocument.json` and `exampleDoc` from `src/tests/rechnungMwSt/rechnungMwst.ts`

## Contains

- `src/semantic/stateMachine.ts` - contains the logic for building the Semantic-Model
- `src/semantic/builder.ts` - contains the logik (Expression-Builder and Fluent-API) for the internal DSL -> Abstracts the building process of the Semantic-Model
- `src/pm/schema.ts` - ProseMirror-Scheme
- `src/pm/costNodeView.ts` - NodeView for Visualizing each Cost-Item of the Invoice
- `src/App.tsx` - React-Integration

- `src/semantic/doc/simple-stateMachine` - contains DSL example implementation and documentation for very simple invoice
- `src/semantic/doc/basic-example` - contains DSL example implementation for a more complicated invoice with discounts and one-off items
- `src/tests` - contains unit-test for the DSL implementation of different Invoices and a performance-test
