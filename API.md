# Lab Notebook API Documentation

## Base URL

```
http://localhost:3000/api
```

## Response Format

All endpoints return JSON. Successful responses include the requested data, while error responses follow this format:

```json
{
  "error": "Error message",
  "details": [] // Optional validation details
}
```

## HTTP Status Codes

- `200 OK` - Request succeeded
- `201 Created` - Resource created successfully
- `400 Bad Request` - Invalid request data
- `404 Not Found` - Resource not found
- `429 Too Many Requests` - Rate limit exceeded
- `500 Internal Server Error` - Server error

---

## Endpoints

### Health Check

#### GET /health

Check API health status.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-01-15T10:00:00.000Z"
}
```

---

## Notebooks

### Create Notebook

#### POST /notebooks

Create a new notebook.

**Request Body:**
```json
{
  "title": "My Lab Notebook",
  "user_id": "user123"
}
```

**Response:** `201 Created`
```json
{
  "notebook_id": "notebook_abc123",
  "title": "My Lab Notebook",
  "user_id": "user123",
  "blocks": [],
  "created_at": "2025-01-15T10:00:00.000Z",
  "updated_at": "2025-01-15T10:00:00.000Z"
}
```

---

### Get Notebook

#### GET /notebooks/:notebook_id

Get notebook metadata (without full block data).

**Response:** `200 OK`
```json
{
  "notebook_id": "notebook_abc123",
  "title": "My Lab Notebook",
  "user_id": "user123",
  "blocks": ["block_1", "block_2"],
  "created_at": "2025-01-15T10:00:00.000Z",
  "updated_at": "2025-01-15T10:00:00.000Z"
}
```

---

### Get Notebook with Full Blocks

#### GET /notebooks/:notebook_id/full

Get notebook with complete block data (hydrated).

**Response:** `200 OK`
```json
{
  "notebook_id": "notebook_abc123",
  "title": "My Lab Notebook",
  "user_id": "user123",
  "blocks": [
    {
      "block_id": "block_1",
      "type": "paragraph",
      "content": "This is a paragraph.",
      "position": 0,
      "created_at": "2025-01-15T10:00:00.000Z",
      "updated_at": "2025-01-15T10:00:00.000Z"
    }
  ],
  "created_at": "2025-01-15T10:00:00.000Z",
  "updated_at": "2025-01-15T10:00:00.000Z"
}
```

---

### Update Notebook

#### PUT /notebooks/:notebook_id

Update notebook properties.

**Request Body:**
```json
{
  "title": "Updated Notebook Title"
}
```

**Response:** `200 OK`
```json
{
  "notebook_id": "notebook_abc123",
  "title": "Updated Notebook Title",
  "updated_at": "2025-01-15T11:00:00.000Z"
}
```

---

### Delete Notebook

#### DELETE /notebooks/:notebook_id

Soft delete a notebook and all its blocks.

**Response:** `200 OK`
```json
{
  "message": "Notebook deleted successfully"
}
```

---

### Get User Notebooks

#### GET /users/:user_id/notebooks

Get all notebooks for a user.

**Response:** `200 OK`
```json
[
  {
    "notebook_id": "notebook_abc123",
    "title": "My Lab Notebook",
    "created_at": "2025-01-15T10:00:00.000Z",
    "updated_at": "2025-01-15T10:00:00.000Z"
  }
]
```

---

### Reorder Blocks

#### PUT /notebooks/:notebook_id/blocks/reorder

Reorder blocks in a notebook.

**Request Body:**
```json
{
  "ordered_block_ids": ["block_3", "block_1", "block_2"]
}
```

**Response:** `200 OK`
```json
{
  "message": "Blocks reordered successfully"
}
```

---

### Get Notebook Versions

#### GET /notebooks/:notebook_id/versions

Get version history for a notebook.

**Response:** `200 OK`
```json
[
  {
    "version_index": 0,
    "updated_at": "2025-01-15T10:00:00.000Z",
    "action": "published",
    "user_id": "user123",
    "block_count": 5
  }
]
```

---

### Get Specific Notebook Version

#### GET /notebooks/:notebook_id/versions/:version_index

Get a specific version of a notebook.

**Response:** `200 OK`
```json
{
  "version_index": 0,
  "blocks": ["block_1", "block_2"],
  "updated_at": "2025-01-15T10:00:00.000Z",
  "action": "published",
  "user_id": "user123"
}
```

---

### Restore Notebook Version

#### POST /notebooks/:notebook_id/versions/:version_index/restore

Restore a notebook to a previous version.

**Response:** `200 OK`
```json
{
  "notebook_id": "notebook_abc123",
  "blocks": ["block_1", "block_2"],
  "restored_from": "2025-01-15T10:00:00.000Z"
}
```

---

## Blocks

### Create Block

#### POST /blocks

Create a new block.

**Request Body:**
```json
{
  "type": "paragraph",
  "content": "Block content here",
  "notebook_id": "notebook_abc123",
  "position": 0
}
```

**Valid block types:** `paragraph`, `list`, `checklist`, `chemical`

**Response:** `201 Created`
```json
{
  "block_id": "block_xyz789",
  "type": "paragraph",
  "content": "Block content here",
  "position": 0,
  "created_at": "2025-01-15T10:00:00.000Z",
  "updated_at": "2025-01-15T10:00:00.000Z"
}
```

---

### Update Block

#### PUT /blocks/:block_id

Update block content or properties.

**Request Body:**
```json
{
  "content": "Updated content",
  "position": 1
}
```

**Response:** `200 OK`
```json
{
  "block_id": "block_xyz789",
  "type": "paragraph",
  "content": "Updated content",
  "position": 1,
  "updated_at": "2025-01-15T11:00:00.000Z"
}
```

---

### Delete Block

#### DELETE /notebooks/:notebook_id/blocks/:block_id

Delete a block from a notebook.

**Response:** `200 OK`
```json
{
  "message": "Block deleted successfully"
}
```

---

### Get Block Versions

#### GET /blocks/:block_id/versions

Get version history for a block.

**Response:** `200 OK`
```json
[
  {
    "version_index": 0,
    "updated_at": "2025-01-15T10:00:00.000Z",
    "position": 0
  }
]
```

---

### Get Specific Block Version

#### GET /blocks/:block_id/versions/:version_index

Get a specific version of a block.

**Response:** `200 OK`
```json
{
  "version_index": 0,
  "content": "Previous content",
  "updated_at": "2025-01-15T10:00:00.000Z",
  "position": 0
}
```

---

### Restore Block Version

#### POST /blocks/:block_id/versions/:version_index/restore

Restore a block to a previous version.

**Response:** `200 OK`
```json
{
  "block_id": "block_xyz789",
  "content": "Restored content",
  "restored_from": "2025-01-15T10:00:00.000Z"
}
```

---

## Rate Limiting

The API implements rate limiting to prevent abuse:

- **Window**: 15 minutes (configurable)
- **Max Requests**: 100 per window (configurable)

When rate limited, you'll receive a `429 Too Many Requests` response.

---

## Error Handling

### Validation Errors

When request validation fails, you'll receive a `400` response:

```json
{
  "error": "Validation failed",
  "details": [
    {
      "path": "body.title",
      "message": "Required"
    }
  ]
}
```

### Resource Not Found

When a resource doesn't exist, you'll receive a `404` response:

```json
{
  "error": "Notebook not found"
}
```

---

## Versioning Strategy

- Block content changes are automatically tracked
- Up to 100 versions stored per block
- Up to 50 versions stored per notebook
- Older versions can be moved to cold storage (future feature)
- Each version includes timestamp and metadata

---

## Best Practices

1. **Auto-save**: Debounce updates (600ms recommended) to avoid excessive API calls
2. **Error Handling**: Always handle API errors gracefully
3. **Loading States**: Show loading indicators for better UX
4. **Optimistic Updates**: Update UI immediately, revert on error
5. **Version History**: Query versions only when needed
6. **Pagination**: Future feature for large datasets

---

## Future Enhancements

- Authentication and authorization
- Real-time collaboration (WebSockets/CRDT)
- Search functionality
- Bulk operations
- Export/import capabilities
- Pagination for large result sets
- GraphQL endpoint
