const BlazeCase = require("@blaze-case-ai/blaze-engine/core/case-type/blaze-case");

class NewProductIntroductionCase extends BlazeCase {
  constructor() {
    super(
      "new-product-introduction",
      "New Product Introduction",
      [
{
      id: "Concept",
      label: "Concept",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "new-product-introduction-concept-start",
          dataModelReference: { models: [] }
        },
{
          id: "npi-concept-1",
          label: "Record Concept Brief",
          type: "manual",
          status: "pending",
          view: "new-product-introduction-concept-record-concept-brief",
          dataModelReference: { models: ["productId", "name", "category", "silhouette", "materials", "color"] }
        },
{
          id: "npi-concept-2",
          label: "Assign Development Owner",
          type: "manual",
          status: "pending",
          view: "new-product-introduction-concept-assign-development-owner",
          dataModelReference: { models: ["productId", "status"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "new-product-introduction-concept-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Design_Review",
      label: "Design Review",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "new-product-introduction-design-review-start",
          dataModelReference: { models: [] }
        },
{
          id: "npi-design-1",
          label: "Upload Designs & Tech Pack",
          type: "manual",
          status: "pending",
          view: "new-product-introduction-design-review-upload-designs-tech-pack",
          dataModelReference: { models: ["productId", "materials", "sizeRange", "sku"] }
        },
{
          id: "npi-design-2",
          label: "Review & Approve Design",
          type: "manual",
          status: "pending",
          view: "new-product-introduction-design-review-review-approve-design",
          dataModelReference: { models: ["productId", "status"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "new-product-introduction-design-review-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Sampling",
      label: "Sampling",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "new-product-introduction-sampling-start",
          dataModelReference: { models: [] }
        },
{
          id: "npi-sample-1",
          label: "Create Sample Request to Supplier",
          type: "manual",
          status: "pending",
          view: "new-product-introduction-sampling-create-sample-request-to-supplier",
          dataModelReference: { models: ["productId", "supplierId", "materials"] }
        },
{
          id: "npi-sample-2",
          label: "Sample Feedback & Iterate",
          type: "manual",
          status: "pending",
          view: "new-product-introduction-sampling-sample-feedback-iterate",
          dataModelReference: { models: ["productId", "status"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "new-product-introduction-sampling-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Quality_Check",
      label: "Quality Check",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "new-product-introduction-quality-check-start",
          dataModelReference: { models: [] }
        },
{
          id: "npi-qc-1",
          label: "Run Quality & Fit Checks",
          type: "manual",
          status: "pending",
          view: "new-product-introduction-quality-check-run-quality-fit-checks",
          dataModelReference: { models: ["productId", "status"] }
        },
{
          id: "npi-qc-2",
          label: "Finalize Costing",
          type: "manual",
          status: "pending",
          view: "new-product-introduction-quality-check-finalize-costing",
          dataModelReference: { models: ["productId", "cost", "price"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "new-product-introduction-quality-check-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Launch",
      label: "Launch",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "new-product-introduction-launch-start",
          dataModelReference: { models: [] }
        },
{
          id: "npi-launch-1",
          label: "Set Launch Date & Inventory Targets",
          type: "manual",
          status: "pending",
          view: "new-product-introduction-launch-set-launch-date-inventory-targets",
          dataModelReference: { models: ["productId", "launchDate", "sku"] }
        },
{
          id: "npi-launch-2",
          label: "Make Product Active in Catalog",
          type: "manual",
          status: "pending",
          view: "new-product-introduction-launch-make-product-active-in-catalog",
          dataModelReference: { models: ["productId", "status"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "new-product-introduction-launch-end",
          dataModelReference: { models: [] }
        }
      ]
    }
      ]
    );
  }
}

module.exports = new NewProductIntroductionCase();