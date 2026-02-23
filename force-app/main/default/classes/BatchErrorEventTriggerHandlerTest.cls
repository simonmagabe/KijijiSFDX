@isTest
public without sharing class BatchErrorEventTriggerHandlerTest {
	
    @isTest
    static void testBatchApexErrorEvent() {
        BatchApexErrorEvent errorEvent = new BatchApexErrorEvent(
            AsyncApexJobId = '707bm00000HIihM',
            Message = 'SObject row was retrieved via SOQL without querying the requested field: Mission__c.Pilot__r',
            StackTrace = 'Class.PilotRatingBatch.execute: line 20, column 1',
        	ExceptionType = 'System.SObjectException'
        );
        
        Test.startTest();
        EventBus.publish(errorEvent);
        Test.stopTest();
        
        Error_Log__c errorLog = [SELECT Id, Async_Apex_Job_Id__c, Message__c, StackTrace__c, Type__c FROM Error_Log__c WHERE Async_Apex_Job_Id__c = :errorEvent.AsyncApexJobId]??null;
        System.debug('**errorLog:: ' + errorLog);
    }
}