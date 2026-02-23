import { createElement } from 'lwc';
import jestDemoComponent from 'c/jestDemo';
import getAccounts from '@salesforce/apex/JestDemoController.getAccounts';
import {setImmediate} from 'timers';
import {CurrentPageReference} from 'lightning/navigation';

// mock data
const mockPageData = require('./mockData/currentPageRef.json');
const mockAccounts = require('./mockData/accounts.json');

// mock the '@salesforce/apex/JestDemoController.getAccounts' javascript module
jest.mock('@salesforce/apex/JestDemoController.getAccounts', () => {
    const {createApexTestWireAdapter} = require("@salesforce/sfdx-lwc-jest");
    return {
        default: createApexTestWireAdapter(jest.fn())
    };
}, { virtual: true }); // virtual: true means the module is not in the file system so jest will not try to find it on the file system

describe('Positive Testing Suite', ()=> {
    beforeEach(()=> {
        const jestDemo = createElement('c-jest-demo', {
            is: jestDemoComponent
        });
        document.body.appendChild(jestDemo);
    });

    afterEach(()=>{
        while(document.body.firstChild) {
            document.body.removeChild(document.body.firstChild);
        }
    })

    test('paragraph bind variable', ()=>{
        const jestDemo = document.querySelector('c-jest-demo');
        const paragraph = jestDemo.shadowRoot.querySelector('[data-testid="taco-text"]');
        expect(paragraph.textContent).toBe('Tacos are exciting!');
    });

    test('onclick new paragraph shown', ()=>{
        const jestDemo = document.querySelector('c-jest-demo');
        const newParagraph = jestDemo.shadowRoot.querySelector('[data-testid="new-paragraph"]');
        expect(newParagraph).toBeNull();

        const button = jestDemo.shadowRoot.querySelector('[data-testid="render-new-paragraph-button"]');
        button.dispatchEvent(new CustomEvent('click'));
        return Promise.resolve().then(() => {
            const newParagraph = jestDemo.shadowRoot.querySelector('[data-testid="new-paragraph"]');
            expect(newParagraph.textContent).toBe('Wow! I love tacos!');
        })
    });

    test('check iterator values', () => {
        const jestDemo = document.querySelector('c-jest-demo');
        const tacoPragraphs = jestDemo.shadowRoot.querySelectorAll('[data-test-id="taco-item"');
        expect(tacoPragraphs.length).toBe(3);
        expect(tacoPragraphs[0].textContent).toBe('Chulupa');
        expect(tacoPragraphs[1].textContent).toBe('Hard Shell');
        expect(tacoPragraphs[2].textContent).toBe('Soft Shell');
    });

    test('wire apex method test', () => {
        const jestDemo = document.querySelector('c-jest-demo');
        getAccounts.emit(mockAccounts);
        // we need to wait for the wire adapter to finish because it's running asynchronously so we use 'setImmediate' with a promise
        return new Promise(setImmediate).then(() => {
            const accountArray = Array.from(jestDemo.shadowRoot.querySelectorAll('[data-test-id="account-info"'));
            const accountNameArray = accountArray.map(account => account.textContent);
            expect(accountNameArray.length).toBe(10);
            expect(accountNameArray).toEqual(["Test Account 1", "Test Account 2", "Test Account 3", "Test Account 4", "Test Account 5", "Test Account 6", "Test Account 7", "Test Account 8", "Test Account 9", "Test Account 10"]);
        })
    });

    test('current page wire', () => {
        const jestDemo = document.querySelector('c-jest-demo');
        const currentPageDiv = jestDemo.shadowRoot.querySelector('[data-test-id="navigation"]');
        expect(currentPageDiv.textContent).toEqual("");

        CurrentPageReference.emit(mockPageData);
        return new Promise(setImmediate).then(() => {
            const currentPageDiv = jestDemo.shadowRoot.querySelector('[data-test-id="navigation"]');
            expect(currentPageDiv.textContent).not.toEqual("");
            expect(currentPageDiv.textContent).not.toBeNull();
        });
    })
})