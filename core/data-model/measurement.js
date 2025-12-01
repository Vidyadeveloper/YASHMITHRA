// Data Model: measurement
module.exports = {
  "id": "measurement",
  "label": "MeasurementRequest",
  "description": "Custom tailoring and measurement intake for bespoke orders.",
  "isEditable": true,
  "attributes": [
    {
      "id": "id",
      "type": "string",
      "label": "ID",
      "required": true,
      "unique": true,
      "indexed": true
    },
    {
      "id": "description",
      "type": "string",
      "label": "Description",
      "defaultValue": ""
    },
    {
      "id": "startDate",
      "type": "date",
      "label": "Start Date",
      "required": true
    },
    {
      "id": "endDate",
      "type": "date",
      "label": "End Date"
    },
    {
      "id": "createdBy",
      "type": "string",
      "label": "Created By",
      "accessControl": {
        "read": [
          "admin"
        ],
        "write": [
          "admin"
        ]
      }
    },
    {
      "id": "createdAt",
      "type": "datetime",
      "label": "Created At"
    },
    {
      "id": "status",
      "type": "string",
      "label": "Status",
      "defaultValue": "draft",
      "allowedValues": [
        "draft",
        "active",
        "inactive",
        "archived"
      ]
    },
    {
      "id": "version",
      "type": "number",
      "label": "Version",
      "defaultValue": 1
    },
    {
      "id": "createdAge",
      "type": "computed",
      "label": "Age (days)",
      "dependencies": [
        "createdAt"
      ]
    },
    {
      "id": "requestId",
      "label": "Request ID",
      "type": "text",
      "description": "Unique ID for the custom tailoring request.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "customerId",
      "label": "Customer ID",
      "type": "text",
      "description": "Reference to the customer requesting tailoring.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "measurementDetails",
      "label": "Measurement Details",
      "type": "text",
      "description": "Free-text or structured measurements and fit notes.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "preferredDate",
      "label": "Preferred Appointment Date",
      "type": "date",
      "description": "Date/time requested for measurement or fitting.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "fabricPreference",
      "label": "Fabric Preference",
      "type": "text",
      "description": "Preferred fabrics or trims for custom work.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "status",
      "label": "Request Status",
      "type": "text",
      "description": "Current state (Received, Scheduled, In Production, Completed).",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    }
  ],
  "extends": null,
  "isProtected": false
};