const BlazeCase = require("@blaze-case-ai/blaze-engine/core/case-type/blaze-case");

class CustomerOrderFulfillmentCase extends BlazeCase {
  constructor() {
    super(
      "customer-order-fulfillment",
      "Customer Order Fulfillment",
      [
{
      id: "Order_Capture",
      label: "Order Capture",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "customer-order-fulfillment-order-capture-start",
          dataModelReference: { models: [] }
        },
{
          id: "order-capture-1",
          label: "Collect Customer Details",
          type: "manual",
          status: "pending",
          view: "customer-order-fulfillment-order-capture-collect-customer-details",
          dataModelReference: { models: ["customerId", "firstName", "lastName", "email", "phone", "address"] }
        },
{
          id: "order-capture-2",
          label: "Create Order",
          type: "manual",
          status: "pending",
          view: "customer-order-fulfillment-order-capture-create-order",
          dataModelReference: { models: ["orderId", "customerId", "productId", "quantity", "size", "color", "orderDate", "price"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "customer-order-fulfillment-order-capture-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Payment_&_Validation",
      label: "Payment & Validation",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "customer-order-fulfillment-payment-validation-start",
          dataModelReference: { models: [] }
        },
{
          id: "order-payment-1",
          label: "Authorize Payment",
          type: "manual",
          status: "pending",
          view: "customer-order-fulfillment-payment-validation-authorize-payment",
          dataModelReference: { models: ["orderId", "status"] }
        },
{
          id: "order-payment-2",
          label: "Validate Order Availability",
          type: "manual",
          status: "pending",
          view: "customer-order-fulfillment-payment-validation-validate-order-availability",
          dataModelReference: { models: ["orderId", "productId", "quantity", "stockLevel"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "customer-order-fulfillment-payment-validation-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Fulfillment",
      label: "Fulfillment",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "customer-order-fulfillment-fulfillment-start",
          dataModelReference: { models: [] }
        },
{
          id: "order-fulfill-1",
          label: "Reserve Inventory",
          type: "manual",
          status: "pending",
          view: "customer-order-fulfillment-fulfillment-reserve-inventory",
          dataModelReference: { models: ["itemId", "productId", "stockLevel"] }
        },
{
          id: "order-fulfill-2",
          label: "Pick & Pack",
          type: "manual",
          status: "pending",
          view: "customer-order-fulfillment-fulfillment-pick-pack",
          dataModelReference: { models: ["orderId", "status"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "customer-order-fulfillment-fulfillment-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Shipment_&_Delivery",
      label: "Shipment & Delivery",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "customer-order-fulfillment-shipment-delivery-start",
          dataModelReference: { models: [] }
        },
{
          id: "order-ship-1",
          label: "Ship Order",
          type: "manual",
          status: "pending",
          view: "customer-order-fulfillment-shipment-delivery-ship-order",
          dataModelReference: { models: ["orderId", "deliveryDate", "status"] }
        },
{
          id: "order-ship-2",
          label: "Confirm Delivery & Close",
          type: "manual",
          status: "pending",
          view: "customer-order-fulfillment-shipment-delivery-confirm-delivery-close",
          dataModelReference: { models: ["orderId", "status"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "customer-order-fulfillment-shipment-delivery-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Aftercare",
      label: "Aftercare",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "customer-order-fulfillment-aftercare-start",
          dataModelReference: { models: [] }
        },
{
          id: "order-after-1",
          label: "Post-Delivery Follow-up",
          type: "manual",
          status: "pending",
          view: "customer-order-fulfillment-aftercare-post-delivery-follow-up",
          dataModelReference: { models: ["orderId", "customerId"] }
        },
{
          id: "order-after-2",
          label: "Manage Returns / Alterations",
          type: "manual",
          status: "pending",
          view: "customer-order-fulfillment-aftercare-manage-returns-alterations",
          dataModelReference: { models: ["orderId", "status"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "customer-order-fulfillment-aftercare-end",
          dataModelReference: { models: [] }
        }
      ]
    }
      ]
    );
  }
}

module.exports = new CustomerOrderFulfillmentCase();