# LogisticPro API Documentation

## Base URL
\`\`\`
https://your-domain.com/api
\`\`\`

## Authentication
All API endpoints require JWT authentication. Include the token in the Authorization header:
\`\`\`
Authorization: Bearer <your-jwt-token>
\`\`\`

## Products API

### List Products
\`\`\`http
GET /api/products
\`\`\`

**Query Parameters:**
- `category` (optional) - Filter by category
- `status` (optional) - Filter by status (in-stock, low-stock, out-of-stock)
- `search` (optional) - Search by name or SKU

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "sku": "PRD-8901",
      "name": "Wireless Keyboard",
      "category": "Electronics",
      "unit_price": 49.99,
      "quantity": 245,
      "threshold": 50,
      "status": "in-stock",
      "qr_code": "QR123456",
      "created_at": "2025-01-15T10:00:00Z"
    }
  ]
}
\`\`\`

### Create Product
\`\`\`http
POST /api/products
\`\`\`

**Request Body:**
\`\`\`json
{
  "sku": "PRD-8901",
  "name": "Wireless Keyboard",
  "description": "Ergonomic wireless keyboard",
  "category": "Electronics",
  "unit_price": 49.99,
  "quantity": 245,
  "threshold": 50
}
\`\`\`

### Update Product
\`\`\`http
PUT /api/products/:id
\`\`\`

### Delete Product
\`\`\`http
DELETE /api/products/:id
\`\`\`

## Deliveries API

### List Deliveries
\`\`\`http
GET /api/deliveries
\`\`\`

**Query Parameters:**
- `status` (optional) - Filter by status
- `driver_id` (optional) - Filter by driver

### Create Delivery
\`\`\`http
POST /api/deliveries
\`\`\`

**Request Body:**
\`\`\`json
{
  "destination_address": "123 Main St, Boston, MA",
  "destination_lat": 42.3601,
  "destination_lng": -71.0589,
  "scheduled_date": "2025-01-20T14:00:00Z",
  "driver_id": "uuid",
  "items": [
    {
      "product_id": "uuid",
      "quantity": 10,
      "unit_price": 49.99
    }
  ]
}
\`\`\`

### Update Delivery Status
\`\`\`http
PUT /api/deliveries/:id
\`\`\`

### Save Electronic Signature
\`\`\`http
POST /api/deliveries/:id/signature
\`\`\`

**Request Body:**
\`\`\`json
{
  "signature_data": "base64-encoded-image",
  "signed_by": "John Doe"
}
\`\`\`

## Notifications API

### Get Notifications
\`\`\`http
GET /api/notifications?user_id=uuid&unread_only=true
\`\`\`

### Mark as Read
\`\`\`http
PUT /api/notifications
\`\`\`

## Analytics API

### Dashboard Analytics
\`\`\`http
GET /api/analytics/dashboard?period=7d
\`\`\`

## Traceability API

### Product Movement History
\`\`\`http
GET /api/traceability/:productId
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "product_id": "uuid",
    "movements": [
      {
        "id": "uuid",
        "movement_type": "entry",
        "quantity": 500,
        "from_location": "Supplier Warehouse",
        "to_location": "Main Warehouse",
        "timestamp": "2025-01-15T10:00:00Z",
        "performed_by": "John Doe"
      }
    ]
  }
}
\`\`\`

## Error Responses

All endpoints return consistent error responses:

\`\`\`json
{
  "success": false,
  "message": "Error description",
  "error_code": "ERROR_CODE"
}
\`\`\`

**HTTP Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error
