class ListNode {
  val: number;
  next: ListNode | null;

  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }
}

// Helper function to create a linked list with optional cycle
function createLinkedList(values: number[], pos: number): ListNode | null {
  if (values.length === 0) return null;

  // Create all nodes first
  const nodes: ListNode[] = [];
  for (const val of values) {
    nodes.push(new ListNode(val));
  }

  // Connect them
  for (let i = 0; i < nodes.length - 1; i++) {
    nodes[i].next = nodes[i + 1];
  }

  // Create cycle if pos is valid
  if (pos >= 0 && pos < nodes.length) {
    nodes[nodes.length - 1].next = nodes[pos];
  }

  return nodes[0]; // Return head
}

function hasCycle(head: ListNode | null): boolean {
  if (head === null) {
    return false;
  }

  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow?.next!;
    fast = fast?.next?.next!;
    if (slow === fast) {
      return true;
    }
  }
  return false;
}

const test1 = createLinkedList([3, 2, 0, -4], 1);
console.log(hasCycle(test1)); // Should print: true

const test2 = createLinkedList([1, 2], 0);
console.log(hasCycle(test2)); // Should print: true

const test3 = createLinkedList([1], -1);
console.log(hasCycle(test3)); // Should print: false

const test4 = createLinkedList([1, 2, 3, 4], -1);
console.log(hasCycle(test4)); // Should print: false

const test5 = createLinkedList([], -1);
console.log(hasCycle(test5)); // Should print: false

const test6 = createLinkedList([1], 0);
console.log(hasCycle(test6)); // Should print: true
