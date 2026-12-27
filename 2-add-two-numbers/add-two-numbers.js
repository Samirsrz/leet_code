
var addTwoNumbers = function(l1, l2) {
    let dHead = new ListNode(0);
    let curr = dHead;

    let carry = 0;

    while (l1 !== null || l2 !== null || carry !== 0) {
        let a = (l1 !== null) ? l1.val : 0;
        let b = (l2 !== null) ? l2.val : 0;

        let sum = carry + a + b;

        carry = Math.floor(sum / 10);

        curr.next = new ListNode(sum % 10);
        curr = curr.next;

        if (l1 !== null) {
            l1 = l1.next;
        }

        if (l2 !== null) {
            l2 = l2.next;
        }
    }

    return dHead.next;
};
