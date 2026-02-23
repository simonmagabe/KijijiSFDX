public without sharing class BatchErrorEventTriggerHandler {
    public static void handleBatchErrorEvents(List<BatchApexErrorEvent> errorEvents) {
        List<Error_Log__c> errorLogsToInsert = new List<Error_Log__c>();
        
        for (BatchApexErrorEvent errorEvent : errorEvents) {
            Error_Log__c errorLog = new Error_Log__c();
            errorLog.Async_Apex_Job_Id__c = errorEvent.AsyncApexJobId;
            errorLog.Message__c = errorEvent.Message;
            errorLog.Stacktrace__c = errorEvent.StackTrace;
            errorLog.Type__c = errorEvent.ExceptionType;
            
            errorLogsToInsert.add(errorLog);
        }
        insert errorLogsToInsert;
    }
}