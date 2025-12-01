const BlazeCase = require("@blaze-case-ai/blaze-engine/core/case-type/blaze-case");

class InventoryReplenishment&PurchaseOrderCase extends BlazeCase {
  constructor() {
    super(
      "inventory-replenishment-purchase-order",
      "Inventory Replenishment & Purchase Order",
      [
{
      id: "Stock_Review",
      label: "Stock Review",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "inventory-replenishment-purchase-order-stock-review-start",
          dataModelReference: { models: [] }
        },
{
          id: "inv-review-1",
          label: "Run Stock Report & Identify Shortages",
          type: "manual",
          status: "pending",
          view: "inventory-replenishment-purchase-order-stock-review-run-stock-report-identify-shortages",
          dataModelReference: { models: ["itemId", "productId", "stockLevel", "reorderThreshold"] }
        },
{
          id: "inv-review-2",
          label: "Approve Reorder Recommendation",
          type: "manual",
          status: "pending",
          view: "inventory-replenishment-purchase-order-stock-review-approve-reorder-recommendation",
          dataModelReference: { models: ["itemId", "stockLevel", "reorderThreshold"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "inventory-replenishment-purchase-order-stock-review-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Create_PO",
      label: "Create PO",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "inventory-replenishment-purchase-order-create-po-start",
          dataModelReference: { models: [] }
        },
{
          id: "inv-po-1",
          label: "Create Purchase Order",
          type: "manual",
          status: "pending",
          view: "inventory-replenishment-purchase-order-create-po-create-purchase-order",
          dataModelReference: { models: ["poId", "itemId", "quantity", "supplierId", "orderDate", "cost"] }
        },
{
          id: "inv-po-2",
          label: "Send PO to Supplier",
          type: "manual",
          status: "pending",
          view: "inventory-replenishment-purchase-order-create-po-send-po-to-supplier",
          dataModelReference: { models: ["poId", "supplierId", "status"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "inventory-replenishment-purchase-order-create-po-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Supplier_Confirmation",
      label: "Supplier Confirmation",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "inventory-replenishment-purchase-order-supplier-confirmation-start",
          dataModelReference: { models: [] }
        },
{
          id: "inv-supp-1",
          label: "Supplier Confirms & Updates ETA",
          type: "manual",
          status: "pending",
          view: "inventory-replenishment-purchase-order-supplier-confirmation-supplier-confirms-updates-eta",
          dataModelReference: { models: ["poId", "expectedDelivery", "status"] }
        },
{
          id: "inv-supp-2",
          label: "Track Shipment",
          type: "manual",
          status: "pending",
          view: "inventory-replenishment-purchase-order-supplier-confirmation-track-shipment",
          dataModelReference: { models: ["poId", "status"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "inventory-replenishment-purchase-order-supplier-confirmation-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Receive_&_QC",
      label: "Receive & QC",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "inventory-replenishment-purchase-order-receive-qc-start",
          dataModelReference: { models: [] }
        },
{
          id: "inv-receive-1",
          label: "Receive Goods & Perform QC",
          type: "manual",
          status: "pending",
          view: "inventory-replenishment-purchase-order-receive-qc-receive-goods-perform-qc",
          dataModelReference: { models: ["poId", "itemId", "status"] }
        },
{
          id: "inv-receive-2",
          label: "Record Stock Update",
          type: "manual",
          status: "pending",
          view: "inventory-replenishment-purchase-order-receive-qc-record-stock-update",
          dataModelReference: { models: ["itemId", "stockLevel", "lastUpdated"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "inventory-replenishment-purchase-order-receive-qc-end",
          dataModelReference: { models: [] }
        }
      ]
    }
      ]
    );
  }
}

module.exports = new InventoryReplenishment&PurchaseOrderCase();