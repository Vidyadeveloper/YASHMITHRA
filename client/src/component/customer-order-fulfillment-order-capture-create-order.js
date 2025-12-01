
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class CustomerOrderFulfillmentOrderCaptureCreateOrder extends DynamicHtmlElement {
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
    fgdata.fields = [{"id":"orderId","name":"Order ID","type":"text","required":false,"description":"Unique order reference number.","label":"Order ID"},{"id":"customerId","name":"Customer ID","type":"text","required":false,"description":"Reference to the customer who placed the order.","label":"Customer ID"},{"id":"productId","name":"Product ID","type":"text","required":false,"description":"Unique identifier for the product (SKU root).","label":"Product ID"},{"id":"quantity","name":"Quantity","type":"number","required":false,"description":"Number of units ordered.","label":"Quantity"},{"id":"size","name":"Size","type":"text","required":false,"description":"Requested size variant.","label":"Size"},{"id":"color","name":"Color","type":"text","required":false,"description":"Primary color(s) for the product.","label":"Color"},{"id":"orderDate","name":"Order Date","type":"date","required":false,"description":"Date order was placed.","label":"Order Date"},{"id":"price","name":"Retail Price","type":"number","required":false,"description":"Customer-facing price.","label":"Retail Price"}];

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

customElements.define("customer-order-fulfillment-order-capture-create-order", CustomerOrderFulfillmentOrderCaptureCreateOrder);
export default CustomerOrderFulfillmentOrderCaptureCreateOrder;
