# A block-based notebook system

# Product Requirements
1. Core Features:
   - [x] ELN debuts with 4 block types.
   - [x] Real-time Saving: Automatic saving of changes to prevent data loss (no save button!)
   - [x] Versioning: Ability to track, view, compare, and restore historical versions of individual blocks or entire notebooks.

2. Scalability and Performance
   - [x] Backend must support a growing user base and should meet the Albert SLA of 250 ms API response time (no loaders!)
        
3. Future-Proofing:
    - [x] Enable the addition of advanced block types, such as charts and Albert objects, as the product evolves.

# Objectives and Deliverables
Design a high-level architecture for a block-based notebook system.
Solution should demonstrate scalability ☑️, auditability ☑️, and extensibility ☑️

## DB Schema Proposal:
- backend - MongoDB Document Storage, express.js (API server); scaling: Redis/NATS/CRDT

A NoSQL, Document Storage Model is proposed.
MongoDB, utilizing a one database per customer approach.

Initial Collections are Accounts, Users, Blocks, Notebooks (details below)

#### Accounts
- id
- name
- profile
- plan
- payment_info
- users - Users[]
- created_at
- updated_at
#### Users
- id
- account_id - Accounts.id
- name
- email
- auth
- roles - RBAC policy
- created_at
- updated_at

Blocks represent variable content (e.g., paragraph, list, checklist, chemical drawing),
yet they can be stored in one collection (polymorphic data).
#### Blocks
- id
- type  (e.g., paragraph, list, checklist, chemical drawing)
- content
- items (for lists and checklists)
- notebook_id - Notebooks.id
- parent_block_id (for hierarchical relationships, if needed)
- policies // User roles and permissions
- created_at
- updated_at
- previous_content (for versioning) - {content, updated_at, position, parent_block_id}[]
- deleted (boolean, default false)

Notebooks are an index of Blocks, more or less.
#### Notebooks
- id: string;
- title: string;
- blocks: Blocks.id[]; // Ordered Block ids
- policies: // User roles and permissions
- created_at: string;
- updated_at: string;
- previous_blocks (for versioning) - Blocks.id[]
- deleted (boolean, default false)
- // establish "publishing" points

### Scalability and Performance:
There may be some "mega-tenants" and using a document-driven data model will make horizontal scaling/ moving individual users to alternate resources much simpler.
DB per customer will make it easier to scale customers individually (aside: also can make "per customer" features cleaner).

During typical use, Users will interact with single blocks, probably in bursty, high-volume patterns.
Each block being represented by a document provides more infrastructure advantages. Id-based processing.
Keeping all information related to a Block in one document, we can easily move "hot documents" to resources closer to users. 
Redis or NATS can provide this functionality, then we write back to a central MongoDB instance less frequently.
UX stays smooth globally, data is preserved quickly, we gain some synchronization mechanism between users. 
If Collaborative notebooks are a first-class feature, we should choose a CRDT library https://automerge.org/ 
Perhaps even reconsider MongoDB and use CosmoDB, which allows us to write own conflict resolution policies?

#### Consequences
  - More complicated app code to handle vary-ing schemas
  - Default DB per cluster limit in MongoDB is "a few hundred" so scaling beyond this many customers will require customization.
  - more info: https://www.mongodb.com/docs/atlas/build-multi-tenant-arch/#each-tenant-in-its-own-database

### Security: 
  - One database per customer separation provides clear isolation between customers and one more layer of security (DB level User permissions).
  - Access control will be managed at the API level, with roles and permissions managed in the Accounts & Users collections.

### Future considerations:
  - The scaling and performance infra discussed above.
  - Data platform - OLAP with Clickhouse or something like that.
  - The Block collection schema will stay flexible forever.
  - The UI architecture makes it simple to plug in new Component types to interpret new Block types as needed.

## API Contract endpoints

#### Notebook CRUD+:

##### Create a Notebook:
POST /api/notebooks
Body: `{ "title": "Notebook Title", "user_id": "user123" }`
Response: `{ "notebook_id": "notebook123", "created_at": "...", ... }`

##### Retrieve a Notebook:
GET /api/notebooks/{notebook_id}
Response: `{ "notebook_id": "...", "title": "...", "blocks": [...], ... }`

##### Retrieve a Notebook with Blocks:
GET /api/notebooks/{notebook_id}/full
"hydrates the blocks"
Response: `{ "notebook_id": "...", "title": "...", "blocks": [ { "block_id": "...", "type": "paragraph", "content": "..."}, ... ] }`

##### Update a Notebook:
PUT /api/notebooks/{notebook_id}
Body: `{ "title": "Updated Title" }`
Response: `{ "notebook_id": "...", "updated_at": "..." }`

##### Delete a Notebook:
DELETE /api/notebooks/{notebook_id}
Response: `{ "message": "Notebook deleted" }`

##### Reorder Blocks:
PUT /api/notebooks/{notebook_id}/blocks/reorder
Body: `{ "ordered_block_ids": ["block1", "block2", ...] }`
Response: `{ "message": "Blocks reordered" }`

##### Get All Notebooks for a User:
GET /api/notebooks/users/{user_id}
Response: `[ { "notebook_id": "...", "title": "..." }, ... ]`

#### Blocks:
##### Create a Block
POST /api/blocks
Body: `{ "type": "paragraph", "content": "This is a paragraph.", "notebook_id": "notebook123", "user_id": "user123" }`
Response: `{ "block_id": "block123", "created_at": "...", ... }`

##### Update a Block:
PUT /api/blocks/{block_id}
Body: `{ "content": "Updated content", "version": "2" }`
Response: `{ "block_id": "...", "updated_at": "..." }`

##### Delete a Block:
DELETE /api/notebooks/{notebook_id}/blocks/{block_id}
Response: `{ "message": "Block deleted" }`

#### Versions
- Document revision history will initially be stored _in_ the document itself.
- MongoDB documents can be 16 MB in size, so we can store a lot of version info.
- Later, batch jobs can check for large or growing documents that may need to be split up and move older versions into "cold storage."

##### List Block Versions:
GET /api/blocks/{block_id}/versions
Response: `[ { "updated_at": "...", }, ... ]`

##### Retrieve a Specific Block Version:
GET /api/blocks/{block_id}/versions/{version_id}
Response: `{ "updated_at": "...", "content": "..." }`

##### Restore a Block Version:
POST /api/blocks/{block_id}/versions/{version_id}/restore
Response: `{ "block_id": "...", "restored_version": "..." }`

##### View Notebook Version History:
GET /api/notebooks/{notebook_id}/versions
Response: `[ { "updated_at": "...", "created_at": "..." }, ... ]`

##### Restore a Specific Notebook Version:
PUT /api/notebooks/{notebook_id}/versions/{version_id}
Response: `{ "notebook_id": "...", "blocks": [...], "created_at": "..." }`

## Frontend Strategy and POC:
   - Build: Vite 
   - Framework: React/ react-chemdoodle
   - State: Redux (or Zustand if sticking with React)
   - Styling: tachyonsCSS
   - Core Requirements:
     - The WebUI will implement "onchange" handlers to save the data to the backend.
     - Handlers will be "debounced" to prevent abusive calls to the backend.
     - Web workers can be implemented as a browser-side manager of the API.

   o A basic prototype showcasing:
       § Block creation, editing, and rearranging.
       § Basic version control functionality (e.g., viewing previous versions).
       § Note: the POC should be done just to prove feasibility of the solution
       and be very lightweight.
    Overview:
   ![Notebook Demo.png](src/assets/imgs/Notebook%20Demo.png)

  Edit Order active ("..." handles appear):
  ![ReorderBlocks Active.png](src/assets/imgs/ReorderBlocks%20Active.png)

## Versioning Strategy: 
  - git for application
  - In-document change-tracking + longterm cold storage
  - "Publish" points. It's not a "Save" it's a review and publish mechanism.
  
  Content changes will be tracked in the Notebook and Block Documents themselves.
  Versioning will be implemented automatically in the API, as changes to blocks will be appended to "previous_content"
  History viewing and Rollback will be a service called from the API route controllers.
  Version History:
  ![NotebookVersionHistory.png](src/assets/imgs/NotebookVersionHistory.png)

## Presentation:
   o Prepare a concise presentation for a 30-minute in-person session.
   o Focus on explaining the architecture and demonstrating the POC.
   o We will have 45 minutes blocked for the presentation and questions.

## Notes on POC

Built from create-vite --template react-ts provides a minimal setup to get React working in Vite with HMR and some
ESLint rules.

More notes:
Be passionate!
Use more product talk (how do users use this?) geogrpahy, usage patterns, other trade-offs for users
Keep gathering requirements and solution options
