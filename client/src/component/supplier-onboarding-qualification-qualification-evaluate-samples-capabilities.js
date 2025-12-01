
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class SupplierOnboardingQualificationQualificationEvaluateSamplesCapabilities extends DynamicHtmlElement {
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
    fgdata.fields = [{"id":"supplierId","name":"Supplier ID","type":"text","required":false,"description":"Unique supplier identifier.","label":"Supplier ID"},{"id":"materialsSupplied","name":"Materials Supplied","type":"text","required":false,"description":"List or description of materials/services provided.","label":"Materials Supplied"},{"id":"leadTimeDays","name":"Lead Time (days)","type":"number","required":false,"description":"Typical lead time to deliver materials or samples.","label":"Lead Time (days)"}];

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

customElements.define("supplier-onboarding-qualification-qualification-evaluate-samples-capabilities", SupplierOnboardingQualificationQualificationEvaluateSamplesCapabilities);
export default SupplierOnboardingQualificationQualificationEvaluateSamplesCapabilities;
