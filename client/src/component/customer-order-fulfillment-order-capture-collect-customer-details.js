
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class CustomerOrderFulfillmentOrderCaptureCollectCustomerDetails extends DynamicHtmlElement {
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
    fgdata.fields = [{"id":"customerId","name":"Customer ID","type":"text","required":false,"description":"Reference to the customer who placed the order.","label":"Customer ID"},{"id":"firstName","name":"First Name","type":"text","required":false,"description":"Customer given name.","label":"First Name"},{"id":"lastName","name":"Last Name","type":"text","required":false,"description":"Customer family name.","label":"Last Name"},{"id":"email","name":"Email","type":"email","required":false,"description":"Primary email address for communication.","label":"Email"},{"id":"phone","name":"Phone","type":"text","required":false,"description":"Contact phone number.","label":"Phone"},{"id":"address","name":"Address","type":"text","required":false,"description":"Primary shipping or billing address.","label":"Address"}];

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

customElements.define("customer-order-fulfillment-order-capture-collect-customer-details", CustomerOrderFulfillmentOrderCaptureCollectCustomerDetails);
export default CustomerOrderFulfillmentOrderCaptureCollectCustomerDetails;
