class Node {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

class BinarySearchTree {
  constructor(root = null) {
    this.root = root;
  }

  /* insert(val): insert a new node into the BST with value val. Returns the tree. Uses iteration. */
  insert(val) {
    // Null Root - create root node with val value
    if (!this.root) this.root = new Node(val);

    const newNode = new Node(val);
    let current = this.root;

    // Break out of while loop when a node is created or duplicate is ignored
    while (true) {
      if (val === current.val) return this; // don't add duplicates

      if (val < current.val) {
        if (!current.left) {
          current.left = newNode;
          return this;
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = newNode;
          return this;
        }
        current = current.right;
      }
    }
  }

  /* insertRecursively(val): insert a new node into the BST with value val.  Returns the tree. Uses recursion. 
      If tree is empty, create new node making it the root
      if node is null then return new Node(val)      
      if new value is smaller than node - recurse into the left subtree
      if new value is larger than node - recurse into the right subtree
      Add node when a null is found then return
*/
  insertRecursively(val) {
    function insertHelper(node, val) {
      if (!node) return new Node(val); // base case

      if (val < node.val) {
        node.left = insertHelper(node.left, val);
      } else if (val > node.val) {
        node.right = insertHelper(node.right, val);
      } else {
        // duplicates ignored
        return node;
      }
      return node;
    }

    // set root to search/update
    this.root = insertHelper(this.root, val);
    return this;
  }

  /** find(val): search the tree for a node with value val.
   * return the node, if found; else undefined. Uses iteration. */

  // binarySearchTree = new BinarySearchTree();
  // binarySearchTree.insert(15)
  // binarySearchTree.insert(20)
  // binarySearchTree.insert(10)
  // binarySearchTree.insert(12);

  // var foundNode = binarySearchTree.findRecursively(20);
  // foundNode.value // 20
  // foundNode.left // null
  // foundNode.right // null

  find(searchFor) {
    // Set node to search - initially the root
    let currentNode = this.root;
    while (currentNode) {
      //console.log("Visiting:", currentNode);

      if (currentNode.val === searchFor) return currentNode; // Found!
      // Determine which side to search next
      currentNode =
        searchFor < currentNode.val ? currentNode.left : currentNode.right;
    }
    return undefined; // Not found
  }

  /** findRecursively(val): search the tree for a node with value val.
   * return the node, if found; else undefined. Uses recursion. */

  // foundNode.value // 20
  // foundNode.left // null
  // foundNode.right // null

  findRecursively(val) {
    function findHelper(node, val) {
      if (!node) return undefined; // base cases, not found
      if (val === node.val) return node; // found

      if (val < node.val) {
        return (node.left = findHelper(node.left, val));
      } else if (val > node.val) {
        return (node.right = findHelper(node.right, val));
      }
    }
    // set root to search/update
    return findHelper(this.root, val);
  }

  /** dfsPreOrder(): Traverse the array using pre-order DFS.
   * Return an array of visited nodes. */

  dfsPreOrder() {
    const visited = [];
    function dfsPreOrderHelper(node) {
      // Self root, left, right   (Print on visit)
      if (!node) return; // base
      visited.push(node.val);
      dfsPreOrderHelper(node.left);
      dfsPreOrderHelper(node.right);
    }
    dfsPreOrderHelper(this.root);
    return visited;
  }

  /** dfsInOrder(): Traverse the array using in-order DFS.
   * Return an array of visited nodes. */

  dfsInOrder() {
    const visited = [];
    function dfsInOrderHelper(node) {
      // left end, self root, right
      if (!node) return; // base
      dfsInOrderHelper(node.left);
      visited.push(node.val);
      dfsInOrderHelper(node.right);
    }
    dfsInOrderHelper(this.root);
    return visited;
  }

  /** dfsPostOrder(): Traverse the array using post-order DFS.
   * Return an array of visited nodes. */

  dfsPostOrder() {
    const visited = [];
    function dfsPostOrderHelper(node) {
      // left end, right, self root
      if (!node) return; // base
      dfsPostOrderHelper(node.left);
      dfsPostOrderHelper(node.right);
      visited.push(node.val);
    }
    dfsPostOrderHelper(this.root);
    return visited;
  }

  /*  bfs(): Traverse the array using BFS.  Return an array of visited nodes. */

  bfs() {
    // LEVEL ORDER TRAVERSAL - O(n)
    const queue = this.root ? [this.root] : []; // Inital tree load
    const visited = [];

    while (queue.length) {
      let node = queue.shift(); // Remove node from queue
      visited.push(node.val); // Add node value to visited

      // Truthy - if 'A' is truthy evaluate 'B' - Same as if (A) {B};
      node.left && queue.push(node.left);
      node.right && queue.push(node.right);
    }
    return visited;
  }

  /* Further Study! remove(val): Removes a node in the BST with the value val. - Returns the removed node. */

  remove(val) {
    function removeHelper(node, val) {
      if (!node) return null; // base case, not found

      if (val < node.val) {
        node.left = removeHelper(node.left, val);
        return node;
      } else if (val > node.val) {
        node.right = removeHelper(node.right, val);
        return node;
      } else {
        console.log("Found node to remove");
      }

      if (!node.left && !node.right) {
        console.log("no children - remove leaf");
        return null; // No children - remove leaf
      }

      if (!node.left && node.right) {
        console.log("right child only - promote");
        return node.right; // promote right child
      }

      if (node.left && !node.right) {
        console.log("left child only - promote");
        return node.left; // promote left child
      }

      console.log("2 children");
      // find next largest value, promote that value, remove that value from the old position then return
      let newNode = node.right;
      while (newNode.left) {
        newNode = newNode.left;
      }
      node.val = newNode.val;
      node.right = removeHelper(node.right, newNode.val);
      return node;
    }

    // set root to search/update
    return removeHelper(this.root, val);
  }

  /** Further Study!
   * isBalanced(): Returns true if the BST is balanced, false otherwise. */

  isBalanced(currentNode = this.root) {
    function check(currentNode) {
      // Empty tree
      if (currentNode == null) return true;

      const leftHeight = check(currentNode.left);
      if (leftHeight === false) return false;

      const rightHeight = check(currentNode.right);
      if (rightHeight === false) return false;

      if (Math.abs(leftHeight - rightHeight) > 1) {
        return false; //Unbalanced
      }
      //return height of this subtree
      return 1 + Math.max(leftHeight, rightHeight);
    }
    return check(currentNode) !== false;
  }

  /* Further Study! findSecondHighest(): Find the second highest value in the BST, if it exists. Otherwise return undefined. */
  findSecondHighest() {
    const root = this.root;
    if (!root || (!root.left && !root.right)) return undefined;

    const helper = (node) => {
      // Node is largest and has left subtree
      if (node.left && !node.right) {
        return this._findMax(node.left).val;
      }

      // Node is parent of largest w/ no children
      if (node.right && !node.right.left && !node.right.right) {
        return node.val;
      }

      // ELSE go right
      return helper(node.right);
    };

    return helper(root);
  }

  // private use
  _findMax(node) {
    let current = node;
    while (current.right) current = current.right;
    return current;
  }

  // IN ORDER - Root / left subtree / right subtree
  dfsInOrderInterively() {
    const visited = [];
    const stack = [];

    let currentNode = this.root;
    while (currentNode || stack.length) {
      stack.push(currentNode);
      currentNode = currentNode.left;
    }

    currentNode = stack.pop();
    visited.push(currentNode.val);
    currentNode = currentNode.right;

    return visited;
  }
}

//module.exports = BinarySearchTree;

// const A = new Node("A");
// const B = new Node("B");
// const C = new Node("C");
// const D = new Node("D");
// const E = new Node("E");
// const F = new Node("F");
// const G = new Node("G");

// E.left = B;
// E.right = G;
// B.left = A;
// B.right = D;
// G.left = F;

// const tree = new BinarySearchTree(E);

const binarySearchTree = new BinarySearchTree();
// binarySearchTree.insert(15);
// binarySearchTree.insert(20);
// binarySearchTree.insert(10);
// binarySearchTree.insert(12);

binarySearchTree.insert(15);
binarySearchTree.insert(20);
binarySearchTree.insert(10);
binarySearchTree.insert(12);
binarySearchTree.insert(1);
binarySearchTree.insert(5);
binarySearchTree.insert(50);

//let foundNode = binarySearchTree.find(12);
//let foundNode = binarySearchTree.findRecursively(20);
// foundNode.value // 20
// foundNode.left // null
// foundNode.right // null

// var binarySearchTree = new BinarySearchTree();
// binarySearchTree
//   .insertRecursively(15)
//   .insertRecursively(20)
//   .insertRecursively(10)
//   .insertRecursively(12);
