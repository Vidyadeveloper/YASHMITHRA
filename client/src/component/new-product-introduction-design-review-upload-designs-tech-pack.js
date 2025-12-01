
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class NewProductIntroductionDesignReviewUploadDesignsTechPack extends DynamicHtmlElement {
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
    fgdata.fields = [{"id":"productId","name":"Product ID","type":"text","required":false,"description":"Unique identifier for the product (SKU root).","label":"Product ID"},{"id":"materials","name":"Materials","type":"text","required":false,"description":"Primary fabrics and notable trims used.","label":"Materials"},{"id":"sizeRange","name":"Size Range","type":"text","required":false,"description":"Available sizes (e.g., S-XL or custom).","label":"Size Range"},{"id":"sku","name":"SKU","type":"text","required":false,"description":"Stock keeping unit identifier.","label":"SKU"}];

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

customElements.define("new-product-introduction-design-review-upload-designs-tech-pack", NewProductIntroductionDesignReviewUploadDesignsTechPack);
export default NewProductIntroductionDesignReviewUploadDesignsTechPack;
