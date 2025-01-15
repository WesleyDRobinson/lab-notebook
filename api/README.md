#### Notebook CRUD+:
POST /api/notebooks
Body: `{ "title": "Notebook Title", "user_id": "user123" }`
Response: `{ "notebook_id": "notebook123", "created_at": "...", ... }`

GET /api/notebooks/{notebook_id}
Response: `{ "notebook_id": "...", "title": "...", "blocks": [...], ... }`

Retrieve a Notebook with Blocks:
GET /api/notebooks/{notebook_id}/full
Response: `{ "notebook_id": "...", "title": "...", "blocks": [ { "block_id": "...", "type": "paragraph", "content": "..."}, ... ] }`

PUT /api/notebooks/{notebook_id}
Body: `{ "title": "Updated Title" }`
Response: `{ "notebook_id": "...", "updated_at": "..." }`

DELETE /api/notebooks/{notebook_id}
Response: `{ "message": "Notebook deleted" }`

Get All Notebooks for User:
GET /api/users/{user_id}/notebooks
Response: `[ { "notebook_id": "...", "title": "..." }, ... ]`

Reorder Blocks:
PUT /api/notebooks/{notebook_id}/blocks/reorder
Body: `{ "ordered_block_ids": ["block1", "block2", ...] }`
Response: `{ "message": "Blocks reordered" }`

#### Blocks:
##### CREATE a Block
POST /api/blocks
Body: `{ "type": "paragraph", "content": "This is a paragraph." }`
Response: `{ "block_id": "block123", "created_at": "...", ... }`

##### Update a Block:
PUT /api/blocks/{block_id}
Body: `{ "content": "Updated content", "version": "2" }`
Response: `{ "block_id": "...", "updated_at": "..." }`

##### Delete a Block:
DELETE /api/notebooks/{notebook_id}/blocks/{block_id}
Response: `{ "message": "Block deleted" }`

#### Versions
A Service will determine "when to create a new version" for blocks and notebooks.
The service will be called from the API route controllers.

##### List Block Versions:
GET /api/blocks/{block_id}/versions
Response: `[ { "updated_at": "...", "content": "..." }, ... ]`

##### Retrieve a Specific Block Version:
GET /api/blocks/{block_id}/versions/{updated_at}
Response: `{ "updated_at": "...", "content": "..." }`

##### Restore a Block Version:
POST /api/blocks/{block_id}/versions/{version_number}/restore
Response: `{ "block_id": "...", "restored_version": "..." }`

##### View Notebook Version History:
GET /api/notebooks/{notebook_id}/versions
Response: `[ { "updated_at": "...", "created_at": "..." }, ... ]`

##### Retrieve a Specific Notebook Version:
GET /api/notebooks/{notebook_id}/versions/{version_number}
Response: `{ "notebook_id": "...", "blocks": [...], "created_at": "..." }`