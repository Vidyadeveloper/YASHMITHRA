
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class NewProductIntroductionConceptRecordConceptBrief extends DynamicHtmlElement {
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
    fgdata.fields = [{"id":"productId","name":"Product ID","type":"text","required":false,"description":"Unique identifier for the product (SKU root).","label":"Product ID"},{"id":"name","name":"Name","type":"text","required":false,"description":"Commercial name of the style.","label":"Name"},{"id":"category","name":"Category","type":"text","required":false,"description":"Product category (e.g., Saree, Lehenga, Kurta, Dress).","label":"Category"},{"id":"silhouette","name":"Silhouette","type":"text","required":false,"description":"Silhouette or cut that defines the garment's shape.","label":"Silhouette"},{"id":"materials","name":"Materials","type":"text","required":false,"description":"Primary fabrics and notable trims used.","label":"Materials"},{"id":"color","name":"Color","type":"text","required":false,"description":"Primary color(s) for the product.","label":"Color"}];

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

customElements.define("new-product-introduction-concept-record-concept-brief", NewProductIntroductionConceptRecordConceptBrief);
export default NewProductIntroductionConceptRecordConceptBrief;
