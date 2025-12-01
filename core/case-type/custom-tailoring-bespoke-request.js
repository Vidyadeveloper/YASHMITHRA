const BlazeCase = require("@blaze-case-ai/blaze-engine/core/case-type/blaze-case");

class CustomTailoring&BespokeRequestCase extends BlazeCase {
  constructor() {
    super(
      "custom-tailoring-bespoke-request",
      "Custom Tailoring & Bespoke Request",
      [
{
      id: "Request_Intake",
      label: "Request Intake",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "custom-tailoring-bespoke-request-request-intake-start",
          dataModelReference: { models: [] }
        },
{
          id: "bespoke-intake-1",
          label: "Capture Request & Measurements",
          type: "manual",
          status: "pending",
          view: "custom-tailoring-bespoke-request-request-intake-capture-request-measurements",
          dataModelReference: { models: ["requestId", "customerId", "measurementDetails", "preferredDate"] }
        },
{
          id: "bespoke-intake-2",
          label: "Confirm Fabric & Timeline",
          type: "manual",
          status: "pending",
          view: "custom-tailoring-bespoke-request-request-intake-confirm-fabric-timeline",
          dataModelReference: { models: ["fabricPreference", "preferredDate", "status"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "custom-tailoring-bespoke-request-request-intake-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Production",
      label: "Production",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "custom-tailoring-bespoke-request-production-start",
          dataModelReference: { models: [] }
        },
{
          id: "bespoke-prod-1",
          label: "Create Production Order",
          type: "manual",
          status: "pending",
          view: "custom-tailoring-bespoke-request-production-create-production-order",
          dataModelReference: { models: ["requestId", "productId", "status"] }
        },
{
          id: "bespoke-prod-2",
          label: "Monitor Production Progress",
          type: "manual",
          status: "pending",
          view: "custom-tailoring-bespoke-request-production-monitor-production-progress",
          dataModelReference: { models: ["requestId", "status"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "custom-tailoring-bespoke-request-production-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Fitting",
      label: "Fitting",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "custom-tailoring-bespoke-request-fitting-start",
          dataModelReference: { models: [] }
        },
{
          id: "bespoke-fit-1",
          label: "Schedule & Conduct Fitting",
          type: "manual",
          status: "pending",
          view: "custom-tailoring-bespoke-request-fitting-schedule-conduct-fitting",
          dataModelReference: { models: ["requestId", "preferredDate", "measurementDetails"] }
        },
{
          id: "bespoke-fit-2",
          label: "Record Fit Amendments",
          type: "manual",
          status: "pending",
          view: "custom-tailoring-bespoke-request-fitting-record-fit-amendments",
          dataModelReference: { models: ["measurementDetails", "status"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "custom-tailoring-bespoke-request-fitting-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Delivery_&_Completion",
      label: "Delivery & Completion",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "custom-tailoring-bespoke-request-delivery-completion-start",
          dataModelReference: { models: [] }
        },
{
          id: "bespoke-delivery-1",
          label: "Finalize Delivery",
          type: "manual",
          status: "pending",
          view: "custom-tailoring-bespoke-request-delivery-completion-finalize-delivery",
          dataModelReference: { models: ["requestId", "status"] }
        },
{
          id: "bespoke-delivery-2",
          label: "Capture Customer Feedback",
          type: "manual",
          status: "pending",
          view: "custom-tailoring-bespoke-request-delivery-completion-capture-customer-feedback",
          dataModelReference: { models: ["requestId", "customerId"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "custom-tailoring-bespoke-request-delivery-completion-end",
          dataModelReference: { models: [] }
        }
      ]
    }
      ]
    );
  }
}

module.exports = new CustomTailoring&BespokeRequestCase();