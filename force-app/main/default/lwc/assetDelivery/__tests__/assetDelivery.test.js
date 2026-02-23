import {createElement} from 'lwc';
import assetDeliveryComponent from 'c/assetDelivery';

describe('Asset Delivery Positive Tests', () => {
    beforeEach((()=>{
        const assetDelivery = createElement('c-asset-delivery', {
            is:assetDeliveryComponent
        });
        document.body.appendChild(assetDelivery);
    }));

    afterEach(() => {
        while(document.body.firstChild) {
            document.body.removeChild(document.body.firstChild);
        }
    });

    test('Check Delivery Button Displayed', ()=>{
        const assetDelivery = document.querySelector('c-asset-delivery');
        const checkDeliveryBtn = assetDelivery.shadowRoot.querySelector('[data-test-id="btn-check_delivery"]');
        //console.log('Text Content: ' + checkDeliveryBtn.ariaLabel);
    });

    test('Check Delivery Button', () => {
        const assetDelivery = document.querySelector('c-asset-delivery');
        const checkDeliveryBtn = assetDelivery.shadowRoot.querySelector('[data-test-id="btn-check_delivery"]');
        checkDeliveryBtn.dispatchEvent(new CustomEvent('click'));
        
        return Promise.resolve().then(() => {
            const deliveryNote = assetDelivery.shadowRoot.querySelector('[data-test-id="delivery_note"');
            expect(deliveryNote.textContent).toBe('Item has been delivered!');
        });
    });
})