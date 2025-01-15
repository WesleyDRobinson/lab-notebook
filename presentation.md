# block-based notebook system

## Product Requirements
1. Core Features:
   - [x] ELN debuts with 4 block types.
   Block Types:
    § Paragraph: For free-text notes.
    § Lists: Includes both numeric and bullet lists for structured data.
    § Checklists: Interactive checklist items with completion states.
    § Chemical Drawing Smart Block: Integrates with a chemical drawing
    tool to support structure visualization and annotation.
   
   - [ ] Real-time Saving: Automatic saving of changes to prevent data loss (no save
   button!)
     The WebUI will implement "onchange" handlers to save the data to the backend.
     Handlers will be "debounced" to prevent abusive calls to the backend.
     Web workers can be implemented as needed to manage API use and caching.
   
  - [ ] Versioning: Ability to track, view, compare, and restore historical versions of
  individual blocks or entire notebooks.
    Document revision history will be stored _in_ the document itself. MongoDB documents can be 16 MB
    in size, so we can store a reasonable number of versions in the document itself. 
    Data compaction can be used to clean up old versions and moved to iceberg storage.

2. Scalability and Performance:
   o Backend must support a growing user base and should meet the Albert SLA
   of 250 ms API response time (no loaders!)
   A couple of choices for the backend will keep us performant:
      - Because of "DB per Customer" separation, there will be smaller databases to query. 
      - Using a document-driven data model will make horizontal scaling of the database easier.
      - Tenants may have different needs.
      - Slightly more complicated app code
      - Default DB per cluster limit is "a few hundred" so scaling beyond this many customers may require customization.
      - more info: https://www.mongodb.com/docs/atlas/build-multi-tenant-arch/#each-tenant-in-its-own-database
3. Future-Proofing:
    - [x] Enable the addition of advanced block types, such as charts and Albert objects, as the product evolves.
        - The Block collection schema is highly flexible
        - The UI architecture is "pluggable" to support any new block types as needed.

## Objectives and Deliverables
design a high-level architecture for the block-based notebook system.
- backend - express.js and MongoDB
- frontend - React + tachyons.css -- consider: home-rolled web-components and AgnosticUI
- version control strategy - git for application - MongoDB in-document change-tracking + longterm iceberg storage
- lightweight Proof of Concept (POC):
https://notebooks.wesley.tech

Solution should demonstrate scalability ☑️, auditability ☑️, and extensibility ☑️

Deliverables
1. [DB Schema Proposal](/albert-invent/README.md)

2. API Contract:
   o Define endpoints for CRUD operations on blocks and notebooks.
   o Include endpoints for versioning solution.
3. Frontend Strategy and POC:
   o Outline the technologies and framework for the UI.
   o Provide a basic prototype showcasing:
   § Block creation, editing, and rearranging.
   § Basic version control functionality (e.g., viewing previous versions).
   § Note: the POC should be done just to prove feasibility of the solution
   and be very light weight.
4. Versioning Strategy:
   o Propose a method to store, retrieve, and display version histories.
5. Presentation:
   o Prepare a concise presentation for a 30-minute in-person session.
   o Focus on explaining the architecture and demonstrating the POC.
   o We will have 45 minutes blocked for the presentation and questions.
   Constraints
   • The solution must prioritize performance and security.
   • Ensure compatibility with modern web browsers.
   • Assume a multi-tenant environment where data is isolated per user.
   Presentation and Review
   You will be allocated a 45-minute slot to present your proposed architecture and answer
   questions. Following this, there will be a 30-minute detailed review of your POC code.