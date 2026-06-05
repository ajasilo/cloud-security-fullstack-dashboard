# Cloud Security Full Stack Dashboard

A Full Stack Cloud Security Dashboard built with React, Node.js, and Express.

## Overview

This project demonstrates the integration of a React frontend with a Node.js + Express backend API to simulate AWS IAM governance and security monitoring workflows.

The dashboard consumes REST API endpoints and displays IAM-related security information including user inventory, MFA compliance, risk classification, and audit reporting.

---

## Features

- IAM User Inventory
- MFA Compliance Monitoring
- Risk Classification
- Dynamic API Integration
- REST API Consumption
- Full Stack Architecture
- Security Dashboard Visualization

---

## Technology Stack

### Frontend

- React
- Vite
- JavaScript
- CSS

### Backend

- Node.js
- Express.js
- REST API

### Version Control

- Git
- GitHub

---

## Architecture

```text
React Frontend
      ↓
Fetch API
      ↓
Node.js + Express
      ↓
JSON Response
```

---

## Sample API Endpoint

```http
GET /users
```

Response:

```json
[
  {
    "username": "john.admin",
    "mfa": "Enabled",
    "lastLogin": "2026-06-01",
    "risk": "Low"
  }
]
```

---

## Security Use Cases

- IAM Governance Reporting
- MFA Compliance Validation
- Inactive User Monitoring
- Security Risk Classification
- Audit Dashboard Visualization

---

## Future Enhancements

- AWS EC2 Deployment
- AWS S3 Static Website Hosting
- AWS CloudFront
- AWS CloudWatch Monitoring
- DynamoDB Integration
- User Authentication

---

## Author

Alpie Asilo

Cloud Security Engineer | AWS | DevSecOps | Cybersecurity
