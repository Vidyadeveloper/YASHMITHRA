// Data Model: purchaseOrder
module.exports = {
  "id": "purchaseOrder",
  "label": "PurchaseOrder",
  "description": "Purchase order sent to suppliers for replenishment or materials.",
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
      "id": "poId",
      "label": "PO ID",
      "type": "text",
      "description": "Unique purchase order identifier.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "supplierId",
      "label": "Supplier ID",
      "type": "text",
      "description": "Supplier referenced on this PO.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "itemId",
      "label": "Inventory Item ID",
      "type": "text",
      "description": "Inventory item being ordered.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "quantity",
      "label": "Quantity",
      "type": "number",
      "description": "Units requested on PO.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "cost",
      "label": "Cost",
      "type": "number",
      "description": "Unit cost on the PO.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "orderDate",
      "label": "Order Date",
      "type": "date",
      "description": "Date PO was created.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "expectedDelivery",
      "label": "Expected Delivery",
      "type": "date",
      "description": "Supplier promised delivery date.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "status",
      "label": "PO Status",
      "type": "text",
      "description": "PO lifecycle state (Created, Confirmed, Shipped, Received).",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    }
  ],
  "extends": null,
  "isProtected": false
};