import { createElement } from 'lwc';
import disconnectionNoticeComponent from 'c/disconnectionNotice';

describe('Disconnection Notice Positive Tests', ()=>{
    beforeEach(() => {
        const disconnectionNotice = createElement('c-disconnection-notice', {
            is: disconnectionNoticeComponent
        });
        document.body.appendChild(disconnectionNotice);
    });

    afterEach(() => {
        while(document.body.firstChild) {
            document.body.removeChild(document.body.firstChild);
        }
    })
    
    test('Header Displayed', ()=> {
        const disconnectionNotice = document.querySelector('c-disconnection-notice');
        const header = disconnectionNotice.shadowRoot.querySelector('[data-test-id="header"');
        expect(header).not.toBeNull();
    });

    test('DisconnectionNotice Title Displayed', ()=> {
        const disconnectionNotice = document.querySelector('c-disconnection-notice');
        const title = disconnectionNotice.shadowRoot.querySelector('[data-test-id="title"');
        expect(title.textContent).toBe('Disconnection Notice');
    });

    test('Latest Payload Info Paragraph Displayed', () => {
        const disconnectionNotice = document.querySelector('c-disconnection-notice');
        const latestPayloadParagraph = disconnectionNotice.shadowRoot.querySelector('[data-test-id="p_latest-payload-info"');
        //
    });
})