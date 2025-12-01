
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class InventoryReplenishmentPurchaseOrderStockReviewRunStockReportIdentifyShortages extends DynamicHtmlElement {
   constructor() {
    super();
  }


  connectedCallback() {
    this.render();
    super.connectedCallback();
  }

  render() {
    this.shadowRoot.innerHTML = `
      
        <blaze-field-group id="fg-data" context="data"></blaze-field-group>
      
    `;

    
      const fgdata = this.shadowRoot.getElementById("fg-data");
      fgdata.context = "data";
      fgdata.model = {};
      
    
          // 1️⃣ Render fields immediately with default labels
    fgdata.fields = [{"id":"itemId","name":"Inventory Item ID","type":"text","required":false,"description":"Identifier for stock record.","label":"Inventory Item ID"},{"id":"productId","name":"Product ID","type":"text","required":false,"description":"Unique identifier for the product (SKU root).","label":"Product ID"},{"id":"stockLevel","name":"Stock Level","type":"number","required":false,"description":"Current on-hand quantity.","label":"Stock Level"},{"id":"reorderThreshold","name":"Reorder Threshold","type":"number","required":false,"description":"When stockLevel <= this number, create replenishment PO.","label":"Reorder Threshold"}];

    // 2️⃣ Apply translations later (if available)
    this.updateFieldLabels();
      
      fgdata.data = { "data": this._formData.data || {} };
   

  }

  populateForm() {
    
    const fgdata = this.shadowRoot?.getElementById("fg-data");
    if (fgdata) {
      fgdata.data = { "data": this._formData["data"] || {} };
    }
  
  }
}

customElements.define("inventory-replenishment-purchase-order-stock-review-run-stock-report-identify-shortages", InventoryReplenishmentPurchaseOrderStockReviewRunStockReportIdentifyShortages);
export default InventoryReplenishmentPurchaseOrderStockReviewRunStockReportIdentifyShortages;
