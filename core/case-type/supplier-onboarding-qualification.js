const BlazeCase = require("@blaze-case-ai/blaze-engine/core/case-type/blaze-case");

class SupplierOnboarding&QualificationCase extends BlazeCase {
  constructor() {
    super(
      "supplier-onboarding-qualification",
      "Supplier Onboarding & Qualification",
      [
{
      id: "Application",
      label: "Application",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "supplier-onboarding-qualification-application-start",
          dataModelReference: { models: [] }
        },
{
          id: "supp-app-1",
          label: "Capture Supplier Application",
          type: "manual",
          status: "pending",
          view: "supplier-onboarding-qualification-application-capture-supplier-application",
          dataModelReference: { models: ["supplierId", "name", "contactEmail", "phone", "materialsSupplied"] }
        },
{
          id: "supp-app-2",
          label: "Assign Sourcing Owner",
          type: "manual",
          status: "pending",
          view: "supplier-onboarding-qualification-application-assign-sourcing-owner",
          dataModelReference: { models: ["supplierId"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "supplier-onboarding-qualification-application-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Qualification",
      label: "Qualification",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "supplier-onboarding-qualification-qualification-start",
          dataModelReference: { models: [] }
        },
{
          id: "supp-qual-1",
          label: "Evaluate Samples & Capabilities",
          type: "manual",
          status: "pending",
          view: "supplier-onboarding-qualification-qualification-evaluate-samples-capabilities",
          dataModelReference: { models: ["supplierId", "materialsSupplied", "leadTimeDays"] }
        },
{
          id: "supp-qual-2",
          label: "Reference Checks & Rating",
          type: "manual",
          status: "pending",
          view: "supplier-onboarding-qualification-qualification-reference-checks-rating",
          dataModelReference: { models: ["supplierId", "rating"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "supplier-onboarding-qualification-qualification-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Contracting",
      label: "Contracting",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "supplier-onboarding-qualification-contracting-start",
          dataModelReference: { models: [] }
        },
{
          id: "supp-contract-1",
          label: "Negotiate Terms & Create Contract",
          type: "manual",
          status: "pending",
          view: "supplier-onboarding-qualification-contracting-negotiate-terms-create-contract",
          dataModelReference: { models: ["supplierId"] }
        },
{
          id: "supp-contract-2",
          label: "Set Approved Materials & Pricing",
          type: "manual",
          status: "pending",
          view: "supplier-onboarding-qualification-contracting-set-approved-materials-pricing",
          dataModelReference: { models: ["supplierId", "materialsSupplied"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "supplier-onboarding-qualification-contracting-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Activation",
      label: "Activation",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "supplier-onboarding-qualification-activation-start",
          dataModelReference: { models: [] }
        },
{
          id: "supp-activate-1",
          label: "Activate Supplier & Create First PO",
          type: "manual",
          status: "pending",
          view: "supplier-onboarding-qualification-activation-activate-supplier-create-first-po",
          dataModelReference: { models: ["supplierId", "poId", "status"] }
        },
{
          id: "supp-activate-2",
          label: "Monitor First Deliveries",
          type: "manual",
          status: "pending",
          view: "supplier-onboarding-qualification-activation-monitor-first-deliveries",
          dataModelReference: { models: ["poId", "expectedDelivery", "status"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "supplier-onboarding-qualification-activation-end",
          dataModelReference: { models: [] }
        }
      ]
    }
      ]
    );
  }
}

module.exports = new SupplierOnboarding&QualificationCase();