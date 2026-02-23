import { LightningElement, wire } from 'lwc';
import getAccounts from '@salesforce/apex/JestDemoController.getAccounts';
import {CurrentPageReference} from 'lightning/navigation';

export default class JestDemo extends LightningElement {
    tacoStuff = 'Tacos are exciting!';
    showNewParagraph = false;
    tacoList = [
        {Id: 1, TacoType: 'Chulupa'},
        {Id: 2, TacoType: 'Hard Shell'},
        {Id: 3, TacoType: 'Soft Shell'}
    ]

    renderNewParagraph() {
        this.showNewParagraph = true;
    }

    @wire(getAccounts)
    accounts

    @wire(CurrentPageReference)
    currentPageRef;

    connectedCallback() {
        console.log('this is the account JSON:: ' + JSON.stringify(this.accounts.data))
    }
}