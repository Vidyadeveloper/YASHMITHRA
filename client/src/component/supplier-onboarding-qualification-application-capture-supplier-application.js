
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class SupplierOnboardingQualificationApplicationCaptureSupplierApplication extends DynamicHtmlElement {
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
    fgdata.fields = [{"id":"supplierId","name":"Supplier ID","type":"text","required":false,"description":"Unique supplier identifier.","label":"Supplier ID"},{"id":"name","name":"Name","type":"text","required":false,"description":"Commercial name of the style.","label":"Name"},{"id":"contactEmail","name":"Contact Email","type":"email","required":false,"description":"Primary supplier email.","label":"Contact Email"},{"id":"phone","name":"Phone","type":"text","required":false,"description":"Contact phone number.","label":"Phone"},{"id":"materialsSupplied","name":"Materials Supplied","type":"text","required":false,"description":"List or description of materials/services provided.","label":"Materials Supplied"}];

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

customElements.define("supplier-onboarding-qualification-application-capture-supplier-application", SupplierOnboardingQualificationApplicationCaptureSupplierApplication);
export default SupplierOnboardingQualificationApplicationCaptureSupplierApplication;
