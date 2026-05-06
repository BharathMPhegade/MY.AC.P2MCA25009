# Stage 1

## REST API Design
### GET /notifications
Returns all notifications for a student.

Response:
```json
{
  "notifications": []
}
```

### POST /notifications
Creates a new notification.

Request:
```json
{
  "studentID": 1042,
  "type": "Placement",
  "message": "TCS Hiring"
}
```

---

# Stage 2

## Database Design

### Notifications Table

| Column | Type |
|--------|-------|
| id | UUID |
| studentID | INT |
| type | VARCHAR |
| message | TEXT |
| isRead | BOOLEAN |
| createdAt | TIMESTAMP |

### SQL Query

```sql
CREATE TABLE notifications (
    id UUID PRIMARY KEY,
    studentID INT,
    type VARCHAR(50),
    message TEXT,
    isRead BOOLEAN,
    createdAt TIMESTAMP
);
```

---

# Stage 3

## Query Optimization

Given Query:

```sql
SELECT * FROM notifications
WHERE studentID = 1042
AND isRead = false
ORDER BY createdAt DESC;
```

### Problem

The query becomes slow because the database performs a full table scan when the notifications table grows large.

### Solution

Create a composite index:

```sql
CREATE INDEX idx_notifications
ON notifications(studentID, isRead, createdAt DESC);
```

This improves filtering and sorting performance.

---

# Stage 4

## Performance Improvements

To improve performance:

- Use pagination
- Cache recent notifications
- Use indexing
- Use lazy loading
- Reduce repeated database queries

---

# Stage 5

## Notification Queue System

Problems with synchronous sending:

- Slow response
- Server overload
- Email failures stop processing

### Better Solution

Use:
- RabbitMQ
- Kafka
- Background workers

Flow:

1. Store notification in DB
2. Push message to queue
3. Worker processes notifications asynchronously

---

# Stage 6

## Priority Inbox

Priority score formula:

```text
priority = typeWeight + recencyScore
```

### Type Weight

| Type | Weight |
|---|---|
| Placement | 10 |
| Result | 8 |
| Event | 5 |

### Features

- Most important notifications shown first
- New notifications dynamically reordered
- Efficient sorting using heaps/priority queues