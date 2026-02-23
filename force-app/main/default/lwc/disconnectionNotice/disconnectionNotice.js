import { subscribe, unsubscribe } from "lightning/empApi";
import { LightningElement, track } from "lwc";
import { ShowToastEvent } from "lightning/platformShowToastEvent";

export default class DisconnectionNotice extends LightningElement {
    subscription = null;
    status;
    identifier;
    channelName = '/event/Asset_Disconnection__e';
    @track latestPayload = '';

    connectedCallback() {
        this.handleSubscribe();
    }

    renderedCallback(){
        
    }

    handleSubscribe() {
        //Implement your subscribing solution here
        const messageCallback = (response) => {
            this.latestPayload = JSON.stringify(response.data.payload);
            this.status = response.data.payload.Disconnected__c;
            this.identifier = response.data.payload.Asset_Identifier__c;

            if (this.status) {
                this.showSuccessToast(this.identifier);
            } else {
                this.showErrorToast();
            }
        }

        subscribe(this.channelName, -1, messageCallback).then((response) => {
            //this.subscription = response;
            console.log('*****Subscribed to: ' + JSON.stringify(response.channel));
        });
    }

    disconnectedCallback() {
        //Implement your unsubscribing solution here
        unsubscribe(this.subscription);
        console.log('*****Unsubscribed from: ' + this.channelName);
    }

    showSuccessToast(assetId) {
        const event = new ShowToastEvent({
            title: 'Success',
            message: 'Asset Id '+assetId+' is now disconnected',
            variant: 'success',
            mode: 'dismissable'
        });
        this.dispatchEvent(event);
    }

    showErrorToast() {
        const event = new ShowToastEvent({
            title: 'Error',
            message: 'Asset was not disconnected. Try Again.',
            variant: 'error',
            mode: 'dismissable'
        });
        this.dispatchEvent(event);
    }
}