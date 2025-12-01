
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class InventoryReplenishmentPurchaseOrderSupplierConfirmationSupplierConfirmsUpdatesEta extends DynamicHtmlElement {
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
    fgdata.fields = [{"id":"poId","name":"PO ID","type":"text","required":false,"description":"Unique purchase order identifier.","label":"PO ID"},{"id":"expectedDelivery","name":"Expected Delivery","type":"date","required":false,"description":"Supplier promised delivery date.","label":"Expected Delivery"},{"id":"status","name":"Status","type":"text","required":false,"description":"Current product lifecycle status (Draft, Sample, Active, Retired).","label":"Status"}];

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

customElements.define("inventory-replenishment-purchase-order-supplier-confirmation-supplier-confirms-updates-eta", InventoryReplenishmentPurchaseOrderSupplierConfirmationSupplierConfirmsUpdatesEta);
export default InventoryReplenishmentPurchaseOrderSupplierConfirmationSupplierConfirmsUpdatesEta;
