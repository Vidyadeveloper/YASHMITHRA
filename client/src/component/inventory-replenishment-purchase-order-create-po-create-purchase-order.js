
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class InventoryReplenishmentPurchaseOrderCreatePoCreatePurchaseOrder extends DynamicHtmlElement {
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
    fgdata.fields = [{"id":"poId","name":"PO ID","type":"text","required":false,"description":"Unique purchase order identifier.","label":"PO ID"},{"id":"itemId","name":"Inventory Item ID","type":"text","required":false,"description":"Identifier for stock record.","label":"Inventory Item ID"},{"id":"quantity","name":"Quantity","type":"number","required":false,"description":"Number of units ordered.","label":"Quantity"},{"id":"supplierId","name":"Supplier ID","type":"text","required":false,"description":"Unique supplier identifier.","label":"Supplier ID"},{"id":"orderDate","name":"Order Date","type":"date","required":false,"description":"Date order was placed.","label":"Order Date"},{"id":"cost","name":"Cost","type":"number","required":false,"description":"Internal cost to produce the item.","label":"Cost"}];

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

customElements.define("inventory-replenishment-purchase-order-create-po-create-purchase-order", InventoryReplenishmentPurchaseOrderCreatePoCreatePurchaseOrder);
export default InventoryReplenishmentPurchaseOrderCreatePoCreatePurchaseOrder;
