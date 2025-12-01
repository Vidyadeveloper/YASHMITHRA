
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class CustomTailoringBespokeRequestProductionCreateProductionOrder extends DynamicHtmlElement {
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
    fgdata.fields = [{"id":"requestId","name":"Request ID","type":"text","required":false,"description":"Unique ID for the custom tailoring request.","label":"Request ID"},{"id":"productId","name":"Product ID","type":"text","required":false,"description":"Unique identifier for the product (SKU root).","label":"Product ID"},{"id":"status","name":"Status","type":"text","required":false,"description":"Current product lifecycle status (Draft, Sample, Active, Retired).","label":"Status"}];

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

customElements.define("custom-tailoring-bespoke-request-production-create-production-order", CustomTailoringBespokeRequestProductionCreateProductionOrder);
export default CustomTailoringBespokeRequestProductionCreateProductionOrder;
