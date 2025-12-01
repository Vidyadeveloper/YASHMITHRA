// Data Model: product
module.exports = {
  "id": "product",
  "label": "Product",
  "description": "Core product catalog entry capturing style, materials, pricing and launch details.",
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
      "id": "productId",
      "label": "Product ID",
      "type": "text",
      "description": "Unique identifier for the product (SKU root).",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "name",
      "label": "Name",
      "type": "text",
      "description": "Commercial name of the style.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "category",
      "label": "Category",
      "type": "text",
      "description": "Product category (e.g., Saree, Lehenga, Kurta, Dress).",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "silhouette",
      "label": "Silhouette",
      "type": "text",
      "description": "Silhouette or cut that defines the garment's shape.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "materials",
      "label": "Materials",
      "type": "text",
      "description": "Primary fabrics and notable trims used.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "color",
      "label": "Color",
      "type": "text",
      "description": "Primary color(s) for the product.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "sizeRange",
      "label": "Size Range",
      "type": "text",
      "description": "Available sizes (e.g., S-XL or custom).",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "sku",
      "label": "SKU",
      "type": "text",
      "description": "Stock keeping unit identifier.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "price",
      "label": "Retail Price",
      "type": "number",
      "description": "Customer-facing price.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "cost",
      "label": "Cost",
      "type": "number",
      "description": "Internal cost to produce the item.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "launchDate",
      "label": "Planned Launch Date",
      "type": "date",
      "description": "Target date to make the product available.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "status",
      "label": "Status",
      "type": "text",
      "description": "Current product lifecycle status (Draft, Sample, Active, Retired).",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    }
  ],
  "extends": null,
  "isProtected": false
};