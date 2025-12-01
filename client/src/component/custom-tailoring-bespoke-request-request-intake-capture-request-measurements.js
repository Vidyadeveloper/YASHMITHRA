
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class CustomTailoringBespokeRequestRequestIntakeCaptureRequestMeasurements extends DynamicHtmlElement {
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
    fgdata.fields = [{"id":"requestId","name":"Request ID","type":"text","required":false,"description":"Unique ID for the custom tailoring request.","label":"Request ID"},{"id":"customerId","name":"Customer ID","type":"text","required":false,"description":"Reference to the customer who placed the order.","label":"Customer ID"},{"id":"measurementDetails","name":"Measurement Details","type":"text","required":false,"description":"Free-text or structured measurements and fit notes.","label":"Measurement Details"},{"id":"preferredDate","name":"Preferred Appointment Date","type":"date","required":false,"description":"Date/time requested for measurement or fitting.","label":"Preferred Appointment Date"}];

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

customElements.define("custom-tailoring-bespoke-request-request-intake-capture-request-measurements", CustomTailoringBespokeRequestRequestIntakeCaptureRequestMeasurements);
export default CustomTailoringBespokeRequestRequestIntakeCaptureRequestMeasurements;
