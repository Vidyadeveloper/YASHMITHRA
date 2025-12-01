// Data Model: order
module.exports = {
  "id": "order",
  "label": "Order",
  "description": "Customer order and fulfillment information.",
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
      "id": "orderId",
      "label": "Order ID",
      "type": "text",
      "description": "Unique order reference number.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "customerId",
      "label": "Customer ID",
      "type": "text",
      "description": "Reference to the customer who placed the order.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "productId",
      "label": "Product ID",
      "type": "text",
      "description": "Reference to the ordered product.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "quantity",
      "label": "Quantity",
      "type": "number",
      "description": "Number of units ordered.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "size",
      "label": "Size",
      "type": "text",
      "description": "Requested size variant.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "color",
      "label": "Color",
      "type": "text",
      "description": "Requested color option.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "price",
      "label": "Order Price",
      "type": "number",
      "description": "Final price charged for the line item.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "orderDate",
      "label": "Order Date",
      "type": "date",
      "description": "Date order was placed.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "deliveryDate",
      "label": "Requested Delivery Date",
      "type": "date",
      "description": "Desired delivery or expected ship date.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "status",
      "label": "Order Status",
      "type": "text",
      "description": "Order state (Pending, Paid, Picked, Shipped, Delivered, Returned).",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    }
  ],
  "extends": null,
  "isProtected": false
};