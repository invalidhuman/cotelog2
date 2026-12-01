/**
 * // Definition for a _Node.
 * function _Node(val, left, right, next) {
 *    this.val = val === undefined ? null : val;
 *    this.left = left === undefined ? null : left;
 *    this.right = right === undefined ? null : right;
 *    this.next = next === undefined ? null : next;
 * };
 */

/**
 * @param {_Node} root
 * @return {_Node}
 */
var connect = function(root) {
    // root는 단순 배열
    if (!root) return null

    
    const queue = [root] // [1] 어차피 미리 넣어놔야함

    // [ 1 ]
    // 1의 다음 노드가 뭔지에 따라 

    // [2,3]
    // 3

    // [4,5,6,7]

    while (queue.length) {
        const levelSize = queue.length;

        for (let i = 0; i< levelSize; i++) {
            const current = queue.shift()

            // 다음 노드와 연결
            if (i < levelSize -1 ) { // 마지막이 아니면 (ex. i=0~3을 돌동안 i <3이면 i+1, )
                current.next = queue[0] // queue의 처음에 있는 게 current    
            } else {
                current.next = null
            }
            
            // 왼쪽 자식을 큐에 추가
            if (current.left) queue.push(current.left)
            
            // 오른쪽 자식을 큐에 추가
            if (current.right) queue.push(current.right)

        }

    }

    
    return root
};


// 모든 리프가 같은 레벨
// 모든 부모가 두 자식을 가진 이진 트리

// root = [1,2,3,4,5,6,7]
// [1,#,2,3,#,4, 5,6,7#]
// 0번인덱스가 root -> 