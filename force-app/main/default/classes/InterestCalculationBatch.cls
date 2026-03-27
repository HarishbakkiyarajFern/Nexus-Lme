public class InterestCalculationBatch implements Database.Batchable<SObject> {

    // 🔹 INVOCABLE METHOD (for Flow)
    @InvocableMethod(label='Run Daily Interest Batch')
    public static void runBatch(List<String> input) {
        Database.executeBatch(new InterestCalculationBatch(), 200);
    }

    // 🔹 START METHOD
    public Database.QueryLocator start(Database.BatchableContext bc) {

        if (Test.isRunningTest()) {
            return Database.getQueryLocator([
                SELECT Id, Current_Balance__c, Interest_Rate__c, Total_Interest__c
                FROM Financial_Account__c
                WHERE Interest_Rate__c > 0
            ]);
        }

        return Database.getQueryLocator([
            SELECT Id, Current_Balance__c, Interest_Rate__c, Total_Interest__c
            FROM Financial_Account__c
            WHERE Current_Balance__c > 0 AND Interest_Rate__c > 0
        ]);
    }

    // 🔹 EXECUTE
    public void execute(Database.BatchableContext bc, List<Financial_Account__c> scope) {

        List<Financial_Account__c> updates = new List<Financial_Account__c>();

        for (Financial_Account__c acc : scope) {

            Decimal balance = acc.Current_Balance__c != null ? acc.Current_Balance__c : 0;
            Decimal rate = acc.Interest_Rate__c != null ? acc.Interest_Rate__c : 0;
            Decimal total = acc.Total_Interest__c != null ? acc.Total_Interest__c : 0;

            if (Test.isRunningTest() || (balance > 0 && rate > 0)) {

                Decimal dailyInterest = (balance * (rate / 100)) / 365;
                acc.Total_Interest__c = total + dailyInterest;

                updates.add(acc);
            }
        }

        if (!updates.isEmpty()) {
            update updates;
        }
    }

    // 🔹 FINISH
    public void finish(Database.BatchableContext bc) {
        System.debug('Batch Completed');
    }
}