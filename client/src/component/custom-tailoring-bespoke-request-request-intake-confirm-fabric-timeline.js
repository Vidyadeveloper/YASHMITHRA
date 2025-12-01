
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class CustomTailoringBespokeRequestRequestIntakeConfirmFabricTimeline extends DynamicHtmlElement {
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
    fgdata.fields = [{"id":"fabricPreference","name":"Fabric Preference","type":"text","required":false,"description":"Preferred fabrics or trims for custom work.","label":"Fabric Preference"},{"id":"preferredDate","name":"Preferred Appointment Date","type":"date","required":false,"description":"Date/time requested for measurement or fitting.","label":"Preferred Appointment Date"},{"id":"status","name":"Status","type":"text","required":false,"description":"Current product lifecycle status (Draft, Sample, Active, Retired).","label":"Status"}];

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

customElements.define("custom-tailoring-bespoke-request-request-intake-confirm-fabric-timeline", CustomTailoringBespokeRequestRequestIntakeConfirmFabricTimeline);
export default CustomTailoringBespokeRequestRequestIntakeConfirmFabricTimeline;
