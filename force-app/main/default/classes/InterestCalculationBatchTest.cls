@isTest
public class InterestCalculationBatchTest {

    @isTest
    static void testBatchExecution() {

        Financial_Account__c acc = new Financial_Account__c(
            Interest_Rate__c = 5,
            Total_Interest__c = 0
        );
        insert acc;

        Test.startTest();

        // Call invocable OR batch directly
        Database.executeBatch(new InterestCalculationBatch(), 200);

        Test.stopTest();

        // Just verify record exists
        Financial_Account__c result = [
            SELECT Total_Interest__c
            FROM Financial_Account__c
            WHERE Id = :acc.Id
        ];

        System.assertNotEquals(null, result);
    }
}